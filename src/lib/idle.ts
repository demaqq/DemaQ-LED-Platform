/**
 * Runs `callback` once the browser is idle (or after `timeout` ms at the latest), so
 * non-critical work such as loading Firebase or the chatbot stays off the first-paint path.
 * Returns a cancel function.
 */
export function onIdle(callback: () => void, timeout = 2500): () => void {
  if (typeof window === 'undefined') return () => {};
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (handle: number) => void;
  };
  if (w.requestIdleCallback) {
    const handle = w.requestIdleCallback(callback, { timeout });
    return () => w.cancelIdleCallback?.(handle);
  }
  const handle = window.setTimeout(callback, Math.min(timeout, 1200));
  return () => window.clearTimeout(handle);
}

/** Resolves when the browser is idle. Use to defer dynamic imports: `await whenIdle(); import(...)`. */
export function whenIdle(timeout = 2500): Promise<void> {
  return new Promise(resolve => { onIdle(resolve, timeout); });
}
