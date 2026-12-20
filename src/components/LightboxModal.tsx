import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface LightboxEntry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string | null;
  liveUrl?: string | null;
  /** Optional clockwise CSS rotation in degrees (e.g. 90 for sideways photos) */
  rotateDeg?: number;
}

interface LightboxModalProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (event.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030705]/95 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs text-[#94A3B8] truncate">
                <span>{current.subtitle}</span>
                {items.length > 1 && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-slate-600">
                      ·
                    </span>
                    <span className="tabular-nums">
                      {activeIndex + 1} / {items.length}
                    </span>
                  </>
                )}
              </p>
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC] truncate">
                {current.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {current.imageUrl && (
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-800/55 bg-[#07130C] text-[#F8FAFC] hover:border-[#34D399] transition-colors cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="h-4 w-4" />
                  ) : (
                    <ZoomIn className="h-4 w-4" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-800/55 bg-[#07130C] text-[#F8FAFC] hover:border-[#34D399] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center canvas */}
          <div
            className="relative my-3 flex flex-1 items-center justify-center overflow-hidden sm:my-4"
            onClick={(event) => event.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous item"
                className="hidden sm:inline-flex absolute left-4 z-10 h-11 w-11 items-center justify-center rounded-full border border-emerald-800/55 bg-[#07130C]/90 text-[#F8FAFC] hover:border-[#34D399] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="flex max-h-[62dvh] sm:max-h-[68dvh] w-full max-w-4xl items-center justify-center overflow-auto px-1 sm:px-14">
              {current.imageUrl ? (
                <img
                  src={current.imageUrl}
                  alt={current.title}
                  referrerPolicy="no-referrer"
                  style={
                    current.rotateDeg
                      ? { transform: `rotate(${current.rotateDeg}deg) scale(${zoomed ? 1.35 : 0.92})` }
                      : undefined
                  }
                  className={`${
                    current.rotateDeg ? 'max-h-[44dvh] max-w-[44dvh] sm:max-h-[48vh] sm:max-w-[48vh]' : 'max-h-[60dvh] sm:max-h-[66vh]'
                  } w-auto rounded-xl object-contain transition-transform duration-300 ${
                    zoomed
                      ? `${current.rotateDeg ? '' : 'scale-150 '}cursor-zoom-out`
                      : `${current.rotateDeg ? '' : 'scale-100 '}cursor-zoom-in`
                  }`}
                  onClick={() => setZoomed((prev) => !prev)}
                />
              ) : (
                <div className="flex aspect-[16/10] w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-emerald-900/45 bg-[#07130C] p-6 sm:p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-800/45 bg-[#030705]/60 text-[#34D399]">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                    {current.title}
                  </p>
                  <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
                    {current.description}
                  </p>
                </div>
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next item"
                className="hidden sm:inline-flex absolute right-4 z-10 h-11 w-11 items-center justify-center rounded-full border border-emerald-800/55 bg-[#07130C]/90 text-[#F8FAFC] hover:border-[#34D399] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Mobile Prev / Next controls */}
          {items.length > 1 && (
            <div
              className="mb-3 flex items-center justify-center gap-3 sm:hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous item"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-800/55 bg-[#07130C] text-xs font-medium text-[#F8FAFC] active:border-[#34D399]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next item"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-800/55 bg-[#07130C] text-xs font-medium text-[#F8FAFC] active:border-[#34D399]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Bottom caption */}
          <div
            className="flex flex-col gap-3 border-t border-emerald-900/45 pt-4 sm:flex-row sm:items-center sm:justify-between"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-sm text-[#94A3B8] max-w-2xl">{current.description}</p>
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#021208] hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>View Live Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
