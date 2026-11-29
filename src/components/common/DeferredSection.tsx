import React, { Suspense, useEffect, useRef, useState } from 'react';
import { REVEAL_SECTION_EVENT } from '../../lib/sectionNavigation';

interface DeferredSectionProps {
  /** The id of the section this wrapper renders; the placeholder carries it so navigation works. */
  id: string;
  children: React.ReactNode;
  /** Approximate rendered height, reserved while the section is not mounted. */
  minHeight?: number;
  /** How far ahead of the viewport to start loading. */
  rootMargin?: string;
}

/**
 * Mounts a lazily loaded section only when it approaches the viewport (or when navigation asks
 * for it), each inside its own Suspense boundary. This keeps the header and hero from waiting on
 * every section's code and images before the first paint.
 */
export function DeferredSection({ id, children, minHeight = 720, rootMargin = '1200px 0px' }: DeferredSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const reveal = (event: Event) => {
      if ((event as CustomEvent<string>).detail === id) setVisible(true);
    };
    window.addEventListener(REVEAL_SECTION_EVENT, reveal);

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window && ref.current) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) setVisible(true);
      }, { rootMargin });
      observer.observe(ref.current);
    } else {
      setVisible(true);
    }
    return () => {
      window.removeEventListener(REVEAL_SECTION_EVENT, reveal);
      observer?.disconnect();
    };
  }, [id, rootMargin, visible]);

  const placeholder = (
    <div ref={ref} id={id} data-deferred-section="" aria-hidden="true" style={{ minHeight }} />
  );

  if (!visible) return placeholder;
  return (
    <Suspense fallback={<div id={id} data-deferred-section="" aria-hidden="true" style={{ minHeight }} />}>
      {children}
    </Suspense>
  );
}

/** Mounts children once the browser is idle, for widgets that are not needed for first paint. */
export function IdleMount({ children, timeout = 3000 }: { children: React.ReactNode; timeout?: number }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void };
    if (w.requestIdleCallback) {
      const handle = w.requestIdleCallback(() => setReady(true), { timeout });
      return () => w.cancelIdleCallback?.(handle);
    }
    const handle = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(handle);
  }, [ready, timeout]);
  return ready ? <Suspense fallback={null}>{children}</Suspense> : null;
}
