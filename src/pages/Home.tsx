import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { EDITORIAL_ASSETS } from '../data/assets';
import { projects, type ProjectItem } from '../data/projects';
import { awards } from '../data/achievements';
import { leadershipRoles } from '../data/experience';
import { galleryItems } from '../data/gallery';
import { LiquidGlassStudioHero } from '../components/LiquidGlassStudioHero';
import { EditorialDragShowcase } from '../components/EditorialDragShowcase';
import { EditorialPosterSpread } from '../components/EditorialPosterSpread';
import { SplitFourPhotoStage } from '../components/SplitFourPhotoStage';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeader } from '../components/SectionHeader';
import { SpotlightCard } from '../components/SpotlightCard';
import { CvNoticeModal } from '../components/CvNoticeModal';
import { PageMeta } from '../components/PageMeta';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MetricTile } from '../components/MetricTile';

type HomeProjectTab = 'featured' | 'education' | 'webapps';

const HOME_TABS: { id: HomeProjectTab; label: string }[] = [
  { id: 'featured', label: 'All Featured' },
  { id: 'education', label: 'Educational' },
  { id: 'webapps', label: 'Web & AI' },
];

const SPLIT_SHOWCASE_ITEMS: {
  url: string;
  title: string;
  subtitle: string;
  objectPosition: 'top' | 'center';
}[] = [
  {
    url: '/assets/aistudio/11766509_c44a3af3.jpg',
    title: 'Dilshad Ansari — Portrait',
    subtitle: '01→04 · Complete White-Turban Portrait',
    objectPosition: 'top',
  },
  {
    url: '/assets/aistudio/1000070371_bc907021.jpg',
    title: 'El-Recorrido · Boating',
    subtitle: '01→04 · Afnan Friends Kayaking',
    objectPosition: 'center',
  },
  {
    url: '/assets/aistudio/1000070263_cdf97b7b.jpg',
    title: 'El-Recorrido · Hill Climb',
    subtitle: '01→04 · Rocky Cliff Crew',
    objectPosition: 'center',
  },
  {
    url: '/assets/aistudio/1773730995202_ae2b707d.jpg',
    title: 'Coastal Portrait',
    subtitle: '01→04 · Class Excursion',
    objectPosition: 'top',
  },
  {
    url: '/assets/aistudio/image_0f534ac9.png',
    title: 'Stage Recognition',
    subtitle: '01→04 · Arts Runners Up · DHIU',
    objectPosition: 'top',
  },
  {
    url: '/assets/aistudio/image_5ea398dc.png',
    title: 'Outdoor Campus Portrait',
    subtitle: '01→04 · Darul Huda Campus',
    objectPosition: 'top',
  },
];

export function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<HomeProjectTab>('featured');
  const [metricsReplayKey, setMetricsReplayKey] = useState(0);
  const [splitIndex, setSplitIndex] = useState(0);
  const [splitDirection, setSplitDirection] = useState<1 | -1>(1);
  const [splitAutoPlay, setSplitAutoPlay] = useState(true);

  useEffect(() => {
    if (!splitAutoPlay) return;
    const timer = window.setInterval(() => {
      setSplitDirection(1);
      setSplitIndex((prev) => (prev + 1) % SPLIT_SHOWCASE_ITEMS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [splitAutoPlay]);

  const stepSplitSlide = (delta: 1 | -1) => {
    setSplitDirection(delta);
    setSplitIndex((prev) => (prev + delta + SPLIT_SHOWCASE_ITEMS.length) % SPLIT_SHOWCASE_ITEMS.length);
  };

  const selectSplitSlide = (idx: number) => {
    if (idx === splitIndex) return;
    setSplitDirection(idx > splitIndex ? 1 : -1);
    setSplitIndex(idx);
  };

  const activeSplitItem = SPLIT_SHOWCASE_ITEMS[splitIndex];

  const liveProjects = useMemo(() => projects.filter((p) => p.liveUrl), []);

  const visibleProjects = useMemo(() => {
    if (activeTab === 'education') {
      return projects
        .filter((p) => p.categories.includes('Educational Platforms'))
        .slice(0, 3);
    }
    if (activeTab === 'webapps') {
      return projects
        .filter(
          (p) =>
            p.categories.includes('Web Applications') ||
            p.categories.includes('AI Projects')
        )
        .slice(0, 3);
    }
    return projects.slice(0, 3);
  }, [activeTab]);

  const handleCvClick = () => {
    setCvNoticeOpen(true);
  };

  return (
    <div className="bg-[#050505]">
      <PageMeta title="Home" description={personalInfo.shortIntro} />

      {/* 1. Liquid-Glass Creative Studio Hero with Centered 4-Page Continuous Split Photo */}
      <LiquidGlassStudioHero onDownloadCv={handleCvClick} />

      {/* 2. Interactive Drag Showcase (all photos shown crisp, properly sized & full color) */}
      <EditorialDragShowcase onDownloadCv={handleCvClick} />

      {/* 2b. 4-Page Split Body / Continuous Photo Showcase (All Featured Photos!) */}
      <section className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#7DFF8B]">
                4-Part Split Gallery
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
                Every Photo in 4 Connected Pages
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                Har photo ko 4 chaude, side-by-side tedhe-medhe glass panels (01 → 02 → 03 → 04)
                mein baanta gaya hai taaki sab milkar ek stylish, complete wide view dikhe.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7DFF8B] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 rounded-3xl border border-white/14 bg-[#0B0B0D] p-4 sm:p-8 overflow-hidden">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <span className="tabular-nums font-semibold text-[#7DFF8B]">
                  {String(splitIndex + 1).padStart(2, '0')}
                </span>
                <span>/</span>
                <span className="tabular-nums">
                  {String(SPLIT_SHOWCASE_ITEMS.length).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline text-neutral-500">
                  · Charo panels ek saath side mein slide hote hain
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSplitAutoPlay((p) => !p)}
                  aria-label={splitAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  {splitAutoPlay ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 ml-0.5" />
                  )}
                  <span>{splitAutoPlay ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepSplitSlide(-1)}
                  aria-label="Previous 4-panel photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white hover:bg-[#7DFF8B] hover:border-[#7DFF8B] hover:text-black transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSplitSlide(1)}
                  aria-label="Next 4-panel photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white hover:bg-[#7DFF8B] hover:border-[#7DFF8B] hover:text-black transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active 4-panel wide tilted group — ALL 4 panels slide sideways together */}
            <SplitFourPhotoStage
              url={activeSplitItem.url}
              title={activeSplitItem.title}
              subtitle={activeSplitItem.subtitle}
              objectPosition={activeSplitItem.objectPosition}
              direction={splitDirection}
              maxWidthClass="max-w-[780px]"
              isPlaying={splitAutoPlay}
            />

            {/* Clickable thumbnail strip of all 6 photos */}
            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
              {SPLIT_SHOWCASE_ITEMS.map((item, idx) => {
                const isActive = idx === splitIndex;
                return (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => selectSplitSlide(idx)}
                    aria-label={`Show ${item.title}`}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#7DFF8B] ring-2 ring-[#7DFF8B]/40 scale-[1.02]'
                        : 'border-white/15 opacity-60 hover:opacity-100 hover:border-white/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                      <img
                        src={item.url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          item.objectPosition === 'top' ? 'object-top' : 'object-center'
                        } transition-transform duration-300 group-hover:scale-105`}
                      />
                    </div>
                    <span className="absolute left-1.5 top-1 text-[9px] font-bold tabular-nums text-[#7DFF8B] drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Animated Editorial Poster Magazine Spread */}
      <EditorialPosterSpread />

      {/* 2b. CodeSpot-style smooth count-up metrics bar with Refresh button */}
      <section className="border-y border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              Portfolio Numbers
            </p>
            <button
              type="button"
              onClick={() => setMetricsReplayKey((k) => k + 1)}
              className="inline-flex min-h-[34px] items-center gap-1.5 border border-white/20 bg-[#0C0C0C] px-3 py-1.5 text-xs font-medium text-[#7DFF8B] transition-colors hover:border-[#7DFF8B] hover:text-white cursor-pointer"
              aria-label="Replay number count animation"
            >
              <RotateCcw
                key={metricsReplayKey}
                className={`h-3.5 w-3.5 transition-transform duration-500 ${
                  metricsReplayKey > 0 ? 'rotate-[360deg]' : ''
                }`}
              />
              <span>Refresh Numbers</span>
            </button>
          </div>
          <div className="overflow-hidden border border-white/15 bg-white/10">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
              <MetricTile
                value={parseInt(personalInfo.projectsCountLabel, 10) || 20}
                suffix="+"
                duration={1550}
                label="Digital Projects"
                sublabel="Websites & portals built"
                sizeClass="text-3xl sm:text-4xl lg:text-[3.25rem]"
                externalReplayKey={metricsReplayKey}
              />
              <MetricTile
                value={projects.length}
                padZero={2}
                suffix="+"
                duration={1350}
                label="Showcased Builds"
                sublabel="Featured in portfolio"
                sizeClass="text-3xl sm:text-4xl lg:text-[3.25rem]"
                externalReplayKey={metricsReplayKey}
              />
              <MetricTile
                value={15}
                suffix="+"
                duration={1450}
                label="Live Web Links"
                sublabel="Deployed & accessible"
                sizeClass="text-3xl sm:text-4xl lg:text-[3.25rem]"
                externalReplayKey={metricsReplayKey}
              />
              <MetricTile
                value={awards.length}
                padZero={2}
                suffix="+"
                duration={1100}
                label="Recognitions"
                sublabel="Reader & leadership awards"
                sizeClass="text-3xl sm:text-4xl lg:text-[3.25rem]"
                externalReplayKey={metricsReplayKey}
              />
            </div>
          </div>
        </div>
      </section>


      {/* 3. Signature Asymmetric Bento Grid — Inside My World */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeader
            kicker="Overview"
            title="Inside My Portfolio"
            description="A quick snapshot across my live web projects, Islamic studies, leadership roles, and creative skills."
          />
        </motion.div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Wide Live Projects Index */}
          <SpotlightCard className="lg:col-span-7 p-5 sm:p-7 lg:p-8">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="tabular-nums text-xs font-semibold text-[#34D399]">01</span>
                    <Code2 className="h-5 w-5 text-[#34D399]" />
                  </div>
                  <span className="tabular-nums text-xs font-medium text-[#6EE7B7]">
                    <AnimatedCounter
                      to={15}
                      suffix="+"
                      mode="countup"
                      duration={1200}
                      replayKey={metricsReplayKey}
                    />{' '}
                    live links
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                  Live Digital Platforms
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] max-w-lg">
                  Explore websites and applications I have worked on — from school and madrasa
                  management portals to video, chat, and AI web apps.
                </p>

                <div className="mt-6 divide-y divide-emerald-900/45 border-y border-emerald-900/45">
                  {liveProjects.map((proj) => (
                    <a
                      key={proj.id}
                      href={proj.liveUrl as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/row flex min-w-0 items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-[#34D399]"
                    >
                      <span className="min-w-0 font-medium text-[#F8FAFC] truncate transition-transform duration-150 group-hover/row:translate-x-1">
                        {proj.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#34D399] shrink-0">
                        <span>Visit</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
                >
                  <span>Browse All Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Islamic Knowledge Visual Bento Card */}
          <SpotlightCard className="lg:col-span-5 relative min-h-[340px]">
            <img
              src={EDITORIAL_ASSETS.islamicKnowledge}
              alt="Carved Islamic geometric motif"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-55 emerald-backdrop transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030705] via-[#030705]/75 to-[#030705]/30" />
            <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="tabular-nums text-xs font-semibold text-[#34D399]">02</span>
                <BookOpen className="h-5 w-5 text-[#34D399]" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                Islamic Scholarship & Fiqh
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Senior Secondary student at Darul Huda Islamic University pursuing deeper knowledge
                of Fiqh, with the long-term ambition of becoming an Islamic scholar and Faqih.
              </p>
              <Link
                to="/education"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>Education Journey</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>

          {/* Bottom Trio: Leadership, AI & Tech, Awards */}
          <SpotlightCard className="lg:col-span-4 p-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="tabular-nums text-xs font-semibold text-[#34D399]">03</span>
                  <Scale className="h-5 w-5 text-[#34D399]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                  Leadership at DHIU
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                  {leadershipRoles.map((r) => (
                    <li key={r.id}>
                      <span className="text-[#F8FAFC] font-medium">{r.role}</span>
                      <span className="block text-xs text-slate-400">{r.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/experience"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>View Experience</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard className="lg:col-span-4 p-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="tabular-nums text-xs font-semibold text-[#34D399]">04</span>
                  <Cpu className="h-5 w-5 text-[#34D399]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                  Skills & AI Tools
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  HTML, JavaScript, Python, UI/UX, Microsoft Excel, Google Sheets, poster design,
                  video editing, and prompt engineering with ChatGPT, Gemini, Grok, and Google AI
                  Studio.
                </p>
              </div>
              <Link
                to="/skills"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>Explore Skills</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard className="lg:col-span-4 p-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="tabular-nums text-xs font-semibold text-[#34D399]">05</span>
                  <Award className="h-5 w-5 text-[#34D399]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                  Awards & Recognition
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                  {awards.map((award) => (
                    <li key={award.id}>
                      <span className="text-[#F8FAFC] font-medium">{award.title}</span>
                      <span className="block text-xs text-slate-400">{award.category}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/achievements"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>View Achievements</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 4. Interactive Selected Projects with Smooth Tabs */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              kicker="Selected Work"
              title="Featured Projects"
              description="Switch categories to preview educational platforms, management systems, and creative web apps."
            />

            <div className="grid grid-cols-3 sm:flex items-center gap-1 rounded-xl border border-emerald-900/55 bg-[#030705]/80 p-1">
              {HOME_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[38px] rounded-lg px-2 sm:px-4 py-2 text-xs transition-colors whitespace-nowrap cursor-pointer text-center ${
                      isActive ? 'text-[#021208] font-semibold' : 'font-medium text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-project-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-800/60 surface-glass px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              <span>View All {projects.length} Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Short About Me Editorial Split */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-emerald-900/45 aspect-[4/3] bg-[#07130C]">
              <img
                src={EDITORIAL_ASSETS.editorialLibrary}
                alt="Classic scholarly books representing reading, Urdu literature, and Islamic studies"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <SectionHeader
              kicker="About Me"
              title="Balancing Islamic Scholarship and Digital Craft"
            />
            <p className="text-base leading-relaxed text-[#94A3B8]">
              {personalInfo.aboutParagraphs[0]}
            </p>
            <p className="text-base leading-relaxed text-[#94A3B8]">
              {personalInfo.aboutParagraphs[4]}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>Read My Full Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <span>Explore Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5b. "El-Recorrido" — Afnan Friends Trip Showcase */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/30">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              kicker="Trip · Afnan Friends"
              title="“El-Recorrido” Memories"
              description="Boating, rocky hills, and road trip moments from our “El-Recorrido” journey with Afnan Friends — swipe or tap Gallery to see every photo."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex gap-3.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0">
            {galleryItems
              .filter((item) => item.category === 'Trip' && item.imageUrl)
              .map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group relative w-[72vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border border-emerald-900/50 bg-[#030705] sm:w-auto sm:max-w-none transition-colors hover:border-[#10B981]/65"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#030705]">
                    <img
                      src={item.imageUrl as string}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        item.objectPosition === 'top' ? 'object-top' : 'object-center'
                      } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030705]/95 via-[#030705]/65 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <p className="truncate font-display text-sm font-semibold text-[#F8FAFC]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#6EE7B7]">
                      El-Recorrido · Afnan Friends
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 6. Atmospheric Vision & Final CTA Band */}
      <section className="relative overflow-hidden border-t border-emerald-900/50">
        <img
          src={EDITORIAL_ASSETS.visionHorizon}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-44 emerald-backdrop"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px emerald-divider"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030705] via-[#030705]/74 to-[#030705]/86"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:px-8 sm:py-24 lg:py-28">
          <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399]">
            <GraduationCap className="h-4 w-4" />
            <span>My Vision</span>
          </div>
          <h2 className="mt-4 font-editorial-serif text-2xl font-medium italic leading-snug text-[#F8FAFC] sm:text-5xl">
            “{personalInfo.tagline}”
          </h2>
          <p className="mx-auto mt-5 sm:mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            {personalInfo.vision.paragraphs[0]}
          </p>
          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/vision"
              className="btn-sheen inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-[#021208] shadow-[0_0_32px_rgba(16,185,129,0.34)] hover:bg-[#34D399] hover:shadow-[0_0_46px_rgba(52,211,153,0.5)] transition-all"
            >
              <span>Explore My Vision</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-xl border border-emerald-800/60 surface-glass px-6 py-3.5 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              Send Me a Message
            </Link>
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvNoticeModal open={cvNoticeOpen} onClose={() => setCvNoticeOpen(false)} />
    </div>
  );
}
