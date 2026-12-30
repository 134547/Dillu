import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Image as ImageIcon, Maximize2 } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  galleryItems,
  type GalleryCategory,
} from '../data/gallery';
import { LightboxModal, type LightboxEntry } from '../components/LightboxModal';
import { CvNoticeModal } from '../components/CvNoticeModal';
import { CV_HEIGHT, CV_WIDTH, DilshadCvCard } from '../components/DilshadCvCard';
import { TypographyPortrait } from '../components/TypographyPortrait';
import { PageMeta } from '../components/PageMeta';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [letterArtMode, setLetterArtMode] = useState(true);
  const [letterUrls, setLetterUrls] = useState<Record<string, string>>({});

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const lightboxEntries: LightboxEntry[] = useMemo(
    () =>
      filteredItems
        .filter((item) => item.id !== 'personal-visual-cv')
        .map((item) => ({
          id: item.id,
          title: item.title,
          subtitle: item.isEditorialArtwork
            ? `${item.category} · Decorative Editorial Artwork`
            : item.imageUrl
              ? item.category
              : `${item.category} · Upload Placeholder`,
          description: item.description,
          imageUrl:
            letterArtMode && letterUrls[item.id] ? letterUrls[item.id] : item.imageUrl,
          liveUrl: item.liveUrl,
          rotateDeg: letterArtMode && letterUrls[item.id] ? undefined : item.rotateDeg,
        })),
    [filteredItems, letterArtMode, letterUrls]
  );

  return (
    <div>
      <PageMeta
        title="Gallery & Memories"
        description="Visual gallery of Dilshad Ansari's portfolio — real event photos, paintings, posters, audio operations, web projects, and creative artwork."
      />

      {/* Hero */}
      <section className="border-b border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">My Creative World</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Gallery & Memories
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg text-slate-300">
            A Visual Collection of My Journey, Creativity, Projects, and Experiences.
          </p>
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
            Real campus photography from Darul Huda Islamic University, Khayal 2K26 teams,
            controllers, judges, candidates, stage &amp; sports moments, paintings, custom brand
            logos, live sound operations, and web projects.
          </p>
        </div>
      </section>

      {/* Filters & Masonry Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-emerald-900/45 pb-5 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-2 sm:flex-wrap sm:overflow-visible">
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#021208] font-semibold'
                      : 'border border-emerald-900/45 bg-[#07130C]/60 font-medium text-[#94A3B8] hover:border-emerald-500/50 hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 self-start rounded-full border border-white/15 bg-black/70 p-1 shrink-0 sm:self-auto">
            <button
              type="button"
              onClick={() => setLetterArtMode(true)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                letterArtMode ? 'bg-[#F4EFE4] text-black' : 'text-neutral-300 hover:text-white'
              }`}
            >
              Letter Art
            </button>
            <button
              type="button"
              onClick={() => setLetterArtMode(false)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                !letterArtMode ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
              }`}
            >
              Original
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isCvCard = item.id === 'personal-visual-cv';
            const lightboxPos = lightboxEntries.findIndex((entry) => entry.id === item.id);
            return (
            <article
              key={item.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#07130C]/65 transition-colors hover:border-[#10B981]/60 ${
                item.span === 'wide' && filteredItems.length >= 3 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  if (isCvCard) {
                    setCvModalOpen(true);
                  } else if (lightboxPos >= 0) {
                    setLightboxIndex(lightboxPos);
                  }
                }}
                className="relative block w-full overflow-hidden text-left cursor-pointer"
                aria-label={`Open ${item.title} in viewer`}
              >
                {isCvCard ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#08151B]">
                    <div
                      className="pointer-events-none absolute left-1/2 top-0"
                      style={{
                        width: `${CV_WIDTH}px`,
                        height: `${CV_HEIGHT}px`,
                        transform: 'translateX(-50%) scale(0.36)',
                        transformOrigin: 'top center',
                      }}
                    >
                      <DilshadCvCard />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#030705]/75 border border-emerald-800/50 text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                ) : item.imageUrl ? (
                  letterArtMode && item.category !== 'Projects' && item.category !== 'Website Designs' ? (
                    <div className="relative overflow-hidden bg-[#F2ECE0]">
                      <TypographyPortrait
                        src={item.imageUrl}
                        alt={`${item.title} letter art`}
                        words={[
                          item.title.split(' ')[0] || 'Dilshad',
                          'Dilshad',
                          'Ansari',
                          item.category,
                          'DILLU',
                          'DHIU',
                          'Creator',
                          'El-Recorrido',
                          'Afnan',
                        ]}
                        objectPosition={
                          item.objectPosition === 'top'
                            ? 'top'
                            : item.objectPosition === 'bottom'
                              ? 'bottom'
                              : 'center'
                        }
                        aspectClass={
                          item.span === 'wide' && filteredItems.length >= 3
                            ? 'aspect-[16/10]'
                            : 'aspect-[3/4]'
                        }
                        onReady={(dataUrl) =>
                          setLetterUrls((prev) =>
                            prev[item.id] === dataUrl ? prev : { ...prev, [item.id]: dataUrl }
                          )
                        }
                      />
                      <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/25 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`relative overflow-hidden bg-[#030705] ${
                        item.span === 'wide' && filteredItems.length >= 3
                          ? 'aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={
                          item.rotateDeg
                            ? { transform: `rotate(${item.rotateDeg}deg) scale(1.36)` }
                            : undefined
                        }
                        className={`h-full w-full object-cover ${
                          item.objectPosition === 'top'
                            ? 'object-top'
                            : item.objectPosition === 'bottom'
                              ? 'object-bottom'
                              : 'object-center'
                        } transition-transform duration-500 ease-out ${
                          item.rotateDeg ? '' : 'group-hover:scale-[1.03]'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                      <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#030705]/75 border border-emerald-800/50 text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                  )
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#07130C] architectural-grid p-6 text-center">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-800/45 bg-[#030705]/60 text-slate-400 group-hover:text-[#34D399] transition-colors">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium text-[#34D399]">
                      Upload Placeholder
                    </p>
                    <p className="mt-1 text-xs text-slate-400 max-w-[220px]">
                      Click to inspect slot details
                    </p>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#94A3B8]">
                    {item.category}
                    {item.isEditorialArtwork && (
                      <>
                        <span aria-hidden="true" className="mx-1.5 text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-400">Editorial Artwork</span>
                      </>
                    )}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>

                {item.liveUrl && (
                  <div className="mt-4 border-t border-emerald-900/40 pt-3">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
            Explore My Journey
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            Every image represents an idea, an experience, a learning moment, or a step forward.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/projects"
              className="rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
            >
              Explore My Projects
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-emerald-800/55 px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxEntries}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <CvNoticeModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
