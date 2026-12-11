'use client';

import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 26, className }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // also reveal anything the viewport has already passed (fast scroll, deep link)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : reduce ? { opacity: 0 } : { opacity: 0, y }}
      transition={{ duration: reduce ? 0.25 : 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ value, suffix = '', decimals = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.7,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  const text = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-US');

  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}

export function Modal({ open, onClose, children, labelledBy }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ---------- icons ---------- */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Icon = {
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" className="ico arrow" aria-hidden="true" {...base} {...p}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
      <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2.2 2A17 17 0 014.5 5.7 2 2 0 016.5 3.5z" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} strokeWidth={2} {...p}>
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  ),
  Plus: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" {...base} strokeWidth={2} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Globe: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.3 3.6 8.5S14.4 18.2 12 20.5C9.6 18.2 8.4 15.2 8.4 12S9.6 5.8 12 3.5z" />
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" {...base} strokeWidth={1.8} {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  Up: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" {...base} strokeWidth={1.8} {...p}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  ),
  Chevron: (p) => (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" {...base} strokeWidth={1.8} {...p}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  Drag: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...base} strokeWidth={1.8} {...p}>
      <path d="M9 7L4.5 12 9 17M15 7l4.5 5-4.5 5" />
    </svg>
  ),
  Calendar: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v3.5M16 3v3.5" />
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  ),
  WhatsApp: (p) => (
    <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" {...base} {...p}>
      <path d="M20.5 11.7a8.5 8.5 0 01-12.6 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1120.5 11.7z" />
      <path d="M8.8 8.4c.5-.1.9.1 1.1.6l.6 1.3c.1.3 0 .6-.2.8l-.5.5c.6 1.1 1.5 1.9 2.6 2.4l.5-.6c.2-.2.5-.3.8-.2l1.4.6c.5.2.7.6.6 1.1-.2.9-1.1 1.5-2 1.4-2.9-.4-5.4-2.9-5.8-5.8-.1-.9.5-1.8 1.4-2z" />
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />
    </svg>
  ),
  Download: (p) => (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" {...base} {...p}>
      <path d="M12 4v10M8 11l4 4 4-4M5 19h14" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
      <path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};
