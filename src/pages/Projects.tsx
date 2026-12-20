import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, RotateCcw, Search } from 'lucide-react';
import {
  PROJECT_FILTERS,
  projects,
  type ProjectFilterOption,
  type ProjectItem,
} from '../data/projects';
import { personalInfo } from '../data/personalInfo';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MetricTile } from '../components/MetricTile';

const DEVELOPMENT_STEPS = [
  {
    step: '01',
    title: 'Understanding the Idea',
    description: 'Understanding the purpose and requirements of a project.',
  },
  {
    step: '02',
    title: 'Planning & Design',
    description: 'Organizing the structure and creating the user interface.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'Turning the planned design into a working digital experience.',
  },
  {
    step: '04',
    title: 'Improvement',
    description: 'Reviewing the project and making improvements.',
  },
];

const PROJECT_TYPES = [
  {
    title: 'Educational Platforms',
    description: 'Digital platforms designed around educational and institutional needs.',
  },
  {
    title: 'Management Systems',
    description: 'Web-based systems focused on organizing information and administrative activities.',
  },
  {
    title: 'Web Applications',
    description: 'Creative web applications exploring useful and interactive digital experiences.',
  },
  {
    title: 'AI Projects',
    description: 'Projects exploring the possibilities of artificial intelligence and modern web technology.',
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterOption>('All Projects');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === 'All Projects' ||
        project.categories.includes(activeFilter);
      const matchesQuery =
        !normalized ||
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.categoryLabel.toLowerCase().includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  const hasActiveCriteria = activeFilter !== 'All Projects' || query.trim() !== '';

  const resetFilters = () => {
    setActiveFilter('All Projects');
    setQuery('');
  };

  return (
    <div>
      <PageMeta
        title="Projects & Digital Work"
        description="Explore Dilshad Ansari's website design and digital projects including S.V.N Gurukulam, Madarsa Gausiya, Vid-Tube, Bol-Lo, One AI, ILM, Afnan Friends ERP, and Reyaz Shopping Center."
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-emerald-900/40">
        <img
          src={EDITORIAL_ASSETS.digitalCraft}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 emerald-backdrop"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030705]/80 via-[#030705]/85 to-[#030705]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">My Digital Work</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Projects & Creations
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg text-slate-300">
            Turning Ideas Into Digital Experiences.
          </p>
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            I enjoy transforming ideas into practical digital solutions through website design, web
            development, and creative technology. Here are some of the projects I have worked on.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-emerald-900/45 pt-7 sm:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-bold tabular-nums sm:text-4xl">
                <AnimatedCounter
                  to={parseInt(personalInfo.projectsCountLabel, 10) || 20}
                  suffix="+"
                  duration={1500}
                  mode="countup"
                  glyphClassName="text-electric-gradient"
                />
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                {personalInfo.projectsCountDescription}
              </p>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-[#F8FAFC]">
                Educational Platforms
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">Schools, ERP & Portals</p>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-[#F8FAFC]">
                Management Systems
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">Institutional Workflows</p>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-[#F8FAFC]">
                Creative Web Apps
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">Interactive & AI Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Project Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="space-y-4 sm:space-y-5">
          {/* Interactive filter bar — smooth single-line scroll on mobile */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar pb-1 gap-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#021208] font-semibold'
                      : 'border border-emerald-900/45 bg-[#07130C]/70 font-medium text-[#94A3B8] hover:border-emerald-500/50 hover:text-[#F8FAFC]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Search & count */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-emerald-900/45 pb-5">
            <div className="relative w-full sm:max-w-sm">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects by name or description..."
                aria-label="Search projects"
                className="w-full rounded-lg border border-emerald-900/45 bg-[#07130C]/70 py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
              <span className="tabular-nums">
                Showing{' '}
                <AnimatedCounter
                  to={filteredProjects.length}
                  mode="turbo"
                  duration={260}
                  replayKey={filteredProjects.length}
                  glyphClassName="font-semibold text-[#6EE7B7]"
                />{' '}
                of {projects.length} featured projects
              </span>
              {hasActiveCriteria && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[#34D399] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={
                  activeFilter === 'All Projects' && !query && index === 0
                    ? 'md:col-span-2'
                    : ''
                }
              >
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  variant={
                    activeFilter === 'All Projects' && !query && index === 0
                      ? 'featured'
                      : 'default'
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-emerald-900/45 bg-[#07130C]/50 p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#F8FAFC]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Try adjusting your search query or resetting the category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#021208] hover:bg-[#34D399] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show All Projects</span>
            </button>
          </div>
        )}
      </section>

      {/* More Projects Note */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#34D399]">Additional Work</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F8FAFC]">
                More Ideas. More Creations. More Learning.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#94A3B8] max-w-2xl">
                Alongside these featured projects, I continue exploring new ideas and working on
                additional website and digital projects. More projects and creative experiments
                will be added here as they are completed.
              </p>
            </div>
            <div className="lg:col-span-4 overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#030705]/80 text-center shadow-[0_0_48px_-18px_rgba(16,185,129,0.4)]">
              <MetricTile
                value={parseInt(personalInfo.projectsCountLabel, 10) || 20}
                suffix="+"
                duration={1500}
                label={personalInfo.projectsCountDescription}
                sublabel="Websites, Portals & Digital Apps"
                sizeClass="text-5xl sm:text-6xl"
                centered
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Categories & Development Approach */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader kicker="Categories" title="Types of Projects I Work On" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_TYPES.map((type) => (
            <div
              key={type.title}
              className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/55 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {type.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {type.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-emerald-900/40 pt-16">
          <SectionHeader kicker="Approach" title="How I Bring Ideas to Life" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEVELOPMENT_STEPS.map((item) => (
              <div key={item.step} className="border-t border-emerald-900/45 pt-5">
                <p className="tabular-nums text-xs font-medium text-[#34D399]">
                  {item.step}.
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub & Collaboration CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8">
              <div>
                <Github className="h-6 w-6 text-[#34D399]" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                  Explore My Coding Journey
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Visit my GitHub profile to explore my development activities and repositories.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={personalInfo.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-800/55 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
                >
                  <span>Visit GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8">
              <div>
                <p className="text-sm font-medium text-[#34D399]">Collaboration</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC]">
                  Have an Idea for a Project?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  I enjoy exploring creative ideas, developing digital solutions, and learning
                  through practical projects. Feel free to contact me to discuss a meaningful
                  project or collaboration.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
                >
                  Contact Me
                </Link>
                <Link
                  to="/gallery"
                  className="rounded-lg border border-emerald-800/55 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
