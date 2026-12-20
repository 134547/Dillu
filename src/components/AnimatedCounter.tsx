import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  /** Target numeric value to count up to */
  to: number;
  /** Optional starting value (default 0) */
  from?: number;
  /** Animation duration in milliseconds (default 1400) */
  duration?: number;
  /** Optional prefix such as '#' or '+' */
  prefix?: string;
  /** Optional suffix such as '+' or '%' */
  suffix?: string;
  /** Minimum digits with leading zeros (e.g. 2 renders 03, 08) */
  padZero?: number;
  className?: string;
}

/**
 * Smooth viewport-triggered count-up numeral inspired by modern developer sites.
 * Uses cubic ease-out via requestAnimationFrame and honors reduced motion preferences.
 */
export function AnimatedCounter({
  to,
  from = 0,
  duration = 1400,
  prefix = '',
  suffix = '',
  padZero = 0,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? to : from);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(to);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const startTime = performance.now();
    const delta = to - from;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + delta * eased);
      setValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, to, from, duration, prefersReducedMotion]);

  const formatted =
    padZero > 0 ? String(value).padStart(padZero, '0') : String(value);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
