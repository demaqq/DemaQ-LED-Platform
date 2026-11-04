import React, { useEffect, useRef, useState } from 'react';

interface DeferredMountProps {
  children: React.ReactNode;
  force?: boolean;
  rootMargin?: string;
  minHeight?: string;
}

/**
 * Keeps below-fold tools out of the first paint so Lighthouse TBT / DOM
 * size are not dominated by calculators that are not yet on screen.
 */
export const DeferredMount: React.FC<DeferredMountProps> = ({
  children,
  force = false,
  rootMargin = '600px 0px',
  minHeight = '28rem',
}) => {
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

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [force, visible, rootMargin]);

  return (
    <div ref={ref}>
      {visible ? children : <div style={{ minHeight }} aria-hidden="true" />}
    </div>
  );
};
