import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  ChevronUp,
  CloudMoon,
  Crosshair,
  Download,
  Github,
  Home,
  Infinity as InfinityIcon,
  Instagram,
  Layers,
  LayoutGrid,
  Mail,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Share2,
  SunMedium,
  Type,
  Zap,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { galleryItems } from '../data/gallery';
import { projects } from '../data/projects';
import { SplitFourPhotoStage } from './SplitFourPhotoStage';

type ReelMode = 'photo' | 'video' | 'project' | 'portrait';
type TonePreset = 'silver' | 'emerald' | 'mono';

interface ReelSlide {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  objectClass?: string;
}

interface LiquidGlassStudioHeroProps {
  onDownloadCv: () => void;
}

const MODE_LABELS: { id: ReelMode; label: string }[] = [
  { id: 'photo', label: 'PHOTO' },
  { id: 'video', label: 'VIDEO' },
  { id: 'project', label: 'PROJECT' },
  { id: 'portrait', label: 'PORTRAIT' },
];

const REEL_DURATION_MS = 3500;

export function LiquidGlassStudioHero({ onDownloadCv }: LiquidGlassStudioHeroProps) {
  const [mode, setMode] = useState<ReelMode>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [progressPct, setProgressPct] = useState(0);
  const [tone, setTone] = useState<TonePreset>('silver');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const slidesByMode = useMemo<Record<ReelMode, ReelSlide[]>>(() => {
    const heroSlides: ReelSlide[] = personalInfo.heroPortraitSlides.map((s, idx) => ({
      id: `hero-${idx}`,
      url: s.url,
      title: s.title,
      subtitle: s.subtitle,
      objectClass: 'object-center',
    }));

    const tripAndCampus: ReelSlide[] = galleryItems
      .filter(
        (g) =>
          (g.category === 'Trip' ||
            g.category === 'Khayal 2K26' ||
            g.category === 'DHIU Campus') &&
          g.imageUrl
      )
      .slice(0, 12)
      .map((g) => ({
        id: g.id,
        url: g.imageUrl as string,
        title: g.title,
        subtitle: g.category,
        objectClass: g.objectPosition === 'top' ? 'object-top' : 'object-center',
      }));

    const projectSlides: ReelSlide[] = projects
      .filter((p) => p.image)
      .map((p) => ({
        id: p.id,
        url: p.image as string,
        title: p.title,
        subtitle: p.categoryLabel,
        objectClass: 'object-top',
      }));

    const portraitSlides: ReelSlide[] = heroSlides.slice(0, 8);

    return {
      video: [...heroSlides.slice(0, 3), ...heroSlides.slice(-4), ...tripAndCampus.slice(0, 4)],
      photo: [...tripAndCampus, ...heroSlides.slice(0, 4)],
      project: projectSlides,
      portrait: portraitSlides,
    };
  }, []);

  const slides = slidesByMode[mode];
  const safeIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const activeSlide = slides[safeIdx];
  const prevPreview = slides[(safeIdx - 1 + slides.length) % slides.length];
  const nextPreview = slides[(safeIdx + 1) % slides.length];

  // Reset index & scrub progress when switching modes
  useEffect(() => {
    setSlideDirection(1);
    setSlideIdx(0);
    setProgressPct(0);
  }, [mode]);

  // Smooth real-time video-style progress scrubber driving auto-advance
  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const stepMs = 70;
    const increment = (stepMs / REEL_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgressPct((prev) => {
        if (prev + increment >= 100) {
          setSlideDirection(1);
          setSlideIdx((curr) => (curr + 1) % slides.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length]);

  const cycleTone = () => {
    setTone((curr) => (curr === 'silver' ? 'emerald' : curr === 'emerald' ? 'mono' : 'silver'));
  };

  const stepSlide = (delta: number) => {
    setSlideDirection(delta >= 0 ? 1 : -1);
    setSlideIdx((curr) => (curr + delta + slides.length) % slides.length);
    setProgressPct(0);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: personalInfo.name,
          text: personalInfo.headline,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedNotice(true);
        window.setTimeout(() => setCopiedNotice(false), 1800);
      }
    } catch {
      // Ignore user cancel
    }
  };

  const filterToneClass =
    tone === 'mono'
      ? 'grayscale contrast-115'
      : tone === 'emerald'
        ? 'saturate-[1.1] contrast-[1.04]'
        : 'contrast-[1.03]';

  return (
    <section className="relative overflow-hidden bg-[#050505] px-3 pt-3 pb-8 sm:px-6 sm:pt-4 sm:pb-12">
      {/* Soft muted blurred ambiance only (never giant over-zoomed photo) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={`amb-${activeSlide?.url}`}
            src={activeSlide?.url}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: tone === 'emerald' ? 0.16 : 0.18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-3xl"
          />
        </AnimatePresence>
        <div
          className={`absolute inset-0 ${
            tone === 'emerald'
              ? 'bg-[radial-gradient(circle_at_50%_38%,rgba(16,185,129,0.18),#050505_72%)]'
              : 'bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.08),#050505_72%)]'
          }`}
        />
      </div>

      {/* Sculpted Liquid-Glass Studio Frame — strict 12-col grid prevents ANY horizontal clipping */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-[1380px] overflow-hidden rounded-[26px] sm:rounded-[34px] border border-white/18 liquid-glass-shell"
      >
        <div className="space-y-5 p-4 sm:p-6 lg:p-8">
          {/* TOP CANOPY: Notch + Look Switches + Avatar + Tall Condensed Headline */}
          <div className="rounded-[22px] sm:rounded-[28px] border border-white/14 bg-black/55 backdrop-blur-xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause showreel animation' : 'Play showreel animation'}
                className="inline-flex h-8 shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-medium text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                <span className="hidden sm:inline uppercase tracking-wider">
                  {isPlaying ? 'Playing' : 'Paused'}
                </span>
              </button>

              <div className="rounded-full border border-white/25 bg-gradient-to-b from-white/18 to-black/70 px-5 sm:px-7 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#F5F5F5] whitespace-nowrap">
                PORTFOLIO
              </div>

              <div className="flex items-center gap-2 shrink-0" aria-label="Studio color look">
                {(
                  [
                    { id: 'silver', label: 'Silver look', bg: 'bg-neutral-200' },
                    { id: 'emerald', label: 'Emerald look', bg: 'bg-[#7DFF8B]' },
                    { id: 'mono', label: 'Monochrome look', bg: 'bg-neutral-500' },
                  ] as { id: TonePreset; label: string; bg: string }[]
                ).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setTone(preset.id)}
                    aria-label={preset.label}
                    className={`h-4 w-4 rounded-full transition-transform cursor-pointer ${preset.bg} ${
                      tone === preset.id
                        ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-black'
                        : 'opacity-55 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
              <div className="flex items-center gap-4 md:col-span-5 min-w-0">
                <Link
                  to="/about"
                  className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-full p-0.5 ring-2 ring-white/80 hover:scale-105 transition-transform"
                >
                  <img
                    src={personalInfo.profilePhotoUrl || '/assets/aistudio/11766509_c44a3af3.jpg'}
                    alt={personalInfo.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </Link>
                <div className="min-w-0 space-y-2">
                  <div className="flex items-center gap-3 text-white/90">
                    <a
                      href={personalInfo.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="hover:text-[#7DFF8B] transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href={personalInfo.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="hover:text-[#7DFF8B] transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={personalInfo.contact.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Portfolio site"
                      className="hover:text-[#7DFF8B] transition-colors"
                    >
                      <InfinityIcon className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="truncate text-xs font-medium text-neutral-200">{personalInfo.name}</p>
                  <button
                    type="button"
                    onClick={onDownloadCv}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3 w-3" />
                    <span>Download CV</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-7 md:text-right min-w-0">
                <h1 className="font-condensed-display text-5xl sm:text-6xl lg:text-[4.75rem] font-bold uppercase tracking-[-0.015em] leading-[0.88] text-chrome-metallic">
                  {personalInfo.name}
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-neutral-200">
                  {personalInfo.headline}
                </p>
              </div>
            </div>
          </div>

          {/* MIDDLE STUDIO WORKSPACE: Clean 12-col grid (Zero right-edge clipping!) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-4">
            {/* LEFT COLUMN (lg:col-span-3): Tool Rail + Vertical Progress Scrubber */}
            <div className="lg:col-span-3 flex flex-row lg:flex-row items-center justify-center lg:justify-start gap-3 min-w-0">
              <div className="flex flex-row lg:flex-col items-center gap-1.5 sm:gap-2 rounded-full p-1.5 sm:p-2 liquid-glass-dock text-white/85 overflow-x-auto no-scrollbar max-w-full">
                <Link
                  to="/about"
                  title="About"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors"
                >
                  <Type className="h-4 w-4" />
                </Link>
                <a
                  href={personalInfo.contact.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Portfolio Link"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors"
                >
                  <InfinityIcon className="h-4 w-4" />
                </a>
                <Link
                  to="/projects"
                  title="Projects"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={cycleTone}
                  title="Switch Studio Look"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors cursor-pointer"
                >
                  <SunMedium className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  title="Next Frame"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors cursor-pointer"
                >
                  <Crosshair className="h-4 w-4" />
                </button>
                <Link
                  to="/gallery"
                  title="Gallery"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors"
                >
                  <Layers className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  title={isPlaying ? 'Pause Reel' : 'Play Reel'}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black hover:bg-[#7DFF8B] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  title="Previous Frame"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 hover:text-[#7DFF8B] transition-colors cursor-pointer"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
              </div>

              {/* Vertical live progress bar (desktop) */}
              <div className="hidden lg:flex flex-col items-center gap-2 rounded-full px-2 py-3 liquid-glass-dock shrink-0">
                <span className="text-[10px] font-semibold tabular-nums text-white/90">
                  {Math.round(progressPct)}%
                </span>
                <div className="relative h-44 w-2.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className={`absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-75 ${
                      tone === 'emerald' ? 'bg-[#7DFF8B]' : 'bg-white'
                    }`}
                    style={{ height: `${Math.max(8, progressPct)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* CENTER COLUMN (lg:col-span-6): 10-piece 3D exploded deck in live Typography Letter Art */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center min-w-0">
              <SplitFourPhotoStage
                items={slides.map((s) => ({
                  url: s.url,
                  title: s.title,
                  subtitle: s.subtitle,
                  objectPosition: s.objectClass === 'object-top' ? 'top' : 'center',
                }))}
                activeIndex={safeIdx}
                direction={slideDirection}
                letterArt={mode !== 'project'}
                maxWidthClass="max-w-[590px]"
                filterClass={filterToneClass}
                isPlaying={isPlaying}
              />
            </div>

            {/* RIGHT COLUMN (lg:col-span-3): Quick Docks + Mode Toggle + Prev/Next compact stack */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-3 min-w-0">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={cycleTone}
                  aria-label="Toggle studio visual look"
                  className="flex h-12 w-14 items-center justify-center rounded-2xl liquid-glass-dock text-white hover:border-[#7DFF8B] hover:text-[#7DFF8B] transition-colors cursor-pointer shrink-0"
                >
                  <CloudMoon className="h-5 w-5 stroke-[1.6]" />
                </button>

                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap"
                >
                  <span>My Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 2×2 Quick Actions + Compact Side Icons */}
              <div className="flex items-center gap-2.5">
                <div className="grid grid-cols-2 gap-2 rounded-2xl p-2 liquid-glass-dock">
                  <a
                    href={personalInfo.contact.phoneHref}
                    aria-label="Call Dilshad"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  {personalInfo.contact.whatsapp.url && (
                    <a
                      href={personalInfo.contact.whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp Dilshad"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#7DFF8B] hover:text-black transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    aria-label="Email Dilshad"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white hover:text-black transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share portfolio link"
                    title={copiedNotice ? 'Link copied' : 'Share portfolio'}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black hover:bg-[#7DFF8B] transition-colors cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-full p-1.5 liquid-glass-dock text-white/90 shrink-0">
                  <Link
                    to="/"
                    title="Home"
                    className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/15 transition-colors"
                  >
                    <Home className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    title={isPlaying ? 'Pause Reel' : 'Play Reel'}
                    className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </button>
                  <Link
                    to="/projects"
                    title="Projects"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black hover:bg-[#7DFF8B] transition-colors"
                  >
                    <Zap className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Clean Prev / Next Frame Cards (properly sized, crisp full body visible) */}
              <div className="w-full max-w-[260px] space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                    Up Next
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7DFF8B]">
                    {mode}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 rounded-2xl p-2 liquid-glass-dock">
                  {[prevPreview, nextPreview].map((item, i) => (
                    <button
                      key={`${item?.id}-${i}`}
                      type="button"
                      onClick={() => stepSlide(i === 0 ? -1 : 1)}
                      aria-label={i === 0 ? 'Previous frame' : 'Next frame'}
                      className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/20 cursor-pointer text-left"
                    >
                      <img
                        src={item?.url}
                        alt={item?.title || ''}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/85 to-transparent"
                      />
                      <span className="absolute inset-x-1.5 bottom-1 truncate text-[10px] font-semibold text-white">
                        {i === 0 ? 'Prev' : 'Next'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW: Glass ABOUT ME Card + Mode Tabs + Full-Width Capsule CTA */}
          <div className="space-y-4">
            <div className="rounded-[22px] p-4 sm:p-5 liquid-glass-card">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5 max-w-2xl">
                  <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
                    About Me
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                    {personalInfo.aboutParagraphs[0]}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-4">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#7DFF8B] hover:text-white transition-colors"
                    >
                      <span>Read full story</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                    {copiedNotice && (
                      <span className="text-[11px] font-medium text-[#7DFF8B]">
                        Link copied!
                      </span>
                    )}
                  </div>
                </div>

                {/* Interactive Mode Switcher Strip (PHOTO / VIDEO / PROJECT / PORTRAIT) */}
                <div
                  role="tablist"
                  aria-label="Reel mode selector"
                  className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/55 p-1.5 shrink-0"
                >
                  {MODE_LABELS.map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(tab.id)}
                        className={`rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white text-black'
                            : 'text-neutral-300 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="group flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-black/85 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:border-[#7DFF8B] hover:text-[#7DFF8B]"
            >
              <span>Let’s Create Something Great</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
