import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SplitFourPhotoStageProps {
  url: string;
  title: string;
  subtitle?: string;
  alt?: string;
  filterClass?: string;
  isPlaying?: boolean;
  /** Slide direction: 1 slides next photo in from right (exit left), -1 reverses */
  direction?: 1 | -1;
  /** Optional slice arrangement: 4 wide side-by-side staggered pages (default) or single full photo */
  defaultLayout?: '4-pages' | 'full';
  /** Vertical focal point for cropping inside each wide panel */
  objectPosition?: 'top' | 'center' | 'bottom';
  /** Disable inner label pills for ultra-clean card thumbnails */
  compact?: boolean;
  /** Optional max width override for the horizontal stage */
  maxWidthClass?: string;
  className?: string;
}

const SLICE_LABELS = ['01', '02', '03', '04'];

/** Staggered ("tedha-medha") vertical offsets and tilt angles for the 4 side-by-side panels */
const SLICE_LAYOUT = [
  { y: -11, rotate: -2.6 },
  { y: 12, rotate: 2.1 },
  { y: -9, rotate: 2.4 },
  { y: 11, rotate: -2.2 },
];

const OBJECT_POS_CLASS: Record<'top' | 'center' | 'bottom', string> = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

const GROUP_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir >= 0 ? '106%' : '-106%',
    opacity: 0.35,
    scale: 0.96,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? '-106%' : '106%',
    opacity: 0.35,
    scale: 0.96,
  }),
};

/**
 * Splits ANY single photo horizontally into 4 wide, side-by-side staggered & tilted
 * ("tedha-medha") liquid-glass panels (`01 | 02 | 03 | 04`). When the photo changes,
 * ALL 4 panels slide out sideways together as one complete group while the next
 * photo's 4-panel group slides in to replace it.
 */
export function SplitFourPhotoStage({
  url,
  title,
  subtitle,
  alt,
  filterClass = '',
  isPlaying = true,
  direction = 1,
  defaultLayout = '4-pages',
  objectPosition = 'center',
  compact = false,
  maxWidthClass = 'max-w-[620px]',
  className = '',
}: SplitFourPhotoStageProps) {
  const [layout, setLayout] = useState<'4-pages' | 'full'>(defaultLayout);
  const posClass = OBJECT_POS_CLASS[objectPosition];

  return (
    <div className={`w-full flex flex-col items-center ${className}`}>
      {/* Toggle between 4 wide staggered panels and full single photo */}
      {!compact && (
        <div className="mb-2 flex items-center gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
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

      {/* Wide landscape stage with padding clearance so tilted corners never clip */}
      <div
        className={`group relative mx-auto w-full ${maxWidthClass} overflow-hidden px-3 py-6 sm:px-5 sm:py-7`}
      >
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10]">
          <AnimatePresence mode="sync" initial={false} custom={direction}>
            <motion.div
              key={`${layout}-${url}`}
              custom={direction}
              variants={GROUP_SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full will-change-transform"
            >
              {layout === '4-pages' ? (
                <div className="grid h-full w-full grid-cols-4 gap-1.5 sm:gap-2.5">
                  {[0, 1, 2, 3].map((sliceIndex) => {
                    const cfg = SLICE_LAYOUT[sliceIndex];
                    return (
                      <motion.div
                        key={sliceIndex}
                        initial={{ y: cfg.y, rotate: cfg.rotate }}
                        animate={
                          isPlaying
                            ? {
                                y: [cfg.y, cfg.y + (sliceIndex % 2 === 0 ? -4 : 4), cfg.y],
                                rotate: [
                                  cfg.rotate,
                                  cfg.rotate + (sliceIndex % 2 === 0 ? 0.5 : -0.5),
                                  cfg.rotate,
                                ],
                              }
                            : { y: cfg.y, rotate: cfg.rotate }
                        }
                        whileHover={{
                          y: cfg.y * 0.15,
                          rotate: 0,
                          scale: 1.03,
                          zIndex: 20,
                        }}
                        transition={{
                          duration: isPlaying ? 4.8 + sliceIndex * 0.45 : 0.35,
                          repeat: isPlaying ? Infinity : 0,
                          ease: 'easeInOut',
                        }}
                        className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/25 bg-[#0E0E10] shadow-[0_14px_30px_rgba(0,0,0,0.58)] will-change-transform"
                      >
                        <img
                          src={url}
                          alt={sliceIndex === 0 ? alt || title : ''}
                          aria-hidden={sliceIndex !== 0}
                          referrerPolicy="no-referrer"
                          style={{
                            width: '400%',
                            left: `${-sliceIndex * 100}%`,
                          }}
                          className={`absolute inset-y-0 h-full max-w-none object-cover ${posClass} ${filterClass}`}
                        />

                        {/* Crisp inner glass rim & subtle top shadow for badge readability */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-white/15"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/60 to-transparent"
                        />
                        {!compact && (
                          <span className="pointer-events-none absolute left-2 top-1.5 z-10 text-[9px] sm:text-[10px] font-bold tracking-widest tabular-nums text-[#7DFF8B] drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                            {SLICE_LABELS[sliceIndex]}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/25 bg-[#0E0E10] shadow-[0_16px_42px_rgba(0,0,0,0.55)]">
                  <img
                    src={url}
                    alt={alt || title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${posClass} ${filterClass}`}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Synchronized sliding caption beneath the wide 4-panel collage */}
      {!compact && (
        <div className="relative h-11 w-full max-w-[460px] overflow-hidden px-2 text-center">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={url}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -28 : 28 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="inset-x-0"
            >
              <p className="truncate font-display text-sm sm:text-base font-semibold text-white">
                {title}
              </p>
              {subtitle && (
                <p className="truncate text-[11px] font-medium text-[#7DFF8B]">{subtitle}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
