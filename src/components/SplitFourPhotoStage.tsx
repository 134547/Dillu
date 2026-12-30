import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEFAULT_LETTER_WORDS, useLetterArtUrl } from './TypographyPortrait';

export interface SplitPhotoItem {
  url: string;
  title: string;
  subtitle?: string;
  alt?: string;
  objectPosition?: 'top' | 'center' | 'bottom';
}

interface SplitFourPhotoStageProps {
  /** Single-item fallback props */
  url?: string;
  title?: string;
  subtitle?: string;
  alt?: string;
  objectPosition?: 'top' | 'center' | 'bottom';
  /** Full deck of photos so upcoming decks visibly wait behind the active front deck */
  items?: SplitPhotoItem[];
  activeIndex?: number;
  filterClass?: string;
  isPlaying?: boolean;
  /** Render all 10 exploded floating glass splits in ivory Typography Letter Art (default: true) */
  letterArt?: boolean;
  /** Step direction: 1 advances front 10-piece deck forward out & pulls behind forward; -1 reverses */
  direction?: 1 | -1;
  /** Disable caption for ultra-clean compact views */
  compact?: boolean;
  /** Optional max width override for the horizontal stage */
  maxWidthClass?: string;
  className?: string;
}

interface ExplodedPiece {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tx: number;
  ty: number;
  tz: number;
  borderClass: string;
  glowClass: string;
  shapeClass: string;
  floatAmp: number;
  floatDur: number;
}

const EXPLODED_PIECES: ExplodedPiece[] = [
  {
    id: 'top-bar',
    x: 4,
    y: 0,
    w: 58,
    h: 17,
    tx: -4,
    ty: -12,
    tz: 44,
    borderClass: 'border-[#38BDF8]/75',
    glowClass: 'drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 3,
    floatDur: 4.8,
  },
  {
    id: 'top-left-chip',
    x: 0,
    y: 19,
    w: 22,
    h: 18,
    tx: -16,
    ty: -6,
    tz: 58,
    borderClass: 'border-[#FB7185]/85',
    glowClass: 'drop-shadow-[0_0_14px_rgba(251,113,133,0.52)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 4,
    floatDur: 4.1,
  },
  {
    id: 'top-right-card',
    x: 64,
    y: 0,
    w: 36,
    h: 34,
    tx: 14,
    ty: -12,
    tz: 60,
    borderClass: 'border-[#FB7185]/80',
    glowClass: 'drop-shadow-[0_0_14px_rgba(251,113,133,0.46)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 3.5,
    floatDur: 5.2,
  },
  {
    id: 'core-center',
    x: 24,
    y: 19,
    w: 38,
    h: 37,
    tx: 0,
    ty: 0,
    tz: 26,
    borderClass: 'border-white/75',
    glowClass: 'drop-shadow-[0_0_12px_rgba(255,255,255,0.32)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 2.2,
    floatDur: 5.6,
  },
  {
    id: 'left-wing',
    x: 0,
    y: 39,
    w: 22,
    h: 30,
    tx: -20,
    ty: 4,
    tz: 48,
    borderClass: 'border-[#38BDF8]/85',
    glowClass: 'drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 4.5,
    floatDur: 4.4,
  },
  {
    id: 'mid-right-panel',
    x: 64,
    y: 36,
    w: 22,
    h: 26,
    tx: 8,
    ty: 2,
    tz: 38,
    borderClass: 'border-[#7DFF8B]/75',
    glowClass: 'drop-shadow-[0_0_12px_rgba(125,255,139,0.4)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 3,
    floatDur: 5.0,
  },
  {
    id: 'right-wing',
    x: 88,
    y: 36,
    w: 12,
    h: 38,
    tx: 22,
    ty: 6,
    tz: 54,
    borderClass: 'border-[#FB7185]/85',
    glowClass: 'drop-shadow-[0_0_15px_rgba(251,113,133,0.52)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 4.2,
    floatDur: 4.6,
  },
  {
    id: 'lower-wide-strip',
    x: 24,
    y: 58,
    w: 62,
    h: 18,
    tx: 2,
    ty: 6,
    tz: 40,
    borderClass: 'border-[#38BDF8]/75',
    glowClass: 'drop-shadow-[0_0_13px_rgba(56,189,248,0.42)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 2.8,
    floatDur: 4.9,
  },
  {
    id: 'bottom-hero-bar',
    x: 0,
    y: 74,
    w: 66,
    h: 26,
    tx: -14,
    ty: 16,
    tz: 68,
    borderClass: 'border-[#FB7185]/90',
    glowClass: 'drop-shadow-[0_0_18px_rgba(251,113,133,0.56)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 4.5,
    floatDur: 4.2,
  },
  {
    id: 'bottom-right-shard',
    x: 68,
    y: 78,
    w: 32,
    h: 22,
    tx: 16,
    ty: 12,
    tz: 32,
    borderClass: 'border-white/70',
    glowClass: 'drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]',
    shapeClass: 'clip-chamfer',
    floatAmp: 3.2,
    floatDur: 5.4,
  },
];

const OBJECT_POS_CLASS: Record<'top' | 'center' | 'bottom', string> = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

const DEPTH_STYLE = [
  { scale: 1, y: 0, opacity: 1, zIndex: 30, brightness: 1, blur: 0 },
  { scale: 0.87, y: -30, opacity: 0.52, zIndex: 20, brightness: 0.58, blur: 0.8 },
  { scale: 0.76, y: -56, opacity: 0.25, zIndex: 10, brightness: 0.4, blur: 1.5 },
];

const STACK_VARIANTS = {
  enter: ({ dir, depth }: { dir: number; depth: number }) =>
    dir < 0 && depth === 0
      ? {
          scale: 1.24,
          y: 44,
          opacity: 0,
          zIndex: 40,
          filter: 'brightness(1.08) blur(3px)',
        }
      : {
          scale: 0.66,
          y: -78,
          opacity: 0,
          zIndex: 5,
          filter: 'brightness(0.4) blur(2px)',
        },
  visible: ({ depth }: { dir: number; depth: number }) => {
    const s = DEPTH_STYLE[depth] || DEPTH_STYLE[2];
    return {
      scale: s.scale,
      y: s.y,
      opacity: s.opacity,
      zIndex: s.zIndex,
      filter: `brightness(${s.brightness}) blur(${s.blur}px)`,
    };
  },
  exit: ({ dir }: { dir: number; depth: number }) =>
    dir >= 0
      ? {
          scale: 1.24,
          y: 44,
          opacity: 0,
          zIndex: 40,
          filter: 'brightness(1.08) blur(3px)',
        }
      : {
          scale: 0.66,
          y: -78,
          opacity: 0,
          zIndex: 5,
          filter: 'brightness(0.4) blur(2px)',
        },
};

function getCustomWords(item: SplitPhotoItem): string[] {
  const firstToken = item.title.split(/[\s—·-]+/)[0]?.trim();
  const base = firstToken && firstToken.length >= 2 ? [firstToken] : [];
  const subToken = item.subtitle?.split(/[\s—·-]+/)[0]?.trim();
  const extra = subToken && subToken.length >= 2 ? [subToken] : [];
  return [...base, ...extra, ...DEFAULT_LETTER_WORDS];
}

function ExplodedDeckLayer({
  item,
  isFront,
  isPlaying,
  letterArt,
  filterClass,
}: {
  item: SplitPhotoItem;
  isFront: boolean;
  isPlaying: boolean;
  letterArt: boolean;
  filterClass: string;
}) {
  const posType = item.objectPosition || 'top';
  const words = useMemo(() => getCustomWords(item), [item]);
  const displaySrc = useLetterArtUrl(item.url, letterArt, words, posType, 'landscape');
  const posClass = OBJECT_POS_CLASS[posType];

  return (
    <motion.div
      animate={
        isFront && isPlaying
          ? {
              rotateX: [26, 20, 26],
              rotateZ: [-11, -6, -11],
              rotateY: [8, 12, 8],
            }
          : { rotateX: 24, rotateZ: -9, rotateY: 9 }
      }
      transition={{
        duration: 7.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative h-full w-full"
    >
      {/* Deep multi-layer obsidian chassis plates beneath the 10 split pieces */}
      <div
        aria-hidden="true"
        style={{ transform: 'translateZ(-54px) translateY(28px)' }}
        className="pointer-events-none absolute inset-1 clip-chamfer border border-[#FB7185]/45 bg-[#12060A]/85 shadow-[0_0_34px_rgba(251,113,133,0.22)]"
      />
      <div
        aria-hidden="true"
        style={{ transform: 'translateZ(-30px) translateY(15px)' }}
        className="pointer-events-none absolute inset-0 clip-chamfer border border-[#38BDF8]/40 bg-[#051016]/82 shadow-[0_0_28px_rgba(56,189,248,0.2)]"
      />
      <div
        aria-hidden="true"
        style={{ transform: 'translateZ(-8px) translateY(4px)' }}
        className="pointer-events-none absolute inset-0 clip-chamfer border border-white/25 bg-[#09090C]/78"
      />

      {isFront && (
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-62px)' }}
          className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_35%_65%,rgba(251,113,133,0.24),transparent_52%),radial-gradient(circle_at_70%_35%,rgba(56,189,248,0.22),transparent_50%)] blur-2xl"
        />
      )}

      {/* All 10 exact-cropped floating chamfered pieces — rendered in real Typography Letter Art */}
      {EXPLODED_PIECES.map((piece, pIdx) => (
        <motion.div
          key={piece.id}
          animate={
            isFront && isPlaying
              ? {
                  x: [piece.tx * 0.65, piece.tx * 1.05, piece.tx * 0.65],
                  y: [piece.ty * 0.65, piece.ty * 1.05 - piece.floatAmp, piece.ty * 0.65],
                }
              : { x: piece.tx * 0.65, y: piece.ty * 0.65 }
          }
          whileHover={isFront ? { x: 0, y: 0, scale: 1.06, zIndex: 45 } : undefined}
          transition={{
            duration: piece.floatDur,
            repeat: isFront && isPlaying ? Infinity : 0,
            ease: 'easeInOut',
          }}
          style={{
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            width: `${piece.w}%`,
            height: `${piece.h}%`,
            transform: `translateZ(${piece.tz}px)`,
          }}
          className={`absolute ${piece.glowClass} will-change-transform`}
        >
          <div
            className={`relative h-full w-full overflow-hidden ${piece.shapeClass} border ${piece.borderClass} ${
              letterArt ? 'bg-[#F2ECE0]' : 'bg-[#0D0D11]'
            }`}
          >
            <img
              src={displaySrc}
              alt={isFront && pIdx === 3 ? item.alt || item.title : ''}
              aria-hidden={!isFront || pIdx !== 3}
              referrerPolicy="no-referrer"
              style={{
                width: `${(100 / piece.w) * 100}%`,
                height: `${(100 / piece.h) * 100}%`,
                left: `${-(piece.x / piece.w) * 100}%`,
                top: `${-(piece.y / piece.h) * 100}%`,
              }}
              className={`absolute max-w-none object-cover ${posClass} ${filterClass}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10"
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function MirrorReflection({
  item,
  letterArt,
}: {
  item: SplitPhotoItem;
  letterArt: boolean;
}) {
  const posType = item.objectPosition || 'top';
  const words = useMemo(() => getCustomWords(item), [item]);
  const displaySrc = useLetterArtUrl(item.url, letterArt, words, posType, 'landscape');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto mt-3 sm:mt-4 h-16 sm:h-24 w-[90%] overflow-hidden mirror-reflection-mask"
    >
      <div className="absolute inset-x-4 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(251,113,133,0.52),rgba(56,189,248,0.52),transparent)]" />
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={`refl-${displaySrc}`}
          src={displaySrc}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.48 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
          className="h-full w-full scale-y-[-1] object-cover object-bottom blur-[7px] saturate-120"
        />
      </AnimatePresence>
    </div>
  );
}

/**
 * Single signature 10-piece 3D exploded isometric glass deck floating over a glossy
 * obsidian mirror reflection floor — now rendered in real per-pixel Typography Letter Art
 * by default, with zero numbers on photos and continuous automatic forward progression.
 */
export function SplitFourPhotoStage({
  url = '',
  title = '',
  subtitle,
  alt,
  objectPosition = 'top',
  items,
  activeIndex = 0,
  filterClass = '',
  isPlaying = true,
  letterArt = true,
  direction = 1,
  compact = false,
  maxWidthClass = 'max-w-[660px]',
  className = '',
}: SplitFourPhotoStageProps) {
  const deck = useMemo<SplitPhotoItem[]>(() => {
    if (items && items.length > 0) return items;
    return [{ url, title, subtitle, alt, objectPosition }];
  }, [items, url, title, subtitle, alt, objectPosition]);

  const count = deck.length;
  const safeIdx = ((activeIndex % count) + count) % count;
  const activeItem = deck[safeIdx];

  const visibleLayers = useMemo(() => {
    const maxLayers = Math.min(3, count);
    const depths: number[] = [];
    for (let d = maxLayers - 1; d >= 0; d--) {
      depths.push(d);
    }
    return depths.map((depth) => {
      const idx = (safeIdx + depth) % count;
      return { item: deck[idx], idx, depth };
    });
  }, [deck, count, safeIdx]);

  return (
    <div className={`w-full flex flex-col items-center ${className}`}>
      <div
        className={`relative mx-auto w-full ${maxWidthClass} px-6 pt-16 pb-2 sm:px-10 sm:pt-20 sm:pb-4`}
      >
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] stage-perspective">
          <AnimatePresence initial={false} custom={{ dir: direction, depth: 0 }}>
            {visibleLayers.map(({ item, idx, depth }) => {
              const isFront = depth === 0;
              return (
                <motion.div
                  key={`${idx}-${item.url}`}
                  custom={{ dir: direction, depth }}
                  variants={STACK_VARIANTS}
                  initial="enter"
                  animate="visible"
                  exit="exit"
                  transition={{
                    duration: 0.78,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    pointerEvents: isFront ? 'auto' : 'none',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-0 h-full w-full will-change-transform origin-center"
                >
                  <ExplodedDeckLayer
                    item={item}
                    isFront={isFront}
                    isPlaying={isPlaying}
                    letterArt={letterArt}
                    filterClass={filterClass}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {activeItem && <MirrorReflection item={activeItem} letterArt={letterArt} />}
      </div>

      {!compact && activeItem && (
        <div className="relative h-12 w-full max-w-[460px] overflow-hidden px-2 text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeItem.url}-${safeIdx}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.04 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="inset-x-0"
            >
              <p className="truncate font-display text-sm sm:text-base font-semibold text-white">
                {activeItem.title}
              </p>
              {activeItem.subtitle && (
                <p className="truncate text-[11px] font-medium text-[#7DFF8B]">
                  {activeItem.subtitle}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
