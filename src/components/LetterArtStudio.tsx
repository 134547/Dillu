import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Maximize2, X } from 'lucide-react';
import { TypographyPortrait } from './TypographyPortrait';

interface LetterArtItem {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  objectPosition: 'top' | 'center';
  words: string[];
}

const LETTER_ART_ITEMS: LetterArtItem[] = [
  {
    id: 'turban-portrait',
    url: '/assets/aistudio/11766509_c44a3af3.jpg',
    title: 'Dilshad Ansari — Portrait',
    subtitle: 'White-Turban Editorial Letter Poster',
    objectPosition: 'top',
    words: ['Dilshad', 'Ansari', 'DILLU', 'DHIU', 'Scholar', 'Fiqh', 'Creator', 'Darul Huda', 'Palamu', 'WebDev'],
  },
  {
    id: 'stage-recognition',
    url: '/assets/aistudio/image_0f534ac9.png',
    title: 'Stage Recognition',
    subtitle: 'Arts Runners Up · DHIU NIICS',
    objectPosition: 'top',
    words: ['Dilshad', 'Ansari', 'Award', 'DHIU', 'NIICS', 'Arts', 'Winner', 'Reader', 'Stage', 'Leader'],
  },
  {
    id: 'coastal-portrait',
    url: '/assets/aistudio/1773730995202_ae2b707d.jpg',
    title: 'Coastal Portrait',
    subtitle: 'Class Excursion · Darul Huda',
    objectPosition: 'top',
    words: ['Dilshad', 'Ansari', 'Ocean', 'Journey', 'DILLU', 'DHIU', 'Creator', 'Horizon', 'Excursion', 'Art'],
  },
  {
    id: 'boating',
    url: '/assets/aistudio/1000070371_bc907021.jpg',
    title: 'El-Recorrido · Boating',
    subtitle: 'Afnan Friends Kayaking',
    objectPosition: 'center',
    words: ['El-Recorrido', 'Afnan', 'Friends', 'Boating', 'Kayak', 'River', 'Dilshad', 'DILLU', 'Trip', 'Joy'],
  },
  {
    id: 'hill-climb',
    url: '/assets/aistudio/1000070263_cdf97b7b.jpg',
    title: 'El-Recorrido · Hill Climb',
    subtitle: 'Rocky Cliff Crew',
    objectPosition: 'center',
    words: ['El-Recorrido', 'Afnan', 'Friends', 'Hills', 'Climb', 'Adventure', 'Dilshad', 'Summit', 'Trip', 'Sky'],
  },
  {
    id: 'campus-outdoor',
    url: '/assets/aistudio/image_5ea398dc.png',
    title: 'Outdoor Campus Portrait',
    subtitle: 'Darul Huda Campus',
    objectPosition: 'top',
    words: ['Dilshad', 'Ansari', 'Darul Huda', 'Campus', 'DHIU', 'NIICS', 'Scholar', 'Code', 'DILLU', 'AI'],
  },
];

export function LetterArtStudio() {
  const [renderedUrls, setRenderedUrls] = useState<Record<string, string>>({});
  const [activeModal, setActiveModal] = useState<LetterArtItem | null>(null);
  const [showOriginal, setShowOriginal] = useState(false);

  const handleDownload = (item: LetterArtItem) => {
    const dataUrl = renderedUrls[item.id];
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${item.id}-letter-art.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#7DFF8B]">
              Typography Portrait Studio
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              Every Photo Made of Letters
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">
              Har photo ko Dilshad ke asli naam aur alfaazon (Dilshad, Ansari, DHIU, El-Recorrido,
              Creator) se pixel-by-pixel ivory poster art mein badla gaya hai — tap karke bada
              dekhein ya download karein.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/65 p-1">
              <button
                type="button"
                onClick={() => setShowOriginal(false)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  !showOriginal ? 'bg-[#F4EFE4] text-black' : 'text-neutral-300 hover:text-white'
                }`}
              >
                Letter Art
              </button>
              <button
                type="button"
                onClick={() => setShowOriginal(true)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  showOriginal ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
                }`}
              >
                Original
              </button>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7DFF8B] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>All Gallery Letter Art</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LETTER_ART_ITEMS.map((item) => {
            const readyUrl = renderedUrls[item.id];
            return (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-white/15 bg-[#0C0C0E] transition-colors hover:border-[#E5C98B]/60"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal(item)}
                  aria-label={`Inspect ${item.title} letter art`}
                  className="relative block w-full overflow-hidden text-left cursor-pointer"
                >
                  {showOriginal ? (
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#121214]">
                      <img
                        src={item.url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          item.objectPosition === 'top' ? 'object-top' : 'object-center'
                        } transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                    </div>
                  ) : (
                    <TypographyPortrait
                      src={item.url}
                      alt={`${item.title} typography letter art portrait`}
                      words={item.words}
                      objectPosition={item.objectPosition}
                      onReady={(url) =>
                        setRenderedUrls((prev) =>
                          prev[item.id] === url ? prev : { ...prev, [item.id]: url }
                        )
                      }
                    />
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="truncate text-xs text-neutral-400">{item.subtitle}</p>
                  </div>
                  {readyUrl && !showOriginal && (
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      aria-label={`Download ${item.title} letter art`}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 text-[11px] font-semibold text-[#F4EFE4] hover:bg-[#F4EFE4] hover:text-black transition-colors cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Save</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-screen viewer modal for inspecting the typography portrait up close */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#0D0D10]"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close letter art preview"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-auto bg-[#F2ECE0]">
                {renderedUrls[activeModal.id] && !showOriginal ? (
                  <img
                    src={renderedUrls[activeModal.id]}
                    alt={activeModal.title}
                    className="w-full h-auto object-contain"
                  />
                ) : (
                  <TypographyPortrait
                    src={activeModal.url}
                    alt={activeModal.title}
                    words={activeModal.words}
                    objectPosition={activeModal.objectPosition}
                    eager
                    onReady={(url) =>
                      setRenderedUrls((prev) =>
                        prev[activeModal.id] === url ? prev : { ...prev, [activeModal.id]: url }
                      )
                    }
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-semibold text-white">
                    {activeModal.title}
                  </p>
                  <p className="truncate text-xs text-[#7DFF8B]">{activeModal.subtitle}</p>
                </div>
                {renderedUrls[activeModal.id] && (
                  <button
                    type="button"
                    onClick={() => handleDownload(activeModal)}
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#F4EFE4] px-4 text-xs font-semibold text-black hover:bg-[#7DFF8B] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Poster</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
