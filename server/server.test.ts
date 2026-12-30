import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { buildRuleBasedProposal, normalizeModelProposal, parseArchitectInput, selectControllers } from './architect';
import { CONTENT_IMAGES, getContentImage } from './content';
import { buildContentSecurityPolicy, clientKey, createRateLimiter } from './http';
import { clampNumber, cleanText, extractJsonObject, sanitizeHistory, toLanguage } from './validation';
import { generateWithFallback } from './gemini';

describe('input validation', () => {
  it('clamps numbers and rejects non-finite values', () => {
    expect(clampNumber('1e308', 1, 200, 12)).toBe(200);
    expect(clampNumber(-5, 0.5, 200, 3.5)).toBe(0.5);
    expect(clampNumber('abc', 1, 10, 7)).toBe(7);
    expect(clampNumber(Number.NaN, 1, 10, 7)).toBe(7);
    expect(clampNumber({}, 1, 10, 7)).toBe(7);
  });

  it('cleans text and caps its length', () => {
    expect(cleanText({ a: 1 }, 10)).toBe('');
    expect(cleanText('  hi\u0000there  ', 100)).toBe('hithere');
    expect(cleanText('x'.repeat(50), 10)).toHaveLength(10);
  });

  it('only accepts supported languages', () => {
    expect(toLanguage('am')).toBe('am');
    expect(toLanguage('fr')).toBe('en');
    expect(toLanguage(undefined, 'so')).toBe('so');
  });

  it('drops malformed chat history entries', () => {
    const history = sanitizeHistory([null, { text: 5 }, { sender: 'user', text: 'hello' }, 'x', { sender: 'bot', text: 'hi' }]);
    expect(history).toEqual([{ sender: 'user', text: 'hello' }, { sender: 'bot', text: 'hi' }]);
    expect(sanitizeHistory('nope')).toEqual([]);
  });

  it('extracts JSON from fenced or chatty model output', () => {
    expect(extractJsonObject('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(extractJsonObject('Here you go: {"a":2} Thanks')).toEqual({ a: 2 });
    expect(() => extractJsonObject('no json')).toThrow();
  });
});

describe('architect engine', () => {
  it('falls back to safe defaults for hostile input', () => {
    const input = parseArchitectInput({ venueType: '<script>', roomWidth: 'NaN', closestAudienceDist: -4, ambientLight: 1 });
    expect(input).toEqual({ venueType: 'church', roomWidth: 12, roomHeight: 6, closestAudienceDist: 0.5, ambientLight: 'ambientMed' });
  });

  it('recommends fine pitch for close viewing and outdoor pitch for DOOH', () => {
    expect(buildRuleBasedProposal(parseArchitectInput({ closestAudienceDist: 1.5 })).pitchMm).toBe(1.25);
    const dooh = buildRuleBasedProposal(parseArchitectInput({ venueType: 'dooh', closestAudienceDist: 10 }));
    expect(dooh.pitchMm).toBeGreaterThanOrEqual(6);
    expect(dooh.packaging).toMatch(/IP65/);
    expect(dooh.packaging).not.toMatch(/IP66|10,000/);
  });

  it('produces internally consistent numbers', () => {
    const proposal = buildRuleBasedProposal(parseArchitectInput({ roomWidth: 12, closestAudienceDist: 4 }));
    expect(proposal.totalPixels).toBe(proposal.resW * proposal.resH);
    expect(proposal.peakKw).toBeGreaterThan(proposal.avgKw);
    expect(normalizeModelProposal(proposal)).toEqual(proposal);
  });

  it('picks controllers by pixel capacity', () => {
    expect(selectControllers(500_000).primary).toMatch(/TB2/);
    expect(selectControllers(3_000_000).primary).toMatch(/VX600/);
    expect(selectControllers(50_000_000).primary).toMatch(/MX40/);
  });

  it('rejects model proposals the UI cannot render', () => {
    const valid = buildRuleBasedProposal(parseArchitectInput({}));
    expect(normalizeModelProposal(null)).toBeNull();
    expect(normalizeModelProposal({ ...valid, totalPixels: '2000000' })).toBeNull();
    expect(normalizeModelProposal({ ...valid, controllerEcosystems: undefined })).toBeNull();
    expect(normalizeModelProposal({ ...valid, widthM: -1 })).toBeNull();
  });
});

describe('content images', () => {
  it('points only at images that exist in the bundle', () => {
    for (const src of Object.values(CONTENT_IMAGES)) {
      const file = path.join(process.cwd(), src.replace(/^\//, ''));
      expect(fs.existsSync(file), `${src} is missing`).toBe(true);
    }
  });

  it('maps categories, including underscore forms, to images', () => {
    expect(getContentImage('control_room')).toBe(CONTENT_IMAGES.control_room);
    expect(getContentImage(undefined, 'A church sanctuary wall')).toBe(CONTENT_IMAGES.worship);
    expect(getContentImage('unknown')).toBe(CONTENT_IMAGES.stage);
  });
});

describe('http hardening', () => {
  it('does not allow inline or eval scripts in production', () => {
    const csp = buildContentSecurityPolicy(true);
    const scriptSrc = csp.split('; ').find(part => part.startsWith('script-src')) ?? '';
    expect(scriptSrc).not.toContain('unsafe-inline');
    expect(scriptSrc).not.toContain('unsafe-eval');
    expect(scriptSrc).toContain('https://www.google.com/recaptcha/');
    expect(csp).toContain("object-src 'none'");
  });

  it('rate limits per client and route', () => {
    const limiter = createRateLimiter();
    const middleware = limiter.limit('test', 2, 60_000);
    const statuses: number[] = [];
    const run = (ip: string) => {
      let status = 200;
      const res = {
        setHeader: () => undefined,
        status: (code: number) => { status = code; return res; },
        json: () => res
      };
      middleware({ ip, socket: {} } as never, res as never, () => undefined);
      statuses.push(status);
    };
    run('1.1.1.1'); run('1.1.1.1'); run('1.1.1.1'); run('2.2.2.2');
    limiter.stop();
    expect(statuses).toEqual([200, 200, 429, 200]);
  });
});

describe('Gemini model fallback', () => {
  const okResponse = (text: string) => ({ text }) as never;

  it('uses the primary model when it succeeds', async () => {
    const calls: string[] = [];
    const client = { models: { generateContent: async ({ model }: { model: string }) => { calls.push(model); return okResponse('a'); } } };
    const result = await generateWithFallback(client as never, { contents: 'hi' }, ['primary', 'lite']);
    expect(result.model).toBe('primary');
    expect(calls).toEqual(['primary']);
  });

  it('falls back to the next model and rethrows when all fail', async () => {
    const calls: string[] = [];
    const flaky = { models: { generateContent: async ({ model }: { model: string }) => {
      calls.push(model);
      if (model === 'primary') throw new Error('RESOURCE_EXHAUSTED');
      return okResponse('b');
    } } };
    expect((await generateWithFallback(flaky as never, { contents: 'hi' }, ['primary', '', 'primary', 'lite'])).model).toBe('lite');
    expect(calls).toEqual(['primary', 'lite']);

    const broken = { models: { generateContent: async () => { throw new Error('down'); } } };
    await expect(generateWithFallback(broken as never, { contents: 'hi' }, ['primary', 'lite'])).rejects.toThrow('down');
  });
});

describe('rate limit key', () => {
  it('treats one IPv6 /64 as one client and leaves IPv4 alone', () => {
    expect(clientKey('2001:db8:1:2::1')).toBe(clientKey('2001:0db8:0001:0002:ffff:abcd:0:9'));
    expect(clientKey('2001:db8:1:2::1')).not.toBe(clientKey('2001:db8:1:3::1'));
    expect(clientKey('2001:db8::1')).toBe('2001:db8:0:0::/64');
    expect(clientKey('::1')).toBe('0:0:0:0::/64');
    expect(clientKey('203.0.113.7')).toBe('203.0.113.7');
    expect(clientKey('::ffff:203.0.113.7')).toBe('203.0.113.7');
    expect(clientKey(undefined)).toBe('unknown');
  });
});
