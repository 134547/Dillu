import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Instagram, Infinity as InfinityIcon } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { galleryItems } from '../data/gallery';
import { projects } from '../data/projects';

type PosterFilter = 'projects' | 'gallery' | 'awards' | 'contact';

const FILTER_TABS: { id: PosterFilter; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

const KINETIC_ROWS = [
  { words: ['DILSHAD', 'WEB', 'DILSHAD', 'AI', 'PORTFOLIO'], anim: 'animate-editorial-marquee-fast' },
  { words: ['DESIGN', 'CODE', 'CRAFT', 'FIQH', 'CREATE'], anim: 'animate-editorial-marquee-reverse' },
  { words: ['PORTALS', 'TYPE', 'APPS', 'TYPE', 'SYSTEMS'], anim: 'animate-editorial-marquee-fast' },
  { words: ['TRIP', 'DHIU', 'AFNAN', 'NIICS', 'UI / UX'], anim: 'animate-editorial-marquee-reverse' },
  { words: ['STUDIO', '3D', 'MOTION', '3D', 'VISION'], anim: 'animate-editorial-marquee-slow' },
];

const DIPTYCH_SLIDES = [
  {
    url: '/assets/aistudio/11766509_c44a3af3.jpg',
    title: 'Dilshad Ansari',
    subtitle: 'Darul Huda Islamic University',
  },
  {
    url: '/assets/aistudio/1000070371_bc907021.jpg',
    title: 'El-Recorrido · Boating',
    subtitle: 'Afnan Friends · Trip',
  },
  {
    url: '/assets/aistudio/1000070263_cdf97b7b.jpg',
    title: 'El-Recorrido · Hill Climb',
    subtitle: 'Afnan Friends · Trip',
  },
  {
    url: '/assets/aistudio/image_0f534ac9.png',
    title: 'Stage Recognition',
    subtitle: 'Arts Runners Up · DHIU',
  },
  {
    url: '/assets/aistudio/image_5ea398dc.png',
    title: 'Outdoor Portrait',
    subtitle: 'Darul Huda Campus',
  },
];

const FILTER_CONTENT: Record<
  PosterFilter,
  {
    banner: string;
    cardImage: string;
    cardAlt: string;
    cardTitle: string;
    cardSub: string;
    linkTo: string;
    linkLabel: string;
  }
> = {
  projects: {
    banner: '20+ Web Projects, Portals & Digital Systems',
    cardImage: '/src/assets/images/editorial_chrome_sculpture_1798562874675.jpg',
    cardAlt: 'Sculptural liquid chrome 3D artwork representing Dilshad Ansari digital craft',
    cardTitle: 'S.V.N Gurukulam, Gausiya & One AI',
    cardSub: `${projects.length} showcased builds · 15+ live links`,
    linkTo: '/projects',
    linkLabel: 'Open Projects',
  },
  gallery: {
    banner: 'El-Recorrido · Afnan Friends & Campus Stories',
    cardImage: '/assets/aistudio/Noesis_COLLAGE_DIGITAL_394b38fa.jpg',
    cardAlt: 'Khayal 2K26 arts and sports festival collage at Darul Huda',
    cardTitle: 'Khayal 2K26 & El-Recorrido Trip',
    cardSub: 'Campus photography, boating, hills & events',
    linkTo: '/gallery',
    linkLabel: 'Open Gallery',
  },
  awards: {
    banner: 'Stage Recognition, Leadership & Achievements',
    cardImage: '/assets/aistudio/image_0f534ac9.png',
    cardAlt: 'Dilshad Ansari receiving stage recognition plaque at Darul Huda',
    cardTitle: 'Arts Runners Up & Reader Awards',
    cardSub: 'Fiqh Manager · Anjuman-e-Huda',
    linkTo: '/achievements',
    linkLabel: 'View Awards',
  },
  contact: {
    banner: 'Available for Web Design & Institutional Portals',
    cardImage: '/assets/aistudio/IMG-20260827-WA0000_1fd3dad1.jpg',
    cardAlt: 'Darul Huda Islamic University main domed building framed by flowers',
    cardTitle: personalInfo.contact.email,
    cardSub: `${personalInfo.contact.phone} · ${personalInfo.location}`,
    linkTo: '/contact',
    linkLabel: 'Get in Touch',
  },
};

export function EditorialPosterSpread() {
  const [activeFilter, setActiveFilter] = useState<PosterFilter>('projects');
  const [diptychIndex, setDiptychIndex] = useState(0);
  const sculptureRef = useRef<HTMLDivElement>(null);

  // Subtle interactive 3D tilt for the chrome sculptural card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 20 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 20 });

  // Auto-advance the diptych portrait smoothly every 3 seconds (no dots, no counters)
  useEffect(() => {
    const id = window.setInterval(() => {
      setDiptychIndex((prev) => (prev + 1) % DIPTYCH_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const filmstripImages = useMemo(() => {
    return galleryItems
      .filter((item) => item.imageUrl && !item.isEditorialArtwork)
      .slice(0, 12)
      .map((item) => ({ id: item.id, url: item.imageUrl as string, alt: item.title }));
  }, []);

  const currentTabContent = FILTER_CONTENT[activeFilter];
  const currentDiptych = DIPTYCH_SLIDES[diptychIndex];

  const handleSculptureMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = sculptureRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleSculptureLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative bg-[#050505] px-4 py-12 sm:px-6 sm:py-16 lg:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1380px]">
        {/* Massive poster masthead row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.7rem] sm:text-6xl lg:text-[5rem] xl:text-[5.75rem] font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[#F5F5F5]"
            >
              <span className="block">DILSHAD</span>
              <span className="inline-flex items-center gap-3 sm:gap-5">
                <span>ANSARI</span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block h-[6px] w-12 origin-left bg-[#F5F5F5] sm:h-[9px] sm:w-20"
                />
              </span>
            </motion.h2>
          </div>

          {/* Right side interactive filter pills + Editorial Portfolio lockup */}
          <div className="flex flex-col gap-5 lg:items-end lg:pt-2">
            <div
              role="tablist"
              aria-label="Portfolio showcase filter"
              className="flex flex-wrap items-center gap-2 lg:justify-end"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`min-h-[34px] rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#F5F5F5] text-[#050505] shadow-[0_0_24px_rgba(255,255,255,0.2)]'
                        : 'border border-white/35 bg-transparent text-neutral-200 hover:border-[#7DFF8B] hover:text-[#7DFF8B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-left lg:text-right">
              <p className="font-display text-2xl sm:text-3xl font-normal uppercase tracking-[0.02em] leading-[1.02] text-[#F5F5F5]">
                Editorial
                <span className="block">Portfolio</span>
              </p>
              <div className="mt-2.5 inline-block rounded-full border border-white/35 px-4 py-1.5 text-[11px] text-neutral-300">
                {personalInfo.brandMessage}
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric 2-column magazine poster spread */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6 items-start">
          {/* LEFT COLUMN: Profile avatar + animated filmstrip + inverted headline + split diptych */}
          <div className="lg:col-span-6 space-y-6">
            {/* Avatar + identity summary */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-5 sm:gap-7"
            >
              <Link
                to="/about"
                className="group relative h-28 w-28 sm:h-36 sm:w-36 shrink-0 rounded-full p-1 ring-2 ring-white/85 transition-transform duration-300 hover:scale-[1.04]"
              >
                <img
                  src={personalInfo.profilePhotoUrl || '/assets/aistudio/11766509_c44a3af3.jpg'}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-cover object-top grayscale-[25%] transition-all duration-300 group-hover:grayscale-0"
                />
              </Link>

              <div className="min-w-0 pt-1 space-y-2.5">
                <p className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
                  {personalInfo.name}
                </p>
                <p className="text-[11px] sm:text-xs uppercase tracking-wider leading-relaxed text-neutral-300">
                  {personalInfo.institution}
                  <br />
                  {personalInfo.headline}
                </p>
                <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-neutral-400">
                  {personalInfo.projectsCountLabel} website designs, institutional portals, AI
                  concepts &amp; creative media built with purpose.
                </p>
              </div>
            </motion.div>

            {/* Enlarged animated filmstrip reel + crisp social icons */}
            <div className="space-y-3 pt-1">
              <div className="relative h-20 sm:h-24 w-full overflow-hidden rounded-xl border border-white/20 bg-[#0C0C0C] marquee-pause-hover">
                <div className="flex h-full w-max animate-editorial-marquee-fast items-center gap-1.5 px-1.5">
                  {[...filmstripImages, ...filmstripImages].map((img, i) => (
                    <img
                      key={`${img.id}-${i}`}
                      src={img.url}
                      alt={img.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-[calc(100%-8px)] w-24 sm:w-28 shrink-0 rounded-lg object-cover object-top transition-transform duration-300 hover:scale-[1.06]"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3">
                <a
                  href={personalInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F5] hover:border-[#7DFF8B] hover:text-[#7DFF8B] transition-colors"
                >
                  <Instagram className="h-4.5 w-4.5 stroke-[1.7]" />
                </a>
                <a
                  href={personalInfo.contact.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Personal portfolio website"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F5] hover:border-[#7DFF8B] hover:text-[#7DFF8B] transition-colors"
                >
                  <InfinityIcon className="h-5 w-5 stroke-[1.7]" />
                </a>
              </div>
            </div>

            {/* Inverted strip bar synced to active filter */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex max-w-full items-center bg-[#F5F5F5] px-4 py-1.5 text-sm sm:text-base font-bold text-[#050505]"
              >
                <span className="truncate">{currentTabContent.banner}</span>
              </motion.div>
            </AnimatePresence>

            {/* Split Poster Diptych: 3s auto-rotating portrait + animated liquid chrome wave strip */}
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
              <div className="relative col-span-8 sm:col-span-9 overflow-hidden bg-[#121212] aspect-[3/4]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={currentDiptych.url}
                    src={currentDiptych.url}
                    alt={currentDiptych.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                    {currentDiptych.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7DFF8B]">{currentDiptych.subtitle}</p>
                </div>
              </div>

              <div className="relative col-span-4 sm:col-span-3 overflow-hidden bg-[#0E0E0E]">
                <img
                  src="/src/assets/images/editorial_liquid_ribbon_1798562875622.jpg"
                  alt="Flowing liquid chrome wave artwork"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover animate-liquid-drift"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D chrome sculpture frame + staggered editorial statement + animated kinetic TYPE wall */}
          <div className="lg:col-span-6 space-y-6">
            {/* Floating sculptural feature frame with mouse-driven 3D tilt */}
            <div
              ref={sculptureRef}
              onPointerMove={handleSculptureMove}
              onPointerLeave={handleSculptureLeave}
              style={{ perspective: 900 }}
              className="w-full"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                className="group relative overflow-hidden bg-[#161616] aspect-[4/3] border border-white/10"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFilter}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <img
                      src={currentTabContent.cardImage}
                      alt={currentTabContent.cardAlt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        activeFilter === 'projects'
                          ? 'animate-sculpture-float object-center'
                          : 'object-top transition-transform duration-700 group-hover:scale-[1.04]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/82 via-black/40 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                      <div className="min-w-0">
                        <p className="truncate font-display text-base sm:text-lg font-bold text-white">
                          {currentTabContent.cardTitle}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-neutral-300">
                          {currentTabContent.cardSub}
                        </p>
                      </div>
                      <Link
                        to={currentTabContent.linkTo}
                        className="inline-flex shrink-0 items-center gap-1 bg-[#F5F5F5] px-3.5 py-2 text-xs font-semibold text-[#050505] hover:bg-[#7DFF8B] transition-colors whitespace-nowrap"
                      >
                        <span>{currentTabContent.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Staggered editorial statement block matching reference screenshot */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-y border-white/15 py-5 sm:py-6 space-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-neutral-200 leading-snug"
            >
              <p>I BUILD USEFUL PLATFORMS WITH</p>
              <p className="inline-flex items-center gap-1.5">
                <span>ISLAMIC VALUES</span>
                <span aria-hidden="true" className="text-[#7DFF8B]">◐</span>
                <span>&amp; MODERN WEB</span>
              </p>
              <p className="pl-[18%] sm:pl-[26%] text-neutral-300">
                PROJECTS, AI TOOLS &amp; PORTALS
              </p>
              <p className="pl-[18%] sm:pl-[26%] inline-flex items-center gap-1.5">
                <span>TO SERVE</span>
                <span aria-hidden="true" className="text-[#7DFF8B]">◐</span>
                <span>STUDENTS &amp; SCHOOLS</span>
              </p>
              <p className="pl-[32%] sm:pl-[44%] text-neutral-300">
                AND CREATIVE DIGITAL EXPERIENCES.
              </p>
            </motion.div>

            {/* Caption + Animated Kinetic Typography Poster Wall ("TYPE 3D TYPE" homage) */}
            <div className="space-y-3">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5] tracking-tight">
                  digital craft in motion
                </h3>
                <p className="text-xs text-neutral-400">
                  Web Design, AI Tools &amp; Editorial Systems · By {personalInfo.name}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="kinetic-edge-mask overflow-hidden bg-[#080808] border border-white/10 py-5 sm:py-7 space-y-2.5 sm:space-y-3.5 select-none marquee-pause-hover"
              >
                {KINETIC_ROWS.map((row, rowIdx) => (
                  <div key={rowIdx} className="overflow-hidden">
                    <div
                      className={`flex w-max items-center gap-6 sm:gap-10 ${row.anim}`}
                    >
                      {[...row.words, ...row.words, ...row.words].map((word, wIdx) => (
                        <span
                          key={`${rowIdx}-${wIdx}`}
                          className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-[0.06em] leading-none whitespace-nowrap ${
                            wIdx % 2 === 0 ? 'text-[#F5F5F5]' : 'text-white/25'
                          }`}
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
