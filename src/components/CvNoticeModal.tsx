import { useEffect } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';

interface CvNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvNoticeModal({ open, onClose }: CvNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const cvUrl = personalInfo.cvUrl;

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-emerald-900/55 bg-[#07130C] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-emerald-900/45 px-4 py-3.5 sm:px-6 sm:py-4">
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
                {cvUrl && (
                  <a
                    href={cvUrl}
                    download="Dilshad-Ansari-CV.png"
                    className="btn-sheen inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#021208] hover:bg-[#34D399] transition-colors sm:text-sm"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download CV</span>
                  </a>
                )}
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

            {/* Body */}
            <div className="flex-1 overflow-auto bg-[#030705] p-3 sm:p-5">
              {cvUrl ? (
                <div className="mx-auto flex items-center justify-center">
                  <img
                    src={cvUrl}
                    alt={`${personalInfo.name} visual curriculum vitae`}
                    className="max-h-[74dvh] w-auto max-w-full rounded-xl border border-emerald-900/40 object-contain shadow-xl"
                  />
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="text-sm text-[#94A3B8]">
                    A downloadable CV file has not been attached yet.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
