import { useRef, useState, type MouseEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { AnimatedCounter } from './AnimatedCounter';

interface MetricTileProps {
  /** Target numeric value */
  value: number;
  /** Optional prefix such as '+' or '#' */
  prefix?: string;
  /** Optional suffix such as '+' or '%' */
  suffix?: string;
  /** Leading zero padding count (e.g. 2 renders 08) */
  padZero?: number;
  /** Count-up duration in ms */
  duration?: number;
  /** Primary metric title */
  label: string;
  /** Supporting subtitle */
  sublabel?: string;
  /** Optional numeral size classes */
  sizeClass?: string;
  /** Center-align numeral, divider, and labels */
  centered?: boolean;
  /** Optional external counter bumped by a shared refresh/replay button */
  externalReplayKey?: number;
}

/**
 * Interactive CodeSpot-style metric tile: counts smoothly from 0 to target on scroll
 * with a synchronized emerald progress line, cursor spotlight glow, and tap/hover replay.
 */
export function MetricTile({
  value,
  prefix = '',
  suffix = '',
  padZero = 0,
  duration = 1400,
  label,
  sublabel,
  sizeClass = 'text-4xl sm:text-5xl',
  centered = false,
  externalReplayKey = 0,
}: MetricTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  const inView = useInView(tileRef, { once: false, amount: 0.25 });
  const [replayKey, setReplayKey] = useState(0);
  const combinedReplayKey = replayKey + externalReplayKey;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = tileRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--tile-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--tile-y', `${event.clientY - rect.top}px`);
  };

  const triggerReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div
      ref={tileRef}
      onMouseEnter={triggerReplay}
      onMouseMove={handleMouseMove}
      onClick={triggerReplay}
      className={`group relative overflow-hidden bg-[#051009] p-4 sm:p-6 lg:p-7 transition-colors duration-200 hover:bg-[#091c11] cursor-pointer select-none min-w-0 ${
        centered ? 'text-center' : ''
      }`}
    >
      {/* Cursor-tracking emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(240px circle at var(--tile-x, 50%) var(--tile-y, 50%), rgba(52, 211, 153, 0.16), transparent 70%)',
        }}
      />

      {/* Crisp top sheen bar on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#34D399] to-transparent transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="relative z-10">
        <p
          className={`font-display font-bold tracking-tight ${sizeClass} ${
            centered ? 'flex justify-center' : ''
          }`}
        >
          <AnimatedCounter
            to={value}
            prefix={prefix}
            suffix={suffix}
            padZero={padZero}
            duration={duration}
            mode="countup"
            replayKey={combinedReplayKey}
            glyphClassName="text-electric-gradient"
          />
        </p>

        {/* Synced emerald progress bar filling as the counter reaches target */}
        <div
          aria-hidden="true"
          className={`my-3 h-[2px] w-12 overflow-hidden rounded-full bg-emerald-950/90 transition-all duration-300 group-hover:w-20 ${
            centered ? 'mx-auto' : ''
          }`}
        >
          <motion.span
            key={`${inView ? 'in' : 'out'}-${combinedReplayKey}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView || combinedReplayKey > 0 ? 1 : 0 }}
            transition={{
              duration: duration / 1000,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'left center' }}
            className="block h-full w-full bg-gradient-to-r from-[#10B981] to-[#6EE7B7] shadow-[0_0_8px_rgba(52,211,153,0.65)]"
          />
        </div>

        <p className="text-xs font-medium text-[#F8FAFC] sm:text-sm">
          {label}
        </p>
        {sublabel && (
          <p className="mt-0.5 text-xs text-[#94A3B8]">{sublabel}</p>
        )}
      </div>
    </div>
  );
}
