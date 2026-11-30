import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ScrollStripProps {
  children: React.ReactNode;
  /** Classes for the scrolling row itself (layout, gap, padding). */
  className?: string;
  /** Classes for the positioned wrapper (background, borders, margins). */
  wrapperClassName?: string;
  /** Changing this re-centres the child marked `data-strip-active="true"`. */
  activeKey?: string | number;
  /** Width of the edge fade in px. */
  fade?: number;
  ariaLabel?: string;
}

const maskFor = (left: boolean, right: boolean, fade: number) =>
  `linear-gradient(to right, ${left ? `transparent 0, #000 ${fade}px` : '#000 0'}, ${right ? `#000 calc(100% - ${fade}px), transparent 100%` : '#000 100%'})`;

/**
 * Horizontally scrollable row of chips/tabs without an OS scrollbar. Edges fade and (from md up)
 * arrow buttons appear only when items are hidden on that side; a vertical mouse wheel scrolls
 * the row sideways until it reaches an end, then scrolls the page as usual.
 */
export function ScrollStrip({ children, className = '', wrapperClassName = '', activeKey, fade = 48, ariaLabel }: ScrollStripProps) {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const ref = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });

  useEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      const left = strip.scrollLeft > 4;
      const right = strip.scrollLeft < max - 4;
      setOverflow(prev => (prev.left === left && prev.right === right ? prev : { left, right }));
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || strip.scrollWidth <= strip.clientWidth) return;
      const max = strip.scrollWidth - strip.clientWidth;
      if ((event.deltaY < 0 && strip.scrollLeft <= 0) || (event.deltaY > 0 && strip.scrollLeft >= max - 1)) return;
      event.preventDefault();
      strip.scrollBy({ left: event.deltaY, behavior: 'auto' });
    };
    update();
    strip.addEventListener('scroll', update, { passive: true });
    strip.addEventListener('wheel', onWheel, { passive: false });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(strip);
    return () => {
      strip.removeEventListener('scroll', update);
      strip.removeEventListener('wheel', onWheel);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const strip = ref.current;
    const active = strip?.querySelector<HTMLElement>('[data-strip-active="true"]');
    if (!strip || !active || strip.scrollWidth <= strip.clientWidth) return;
    const stripRect = strip.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.left >= stripRect.left + fade && activeRect.right <= stripRect.right - fade) return;
    const target = strip.scrollLeft + (activeRect.left - stripRect.left) - (strip.clientWidth - activeRect.width) / 2;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: Math.max(0, target), behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [activeKey, fade]);

  const scrollBy = (direction: 1 | -1) => {
    const strip = ref.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth * 0.7, behavior: 'smooth' });
  };

  const mask = maskFor(overflow.left, overflow.right, fade);

  return (
    <div className={`relative ${wrapperClassName}`}>
      <div
        ref={ref}
        role={ariaLabel ? 'group' : undefined}
        aria-label={ariaLabel}
        className={`scrollbar-none overflow-x-auto overscroll-x-contain ${className}`}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        {children}
      </div>
      {([['left', -1, ChevronLeft], ['right', 1, ChevronRight]] as const).map(([side, direction, Chevron]) => (
        <button
          key={side}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => scrollBy(direction)}
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 ${side === 'left' ? 'left-1' : 'right-1'} w-7 h-7 items-center justify-center rounded-full border shadow-sm cursor-pointer transition-opacity duration-200 ${
            overflow[side] ? 'opacity-100' : 'opacity-0 pointer-events-none'
          } ${
            isLight
              ? 'bg-white border-slate-300 text-slate-700 hover:text-cyan-700 hover:border-cyan-600'
              : 'bg-slate-900 border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400'
          }`}
        >
          <Chevron className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}
