import { useEffect } from 'react';
import { FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-emerald-900/45 bg-[#07130C] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-800/50 bg-[#030705]/60 text-[#34D399]">
                <FileText className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-emerald-950/70 hover:text-[#F8FAFC] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2
              id="cv-notice-title"
              className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]"
            >
              CV Upload Pending
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              A downloadable CV file has not been attached yet. Add your PDF path to
              <span className="text-[#F8FAFC]"> cvUrl </span>
              inside <span className="text-[#F8FAFC]">src/data/personalInfo.ts</span> to
              enable direct downloads.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
