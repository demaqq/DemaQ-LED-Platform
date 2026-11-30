/**
 * Below-the-fold sections mount lazily (see DeferredSection). Until then a placeholder carries the
 * section id and `data-deferred-section`. scrollToSection() asks the target to mount, waits for the
 * real section to render, scrolls to it, and re-aligns if sections above it grow while loading.
 */
export const REVEAL_SECTION_EVENT = 'demaq:reveal-section';

function headerOffset(): number {
  const header = document.querySelector('header');
  return (header ? Math.round(header.getBoundingClientRect().height) : 112) + 14;
}

function targetTop(element: Element): number {
  return element.getBoundingClientRect().top + window.scrollY - headerOffset();
}

export function scrollToSection(id: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<string>(REVEAL_SECTION_EVENT, { detail: id }));

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();

  const settle = (element: Element, passes: number) => {
    // Sections above the target may mount and change height after the first scroll; re-align.
    window.setTimeout(() => {
      const current = document.getElementById(id) ?? element;
      const drift = current.getBoundingClientRect().top - headerOffset();
      if (Math.abs(drift) > 24) window.scrollTo({ top: targetTop(current), behavior: 'auto' });
      if (passes > 1) settle(current, passes - 1);
    }, 450);
  };

  const attempt = () => {
    const element = document.getElementById(id);
    if (element && !element.hasAttribute('data-deferred-section')) {
      window.scrollTo({ top: targetTop(element), behavior: reducedMotion ? 'auto' : 'smooth' });
      settle(element, 3);
      return;
    }
    if (performance.now() - started < 4000) {
      requestAnimationFrame(attempt);
    } else if (element) {
      element.scrollIntoView({ block: 'start' });
    }
  };
  requestAnimationFrame(attempt);
}
