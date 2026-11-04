import React, { useEffect, useRef, useState } from 'react';

export function LazySection({ children, fallback = null, rootMargin = '200px', force = false }: { children: React.ReactNode; fallback?: React.ReactNode; rootMargin?: string; force?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(force);
  useEffect(() => {
    if (force) {
      setVisible(true);
      return;
    }
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { rootMargin });
    obs.observe(el);
    return () => obs.disconnect();
  }, [force, visible, rootMargin]);
  return <div ref={ref}>{visible ? children : fallback}</div>;
}
