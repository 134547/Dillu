import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export type CounterMode = 'odometer' | 'turbo';

interface AnimatedCounterProps {
  /** Target numeric value to animate to */
  to: number;
  /** Optional starting value for turbo mode (default 0) */
  from?: number;
  /** Animation duration in milliseconds (default 580ms for fast snappy feel) */
  duration?: number;
  /** Optional prefix such as '#' or '+' */
  prefix?: string;
  /** Optional suffix such as '+' or '%' */
  suffix?: string;
  /** Minimum digits with leading zeros (e.g. 2 renders 03, 08) */
  padZero?: number;
  /** Visual mode: vertical rapid digit wheel ('odometer') or fast count ('turbo') */
  mode?: CounterMode;
  /** Increment this value to replay the high-speed roll animation (e.g. on hover) */
  replayKey?: number;
  /** Class applied to the outer wrapper */
  className?: string;
  /** Class applied to each visible numeral glyph (use for gradient text clipping) */
  glyphClassName?: string;
}

const WHEEL_DIGITS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
];

function OdometerDigit({
  digit,
  index,
  active,
  replayKey,
  durationSec,
  glyphClassName,
}: {
  digit: number;
  index: number;
  active: boolean;
  replayKey: number;
  durationSec: number;
  glyphClassName: string;
}) {
  // Spin through a full 0-9 revolution plus land precisely on the target digit
  const targetStep = 10 + digit;

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.06em] overflow-hidden align-top leading-[1.06]"
    >
      <motion.span
        key={`${replayKey}-${digit}-${index}`}
        initial={{ y: '0%' }}
        animate={
          active
            ? { y: `-${(targetStep / WHEEL_DIGITS.length) * 100}%` }
            : { y: '0%' }
        }
        transition={{
          duration: Math.max(0.32, durationSec + index * 0.05),
          delay: index * 0.035,
          ease: [0.19, 1, 0.22, 1],
        }}
        className="flex flex-col will-change-transform"
      >
        {WHEEL_DIGITS.map((num, i) => (
          <span
            key={i}
            className={`block h-[1.06em] leading-[1.06] ${glyphClassName}`}
          >
            {num}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * High-speed kinetic counter with two compositor-friendly modes:
 * - 'odometer': rapid vertical slot-wheel digits that whip past 0-9 and snap into place.
 * - 'turbo': snappy exponential ease-out numeric count-up.
 */
export function AnimatedCounter({
  to,
  from = 0,
  duration = 580,
  prefix = '',
  suffix = '',
  padZero = 0,
  mode = 'odometer',
  replayKey = 0,
  className = '',
  glyphClassName = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [turboValue, setTurboValue] = useState(prefersReducedMotion ? to : from);

  const formattedTarget = useMemo(
    () => (padZero > 0 ? String(to).padStart(padZero, '0') : String(to)),
    [to, padZero]
  );

  // Fast exponential ease-out loop for turbo mode
  useEffect(() => {
    if (mode !== 'turbo') return;
    if (prefersReducedMotion) {
      setTurboValue(to);
      return;
    }
    if (!inView && replayKey === 0) return;

    let frameId = 0;
    const startTime = performance.now();
    const startVal = replayKey > 0 ? 0 : from;
    const delta = to - startVal;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Fast punchy exponential ease-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -9 * progress);
      setTurboValue(Math.round(startVal + delta * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTurboValue(to);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [mode, inView, to, from, duration, replayKey, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span ref={ref} className={`tabular-nums inline-flex items-baseline ${className}`}>
        <span className={glyphClassName}>
          {prefix}
          {formattedTarget}
          {suffix}
        </span>
      </span>
    );
  }

  if (mode === 'turbo') {
    const formatted =
      padZero > 0 ? String(turboValue).padStart(padZero, '0') : String(turboValue);
    return (
      <span ref={ref} className={`tabular-nums inline-flex items-baseline ${className}`}>
        <span className={glyphClassName}>
          {prefix}
          {formatted}
          {suffix}
        </span>
      </span>
    );
  }

  const chars = formattedTarget.split('');
  const durationSec = duration / 1000;

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${formattedTarget}${suffix}`}
      className={`tabular-nums inline-flex items-baseline ${className}`}
    >
      {prefix && (
        <span aria-hidden="true" className={glyphClassName}>
          {prefix}
        </span>
      )}
      {chars.map((char, idx) => {
        const parsed = Number(char);
        if (Number.isNaN(parsed)) {
          return (
            <span key={idx} aria-hidden="true" className={glyphClassName}>
              {char}
            </span>
          );
        }
        return (
          <OdometerDigit
            key={idx}
            digit={parsed}
            index={idx}
            active={inView || replayKey > 0}
            replayKey={replayKey}
            durationSec={durationSec}
            glyphClassName={glyphClassName}
          />
        );
      })}
      {suffix && (
        <span aria-hidden="true" className={`ml-[0.02em] ${glyphClassName}`}>
          {suffix}
        </span>
      )}
    </span>
  );
}
