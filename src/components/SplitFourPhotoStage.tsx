import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SplitFourPhotoStageProps {
  url: string;
  title: string;
  subtitle?: string;
  alt?: string;
  filterClass?: string;
  isPlaying?: boolean;
  /** Optional slice arrangement: 4 stacked horizontal pages (default), 2×2 quad, or single full photo */
  defaultLayout?: '4-pages' | 'full';
  /** Disable inner label pills for ultra-clean card thumbnails */
  compact?: boolean;
  className?: string;
}

const SLICE_LABELS = ['01', '02', '03', '04'];
const SLICE_ENTRANCE_X = [-14, 14, -10, 12];

/**
 * Splits ANY single photo cleanly into 4 separate animated liquid-glass pages
 * (01 top/head → 02 chest/upper body → 03 torso/hands → 04 lower body/full stance)
 * with mathematically exact alignment so together all 4 parts show the complete,
 * properly-sized photograph with zero giant over-zoom.
 */
export function SplitFourPhotoStage({
  url,
  title,
  subtitle,
  alt,
  filterClass = '',
  isPlaying = true,
  defaultLayout = '4-pages',
  compact = false,
  className = '',
}: SplitFourPhotoStageProps) {
  const [layout, setLayout] = useState<'4-pages' | 'full'>(defaultLayout);

  return (
    <div className={`w-full flex flex-col items-center ${className}`}>
      {/* Toggle between 4 connected pages and full single view */}
      {!compact && (
        <div className="mb-3 flex items-center gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setLayout('4-pages')}
            className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              layout === '4-pages' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
            }`}
          >
            4 Pages Split
          </button>
          <button
            type="button"
            onClick={() => setLayout('full')}
            className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              layout === 'full' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
            }`}
          >
            Full Photo
          </button>
        </div>
      )}

      {/* Exact portrait aspect container so the complete photo is ALWAYS properly sized */}
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4]">
        {layout === '4-pages' ? (
          <div className="flex h-full w-full flex-col gap-1.5 sm:gap-2">
            {[0, 1, 2, 3].map((sliceIndex) => (
              <motion.div
                key={sliceIndex}
                initial={{ opacity: 0.9, x: 0 }}
                animate={
                  isPlaying
                    ? {
                        x: [0, sliceIndex % 2 === 0 ? 3 : -3, 0],
                      }
                    : { x: 0 }
                }
                transition={{
                  duration: 5 + sliceIndex * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative flex-1 w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/22 bg-[#0E0E10] shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={`${url}-${sliceIndex}`}
                    initial={{ opacity: 0, x: SLICE_ENTRANCE_X[sliceIndex] }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -SLICE_ENTRANCE_X[sliceIndex] * 0.6 }}
                    transition={{
                      duration: 0.52,
                      delay: sliceIndex * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={url}
                      alt={sliceIndex === 0 ? alt || title : ''}
                      aria-hidden={sliceIndex !== 0}
                      referrerPolicy="no-referrer"
                      style={{
                        height: '400%',
                        top: `${-sliceIndex * 100}%`,
                      }}
                      className={`absolute inset-x-0 w-full max-w-none object-cover object-center ${filterClass}`}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp thin sheen & subtle page number badge inside each slice */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl sm:rounded-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/55 to-transparent"
                />
                {!compact && (
                  <span className="pointer-events-none absolute left-2.5 top-2 z-10 text-[10px] font-bold tracking-widest tabular-nums text-[#7DFF8B] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {SLICE_LABELS[sliceIndex]}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/25 bg-[#0E0E10] shadow-[0_16px_42px_rgba(0,0,0,0.55)]">
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={`full-${url}`}
                src={url}
                alt={alt || title}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-center ${filterClass}`}
              />
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Crisp caption right beneath the 4-part photo */}
      {!compact && (
        <div className="mt-3 text-center max-w-[340px]">
          <p className="truncate font-display text-sm sm:text-base font-semibold text-white">
            {title}
          </p>
          {subtitle && (
            <p className="truncate text-[11px] font-medium text-[#7DFF8B]">{subtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}
