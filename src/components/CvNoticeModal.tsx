import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Loader2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { personalInfo } from '../data/personalInfo';
import { CV_HEIGHT, CV_WIDTH, DilshadCvCard } from './DilshadCvCard';

interface CvNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvNoticeModal({ open, onClose }: CvNoticeModalProps) {
  const cvRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.55);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const updateScale = () => {
      const containerWidth = frameRef.current?.clientWidth ?? Math.min(window.innerWidth - 48, 860);
      const maxHeight = Math.max(window.innerHeight * 0.72, 360);
      const nextScale = Math.min(containerWidth / CV_WIDTH, maxHeight / CV_HEIGHT, 0.72);
      setScale(Math.max(nextScale, 0.3));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [open]);

  const handleDownloadPng = async () => {
    if (!cvRef.current || downloading) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cvRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        width: CV_WIDTH,
        height: CV_HEIGHT,
        style: {
          transform: 'none',
          transformOrigin: 'top left',
        },
      });
      const link = document.createElement('a');
      link.download = 'Dilshad-Ansari-CV.png';
      link.href = dataUrl;
      link.click();
    } catch {
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-emerald-900/55 bg-[#07130C] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-emerald-900/45 px-4 py-3 sm:px-6 sm:py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-800/50 bg-[#030705]/70 text-[#34D399]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="cv-modal-title"
                    className="truncate font-display text-base font-semibold text-[#F8FAFC] sm:text-lg"
                  >
                    {personalInfo.name} — CV
                  </h2>
                  <p className="truncate text-xs text-[#94A3B8]">
                    {personalInfo.academicLevel} · DHIU
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading}
                  className="btn-sheen inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#021208] hover:bg-[#34D399] disabled:opacity-70 transition-colors cursor-pointer sm:text-sm"
                >
                  {downloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>{downloading ? 'Preparing...' : 'Download CV'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-900/45 text-[#94A3B8] hover:bg-emerald-950/70 hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body — Crisp responsive scaled vector CV */}
            <div className="flex-1 overflow-auto bg-[#030705] p-3 sm:p-5">
              <div
                ref={frameRef}
                className="mx-auto flex w-full items-center justify-center"
                style={{ minHeight: `${Math.round(CV_HEIGHT * scale)}px` }}
              >
                <div
                  className="overflow-hidden rounded-xl border border-emerald-900/40 shadow-2xl"
                  style={{
                    width: `${Math.round(CV_WIDTH * scale)}px`,
                    height: `${Math.round(CV_HEIGHT * scale)}px`,
                  }}
                >
                  <div
                    style={{
                      width: `${CV_WIDTH}px`,
                      height: `${CV_HEIGHT}px`,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <DilshadCvCard ref={cvRef} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
