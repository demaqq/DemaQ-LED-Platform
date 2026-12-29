import { isIPv6 } from 'node:net';
import type express from 'express';

/** One rate-limit key per client: an IPv6 customer controls a whole /64, so those addresses count as one. */
export function clientKey(address: string | undefined): string {
  if (!address) return 'unknown';
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(address);
  if (mapped) return mapped[1];
  if (!isIPv6(address)) return address;
  const [head, tail] = address.split('%')[0].split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  // An IPv4-style ending such as ::1.2.3.4 fills two groups.
  const groups = [...left, ...right].reduce((count, group) => count + (group.includes('.') ? 2 : 1), 0);
  const full = tail === undefined ? left : [...left, ...Array<string>(Math.max(0, 8 - groups)).fill('0'), ...right];
  return `${full.slice(0, 4).map(group => Number.parseInt(group, 16).toString(16)).join(':')}::/64`;
}

/** Fixed-window, in-process rate limiter. Per-instance only: pair with an edge limit (e.g. Cloud Armor). */
export function createRateLimiter() {
  const buckets = new Map<string, { count: number; resetAt: number }>();

  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of buckets) {
      if (entry.resetAt <= now) buckets.delete(key);
    }
  }, 60_000);
  sweep.unref();

  function limit(name: string, maxRequests: number, windowMs: number): express.RequestHandler {
    return (req, res, next) => {
      const now = Date.now();
      const key = `${name}:${clientKey(req.ip || req.socket.remoteAddress)}`;
      let bucket = buckets.get(key);

      if (!bucket || bucket.resetAt <= now) {
        bucket = { count: 0, resetAt: now + windowMs };
        buckets.set(key, bucket);
      }

      const remaining = Math.max(0, maxRequests - bucket.count);
      res.setHeader('RateLimit-Limit', String(maxRequests));
      res.setHeader('RateLimit-Remaining', String(Math.max(0, remaining - 1)));
      res.setHeader('RateLimit-Reset', String(Math.ceil((bucket.resetAt - now) / 1000)));

      if (bucket.count >= maxRequests) {
        res.setHeader('Retry-After', String(Math.ceil((bucket.resetAt - now) / 1000)));
        res.status(429).json({ error: 'Too many requests. Please try again later.' });
        return;
      }

      bucket.count += 1;
      next();
    };
  }

  return { limit, size: () => buckets.size, stop: () => clearInterval(sweep) };
}

export function buildContentSecurityPolicy(isProduction: boolean): string {
  const googleScripts = [
    'https://*.googleapis.com',
    'https://*.firebaseapp.com',
    'https://apis.google.com',
    'https://accounts.google.com',
    // Firebase App Check (reCAPTCHA v3)
    'https://www.google.com/recaptcha/',
    'https://www.gstatic.com/recaptcha/'
  ].join(' ');
  // The production bundle contains no executable inline scripts (JSON-LD is not executed),
  // so 'unsafe-inline' and 'unsafe-eval' are only needed by the Vite dev server.
  const scriptSrc = isProduction
    ? `'self' ${googleScripts}`
    : `'self' 'unsafe-inline' 'unsafe-eval' ${googleScripts}`;
  const connectSrc = [
    "'self'",
    'https://*.googleapis.com',
    'https://*.firebaseio.com',
    'wss://*.firebaseio.com',
    'https://*.firebaseapp.com',
    'https://www.google.com/recaptcha/',
    ...(isProduction ? [] : ['ws:', 'wss:'])
  ].join(' ');

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data: blob: https:",
    `connect-src ${connectSrc}`,
    "frame-src 'self' https://*.firebaseapp.com https://*.google.com https://accounts.google.com https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'"
  ].join('; ');
}

export function securityHeaders(isProduction: boolean): express.RequestHandler {
  const csp = buildContentSecurityPolicy(isProduction);
  return (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Permissions-Policy', 'camera=(self), microphone=(), geolocation=(), payment=()');
    if (req.secure) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    res.setHeader('Content-Security-Policy', csp);
    next();
  };
}

/** Final error handler: always answer API clients with JSON and never leak stack traces. */
export const jsonErrorHandler: express.ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }
  const status = typeof err?.status === 'number' && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (err?.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Request body must be valid JSON.' });
    return;
  }
  if (err?.type === 'entity.too.large') {
    res.status(413).json({ error: 'Request body is too large.' });
    return;
  }
  if (status >= 500) {
    console.error(`Unhandled error on ${req.method} ${req.path}:`, err);
  }
  res.status(status).json({ error: status >= 500 ? 'Internal server error.' : 'Request could not be processed.' });
};
