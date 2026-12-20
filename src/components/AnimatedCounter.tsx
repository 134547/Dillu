import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export type CounterMode = 'countup' | 'odometer' | 'turbo';

interface AnimatedCounterProps {
  /** Target numeric value to animate to */
  to: number;
  /** Optional starting value (default 0) */
  from?: number;
  /** Animation duration in milliseconds (default 1400ms for smooth CodeSpot-style count-up) */
  duration?: number;
  /** Optional prefix such as '#' or '+' */
  prefix?: string;
  /** Optional suffix such as '+' or '%' */
  suffix?: string;
  /** Minimum digits with leading zeros (e.g. 2 renders 03, 08) */
  padZero?: number;
  /** Visual mode: smooth count-up ('countup' default), slot-wheel ('odometer'), or fast ('turbo') */
  mode?: CounterMode;
  /** Increment this value to replay the count animation (e.g. on hover/click) */
  replayKey?: number;
  /** Optional callback fired when progress changes (0..1) so parent can sync progress bars */
  onComplete?: () => void;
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
 * Smooth CodeSpot-inspired numeric counter that visibly counts up from 0 to target
 * whenever scrolled into view or replayed via hover/tap, with a crisp completion pop.
 */
export function AnimatedCounter({
  to,
  from = 0,
  duration = 1400,
  prefix = '',
  suffix = '',
  padZero = 0,
  mode = 'countup',
  replayKey = 0,
  onComplete,
  className = '',
  glyphClassName = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const [displayValue, setDisplayValue] = useState(from);
  const [donePulse, setDonePulse] = useState(0);

  const formattedTarget = useMemo(
    () => (padZero > 0 ? String(to).padStart(padZero, '0') : String(to)),
    [to, padZero]
  );

  // Smooth count-up / turbo animation loop (re-runs whenever scrolled into view or replayed)
  useEffect(() => {
    if (mode === 'odometer') return;
    if (!inView && replayKey === 0) return;

    let frameId = 0;
    const startTime = performance.now();
    const startVal = from;
    const delta = to - startVal;
    const effectiveDuration = mode === 'turbo' ? Math.min(duration, 700) : duration;

    setDisplayValue(startVal);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / effectiveDuration, 1);
      // Smooth CodeSpot-style cubic/expo ease-out so every integer step reads clearly
      const eased =
        progress === 1
          ? 1
          : mode === 'turbo'
            ? 1 - Math.pow(2, -9 * progress)
            : 1 - Math.pow(1 - progress, 3.2);

      const next = Math.round(startVal + delta * eased);
      setDisplayValue(next);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(to);
        setDonePulse((p) => p + 1);
        onComplete?.();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [mode, inView, to, from, duration, replayKey, onComplete]);

  if (mode === 'odometer') {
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

  const formatted =
    padZero > 0 ? String(displayValue).padStart(padZero, '0') : String(displayValue);

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${formattedTarget}${suffix}`}
      className={`tabular-nums inline-flex items-baseline ${className}`}
    >
      <motion.span
        key={donePulse}
        initial={donePulse > 0 ? { scale: 1.08 } : false}
        animate={{ scale: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-baseline"
      >
        {prefix && (
          <span aria-hidden="true" className={glyphClassName}>
            {prefix}
          </span>
        )}
        <span aria-hidden="true" className={glyphClassName}>
          {formatted}
        </span>
        {suffix && (
          <span aria-hidden="true" className={`ml-[0.04em] ${glyphClassName}`}>
            {suffix}
          </span>
        )}
      </motion.span>
    </span>
  );
}
