import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

interface DialogOptions {
  /** Modal dialogs lock page scroll and keep Tab focus inside. Non-modal panels (the chatbot) only close on Escape. */
  modal?: boolean;
}

const FOCUSABLE = [
  'a[href]', 'area[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])', 'textarea:not([disabled])', 'iframe', '[tabindex]:not([tabindex="-1"])', '[contenteditable="true"]'
].join(',');

// Open dialogs, topmost last: only the topmost reacts to Escape / Tab.
const openDialogs: symbol[] = [];
let scrollLocks = 0;
let savedOverflow = '';
let savedPaddingRight = '';

function lockScroll() {
  if (scrollLocks++ > 0) return;
  const body = document.body;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  savedOverflow = body.style.overflow;
  savedPaddingRight = body.style.paddingRight;
  body.style.overflow = 'hidden';
  // Keep the layout from shifting when the page scrollbar disappears.
  if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
}

function unlockScroll() {
  if (--scrollLocks > 0) return;
  scrollLocks = 0;
  document.body.style.overflow = savedOverflow;
  document.body.style.paddingRight = savedPaddingRight;
}

const visibleFocusables = (root: HTMLElement) =>
  [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(el => el.offsetParent !== null || el === document.activeElement);

/**
 * Accessible dialog behaviour for a container: Escape closes the topmost dialog, focus moves into
 * the dialog (an element marked `data-autofocus`, else the container) and returns to the opener on
 * close. Modal dialogs also lock page scroll and keep Tab / Shift+Tab inside.
 * Give the container `role="dialog"`, `aria-modal`, an accessible name and `tabIndex={-1}`.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, isOpen: boolean, onClose: () => void, { modal = true }: DialogOptions = {}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const id = Symbol('dialog');
    openDialogs.push(id);
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (modal) lockScroll();

    const frame = requestAnimationFrame(() => {
      const root = ref.current;
      if (!root || root.contains(document.activeElement)) return;
      const preferred = root.querySelector<HTMLElement>('[data-autofocus]');
      (preferred ?? root).focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (openDialogs[openDialogs.length - 1] !== id) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (!modal || event.key !== 'Tab') return;
      const root = ref.current;
      if (!root) return;
      const items = visibleFocusables(root);
      if (items.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === root || !root.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !root.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      const index = openDialogs.indexOf(id);
      if (index !== -1) openDialogs.splice(index, 1);
      if (modal) unlockScroll();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen, modal, ref]);
}
