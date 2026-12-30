import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

interface EditorialDragShowcaseProps {
  onDownloadCv: () => void;
  spanningBackdrop?: boolean;
}

const TICKER_ITEMS = [
  'Islamic Studies',
  'Web Development',
  'Digital Creation',
  'Fiqh & Research',
  'Leadership',
  'AI Tools',
  'El-Recorrido Trip',
  'Darul Huda NIICS',
];

export function EditorialDragShowcase({
  onDownloadCv,
  spanningBackdrop = false,
}: EditorialDragShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeCard, setActiveCard] = useState<number>(0);

  const slides = personalInfo.heroPortraitSlides;

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 2) {
      setProgress(0);
      return;
    }
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / max));
    setProgress(ratio);
    const approxIndex = Math.round(ratio * Math.max(0, slides.length - 1));
    setActiveCard(approxIndex);
  }, [slides.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.56);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || e.button !== 0) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    el.scrollLeft = dragState.current.startScrollLeft - dx * 1.15;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    dragState.current.active = false;
    setIsDragging(false);
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      className={`relative px-3 pt-2 pb-10 sm:px-6 sm:pt-4 sm:pb-14 ${
        spanningBackdrop ? 'bg-transparent' : 'bg-[#050505]'
      }`}
    >
      {/* Translucent smoked glass bezel when spanning a shared 2-section continuous photo */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto max-w-[1380px] rounded-[28px] sm:rounded-[34px] p-2.5 sm:p-5 lg:p-7 ${
          spanningBackdrop
            ? 'bg-black/32 backdrop-blur-md border border-white/15'
            : 'bg-[#1D1D1D]'
        }`}
      >
        {/* Inner dark editorial showcase viewport */}
        <div
          className={`relative overflow-hidden rounded-[22px] sm:rounded-[26px] border border-white/12 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${
            spanningBackdrop ? 'bg-black/48 backdrop-blur-lg' : 'bg-[#0E0E0E]'
          }`}
        >
          {/* Top hairline kinetic ticker strip with ◄ ► diamond arrows */}
          <div className="border-b border-white/15 py-2.5 sm:py-3 overflow-hidden marquee-pause-hover">
            <div className="flex w-max animate-editorial-marquee-slow items-center gap-8 sm:gap-12 text-[11px] sm:text-xs font-medium tracking-wide text-neutral-300">
              {Array.from({ length: 4 }).map((_, loopIdx) => (
                <div key={loopIdx} className="flex items-center gap-8 sm:gap-12">
                  {TICKER_ITEMS.map((item) => (
                    <span key={`${loopIdx}-${item}`} className="inline-flex items-center gap-8 sm:gap-12 whitespace-nowrap">
                      <span>{item}</span>
                      <span aria-hidden="true" className="text-[9px] text-neutral-400 tracking-tighter">
                        ◀▶
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Main split interior */}
          <div className="grid grid-cols-1 items-stretch gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10 xl:p-12">
            {/* Left typographic column */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 min-w-0">
              <div className="pt-2 lg:pt-8">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[2.9rem] sm:text-6xl lg:text-[4.15rem] xl:text-[4.7rem] font-normal tracking-[-0.04em] leading-[0.95] text-[#F5F5F5]"
                >
                  {personalInfo.name.split(' ')[0]}
                  <span className="block">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
                </motion.h1>

                {/* Signature animated emerald ◄ Drag ► indicator */}
                <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7DFF8B]">
                    <button
                      type="button"
                      onClick={() => scrollByCards(-1)}
                      aria-label="Slide left"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#7DFF8B] hover:border-[#7DFF8B]/60 hover:bg-[#7DFF8B]/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4 animate-cue-left" />
                    </button>
                    <span className="tracking-wide select-none">Drag</span>
                    <button
                      type="button"
                      onClick={() => scrollByCards(1)}
                      aria-label="Slide right"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#7DFF8B] hover:border-[#7DFF8B]/60 hover:bg-[#7DFF8B]/10 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4 animate-cue-right" />
                    </button>
                  </div>

                  <span className="text-xs text-neutral-500">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* Bottom editorial intro + crisp minimal actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div>
                  <span aria-hidden="true" className="mb-2 block text-[10px] text-neutral-400">
                    ▾
                  </span>
                  <p className="max-w-sm text-xs sm:text-[13px] leading-relaxed text-neutral-300/90">
                    {personalInfo.shortIntro}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/projects"
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#F5F5F5] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#7DFF8B] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={onDownloadCv}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-medium text-[#F5F5F5] hover:border-[#7DFF8B] hover:text-[#7DFF8B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download CV</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Right interactive horizontal drag card showcase */}
            <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
              <div
                ref={scrollerRef}
                onScroll={updateScrollState}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                className={`flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory select-none ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {slides.map((slide, idx) => {
                  const numberLabel = String(idx + 1).padStart(2, '0');
                  const isEven = idx % 2 === 1;
                  const isHighlighted = activeCard === idx;

                  return (
                    <motion.article
                      key={slide.url}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.05, 0.35),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group relative w-[78vw] sm:w-[46%] lg:w-[48%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#191919] aspect-[3/4]"
                    >
                      <Link
                        to="/gallery"
                        draggable={false}
                        onClick={(e) => {
                          if (dragState.current.moved) {
                            e.preventDefault();
                          }
                        }}
                        className="block h-full w-full"
                      >
                        <img
                          src={slide.url}
                          alt={slide.alt}
                          draggable={false}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full ${
                            slide.fitClass
                              ? slide.fitClass
                                  .replace(/pb-\[\d+px\]|sm:pb-\[\d+px\]|pt-2\.5|sm:pt-3|px-3|sm:px-4|px-2|pt-2/g, '')
                                  .replace('object-contain', 'object-cover')
                              : 'object-cover object-top'
                          } transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                            isHighlighted ? 'contrast-[1.03]' : ''
                          }`}
                        />

                        {/* 4-part connected page seams (matching the 4-page split photo motif) */}
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex flex-col">
                          <div className="flex-1 border-b-2 border-[#050505]/70" />
                          <div className="flex-1 border-b-2 border-[#050505]/70" />
                          <div className="flex-1 border-b-2 border-[#050505]/70" />
                          <div className="flex-1" />
                        </div>

                        {/* Contrast scrim */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/25"
                        />

                        {/* Signature frosted glass circular lens reveal */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute h-36 w-36 rounded-full bg-white/15 backdrop-blur-xl transition-all duration-500 ease-out ${
                            isEven
                              ? 'left-3 top-1/2 -translate-y-1/2 opacity-55 group-hover:scale-125 group-hover:opacity-75'
                              : 'right-2 top-3 opacity-55 group-hover:scale-125 group-hover:opacity-75'
                          }`}
                        />

                        {/* Oversized acid-green index number (alternating corners like screenshot) */}
                        <span
                          className={`pointer-events-none absolute z-20 font-display text-5xl sm:text-6xl font-normal leading-none tracking-tight tabular-nums text-[#7DFF8B] transition-transform duration-300 group-hover:scale-105 ${
                            isEven ? 'bottom-5 left-5' : 'top-4 right-5'
                          }`}
                        >
                          {numberLabel}
                        </span>

                        {/* Floating diagonal arrow */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-white/85 transition-transform duration-300 group-hover:translate-x-[calc(-50%+6px)] group-hover:translate-y-[calc(-50%-6px)] group-hover:text-[#7DFF8B]"
                        >
                          <ArrowUpRight className="h-9 w-9 stroke-[1.35]" />
                        </span>

                        {/* Clean unboxed editorial caption */}
                        <div
                          className={`pointer-events-none absolute z-20 max-w-[78%] ${
                            isEven ? 'left-5 top-1/2 -translate-y-1/2' : 'bottom-5 left-5'
                          }`}
                        >
                          <p className="font-display text-sm sm:text-base font-medium leading-tight text-white">
                            {slide.title}
                          </p>
                          <p className="mt-1 text-[11px] text-neutral-300">
                            {slide.subtitle}
                          </p>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </div>

              {/* Bottom hairline animated scroll indicator track with ▲ ▼ markers */}
              <div className="mt-5 flex items-center gap-3">
                <span aria-hidden="true" className="text-[9px] text-neutral-400">
                  ▼
                </span>
                <div className="relative h-px flex-1 bg-white/25 overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#7DFF8B]"
                    animate={{
                      width: '28%',
                      left: `${progress * 72}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  />
                </div>
                <span aria-hidden="true" className="text-[9px] text-neutral-400">
                  ▲
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
