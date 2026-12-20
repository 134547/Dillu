import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { EDITORIAL_ASSETS } from '../data/assets';

interface ProfileFrameProps {
  className?: string;
  showCaption?: boolean;
  /** Auto-advance interval in milliseconds (defaults to 2000ms) */
  intervalMs?: number;
}

/**
 * Auto-rotating portrait frame displaying Dilshad's own photographs with smooth
 * cross-fades, subtle scale settle, hover pause, manual slide switching, and
 * emerald obsidian vignette integration.
 */
export function ProfileFrame({
  className = '',
  showCaption = true,
  intervalMs = 2000,
}: ProfileFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = useMemo(() => {
    const configured =
      personalInfo.heroPortraitSlides && personalInfo.heroPortraitSlides.length > 0
        ? personalInfo.heroPortraitSlides
        : personalInfo.profilePhotoUrl
          ? [
              {
                url: personalInfo.profilePhotoUrl,
                alt: `${personalInfo.name} — Islamic Student, Web Developer, and Digital Creator`,
                title: personalInfo.name,
                subtitle: 'Darul Huda Islamic University · Palamu',
              },
            ]
          : [];
    return configured.filter((s) => !failedUrls[s.url]);
  }, [failedUrls]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused, intervalMs]);

  const goPrev = () => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  if (activeSlide) {
    return (
      <div
        className={`group relative overflow-hidden rounded-[28px] border border-emerald-500/35 bg-[#030705] shadow-[0_0_72px_-16px_rgba(16,185,129,0.48)] ${className}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Venom emerald atmospheric rim glow behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(16,185,129,0.32),rgba(7,19,12,0.58)_54%,#030705_88%)]"
        />

        {/* Smooth auto-changing full image (no excessive zoom or cropping) */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.url}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-10 overflow-hidden"
          >
            {/* Soft ambient blurred fill so non-matching aspect ratios look rich, not empty */}
            <img
              src={activeSlide.url}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-35 blur-2xl"
            />
            {/* Full crisp photograph with zero cropping and clear space above caption */}
            <img
              src={activeSlide.url}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedUrls((prev) => ({
                  ...prev,
                  [activeSlide.url]: true,
                }))
              }
              className={`relative z-10 h-full w-full ${
                'fitClass' in activeSlide && activeSlide.fitClass
                  ? activeSlide.fitClass
                  : 'object-contain object-center px-2 pt-2 pb-[88px] sm:pb-[96px]'
              }`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle emerald edge sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[28px] ring-1 ring-inset ring-emerald-400/25"
        />

        {/* Sharp tactical L-corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-l-2 border-t-2 border-[#34D399]/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-r-2 border-t-2 border-[#34D399]/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-l-2 border-[#34D399]/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-r-2 border-[#34D399]/75"
        />

        {/* Optional Prev/Next overlay controls on hover/focus */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous portrait photo"
              className="absolute left-2.5 top-1/2 z-30 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/35 bg-[#030705]/65 text-[#F8FAFC] opacity-0 backdrop-blur-sm transition-opacity hover:border-[#34D399] hover:text-[#34D399] focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next portrait photo"
              className="absolute right-2.5 top-1/2 z-30 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/35 bg-[#030705]/65 text-[#F8FAFC] opacity-0 backdrop-blur-sm transition-opacity hover:border-[#34D399] hover:text-[#34D399] focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Compact obsidian-emerald caption strip leaving full photo unobstructed above */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 sm:h-28 bg-gradient-to-t from-[#030705] via-[#030705]/92 to-transparent"
        />

        {showCaption && (
          <div className="absolute inset-x-0 bottom-0 z-30 px-5 pb-5 pt-5 sm:px-7 sm:pb-6 sm:pt-6">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeSlide.url}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <p className="truncate font-display text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
                      {activeSlide.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#6EE7B7]">
                      {activeSlide.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              {slides.length > 1 && (
                <span className="shrink-0 tabular-nums text-[11px] font-medium tracking-wider text-emerald-300/85">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
              )}
            </div>

            {/* Thin progress bars to tap/switch manually */}
            {slides.length > 1 && (
              <div className="mt-3.5 flex items-center gap-1.5" role="tablist" aria-label="Portrait slides">
                {slides.map((slide, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={slide.url}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show portrait ${idx + 1}: ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-emerald-950/90 cursor-pointer transition-colors hover:bg-emerald-900"
                    >
                      {active && (
                        <motion.span
                          key={`${slide.url}-${isPaused ? 'paused' : 'run'}`}
                          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isPaused || prefersReducedMotion ? 0 : intervalMs / 1000,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#10B981] to-[#6EE7B7]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-emerald-900/55 bg-[#07130C] ${className}`}
    >
      <img
        src={EDITORIAL_ASSETS.islamicKnowledge}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover opacity-40 emerald-backdrop"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/95 via-[#030705]/70 to-[#07130C]/50" />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-slate-600/60 bg-[#030705]/60 text-[#34D399]">
          <User className="h-9 w-9 stroke-[1.5]" />
        </div>
        <p className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {personalInfo.name}
        </p>
        <p className="mt-1.5 text-sm text-[#94A3B8]">Portrait Photo Placeholder</p>
      </div>
    </div>
  );
}
