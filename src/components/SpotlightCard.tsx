import { useRef, type ReactNode, type MouseEvent } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Interactive obsidian-green card with a subtle cursor-tracking emerald light pool.
 * Uses CSS variables and compositor-only opacity for silky 60fps feedback.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--spotlight-x', `${x}px`);
    el.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-emerald-900/45 surface-glass transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/65 hover:shadow-[0_18px_48px_-24px_rgba(16,185,129,0.4)] ${className}`}
    >
      {/* Inner cursor-tracking emerald spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(380px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(52, 211, 153, 0.13), rgba(16, 185, 129, 0.05) 42%, transparent 72%)',
        }}
      />
      {/* Top edge razor shimmer line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(240px circle at var(--spotlight-x, 50%) 0%, rgba(110, 231, 183, 0.85), transparent 72%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
