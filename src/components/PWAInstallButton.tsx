import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'drawer';
}

export function PWAInstallButton({ variant = 'compact' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const canShowPrompt = isInstallable || isIOS;
  if (!canShowPrompt) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      {variant === 'drawer' ? (
        <button
          type="button"
          onClick={handleClick}
          className="btn-sheen flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-[#10B981]/15 px-4 py-3 text-left transition-colors hover:bg-[#10B981]/25 cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-[#021208]">
              <Smartphone className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F8FAFC]">Install App</p>
              <p className="truncate text-xs text-[#6EE7B7]">
                Add to phone home screen
              </p>
            </div>
          </div>
          <Download className="h-4 w-4 shrink-0 text-[#34D399]" />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label="Install app"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-500/45 bg-[#10B981]/15 px-2.5 text-xs font-semibold text-[#6EE7B7] hover:bg-[#10B981]/25 hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Install</span>
        </button>
      )}

      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-emerald-800/55 bg-[#07130C] p-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/pwa-192x192.png"
                    alt="Dilshad App icon"
                    className="h-11 w-11 rounded-xl border border-emerald-700/50 object-cover"
                  />
                  <div>
                    <h3
                      id="ios-install-title"
                      className="font-display text-base font-semibold text-[#F8FAFC]"
                    >
                      Install on iPhone
                    </h3>
                    <p className="text-xs text-[#6EE7B7]">Open like a real app</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install guide"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-emerald-950/70 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-3 rounded-xl border border-emerald-900/45 bg-[#030705]/70 p-3">
                  <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <p className="text-xs leading-relaxed">
                    1. Tap the <strong className="text-[#F8FAFC]">Share</strong> icon in Safari.
                  </p>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-emerald-900/45 bg-[#030705]/70 p-3">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <p className="text-xs leading-relaxed">
                    2. Scroll down and tap{' '}
                    <strong className="text-[#F8FAFC]">Add to Home Screen</strong>.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#10B981] py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors cursor-pointer"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
