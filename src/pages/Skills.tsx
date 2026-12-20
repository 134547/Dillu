import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Globe,
  Palette,
  ChevronDown,
} from 'lucide-react';
import {
  aiTools,
  futureSkills,
  learningApproach,
  personalSkills,
  skillCategories,
  spreadsheetTools,
} from '../data/skills';
import { projects } from '../data/projects';
import { EDITORIAL_ASSETS } from '../data/assets';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';

const CATEGORY_ICONS = [Globe, Code2, Database, FileSpreadsheet, Palette, Cpu];

export function Skills() {
  const [expandedId, setExpandedId] = useState<string>('web-development');

  const liveProjects = projects.filter((p) => p.liveUrl);

  return (
    <div>
      <PageMeta
        title="Skills & Expertise"
        description="Explore Dilshad Ansari's technical interests, web development skills, spreadsheet work, creative design, AI tools, and leadership abilities."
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
          <p className="text-sm font-medium text-[#34D399]">What I Can Do</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            My Skills & Expertise
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg text-slate-300">
            Combining Technology, Creativity, and Continuous Learning.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            I enjoy exploring technology, building websites, creating digital designs, working with
            data, and using AI-powered tools. My skills continue to grow through learning,
            experimentation, and practical projects.
          </p>
        </div>
      </section>

      {/* Six Category Overview Cards */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Overview"
          title="Six Core Areas"
          description="Select any category below to jump straight to its details. No arbitrary percentage bars or unverified expert labels are used."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[idx] ?? Code2;
            const isSelected = expandedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setExpandedId(cat.id);
                  const el = document.getElementById(`skill-cat-${cat.id}`);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`flex flex-col items-start rounded-2xl border p-6 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#10B981]/70 bg-[#07130C]'
                    : 'border-emerald-900/45 bg-[#07130C]/50 hover:border-emerald-500/50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="h-5 w-5 text-[#34D399]" />
                  <span className="tabular-nums text-xs text-slate-400">
                    {cat.items.length} listed
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                  {cat.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {cat.shortDescription}
                </p>
                <span className="mt-5 text-xs font-medium text-[#34D399]">
                  Explore Category
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Expandable Detailed Categories */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/30">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 space-y-5">
          {skillCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[idx] ?? Code2;
            const isOpen = expandedId === cat.id;
            return (
              <div
                key={cat.id}
                id={`skill-cat-${cat.id}`}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#030705]/75"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : cat.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 sm:p-6 lg:p-7 text-left hover:bg-[#07130C]/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <div className="mt-0.5 inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-800/45 bg-[#07130C] text-[#34D399]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                          {cat.title}
                        </h3>
                        {cat.highlight && (
                          <span className="text-xs font-medium text-[#34D399]">
                            · {cat.highlight}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#34D399]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-emerald-900/45 px-6 pb-7 pt-6 sm:px-7">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {cat.items.map((item) => (
                        <div
                          key={item.name}
                          className="border-t border-emerald-900/45 pt-4"
                        >
                          <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                            {item.name}
                          </h4>
                          {item.note && (
                            <p className="mt-0.5 text-xs text-[#34D399]">{item.note}</p>
                          )}
                          <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Dedicated Spreadsheet tools inside Productivity */}
                    {cat.id === 'productivity' && (
                      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-emerald-900/45 pt-7 md:grid-cols-2">
                        {spreadsheetTools.map((tool) => (
                          <div
                            key={tool.name}
                            className="rounded-xl bg-[#07130C] p-6"
                          >
                            <h4 className="font-display text-lg font-semibold text-[#F8FAFC]">
                              {tool.name}
                            </h4>
                            <ul className="mt-3 space-y-1.5 text-sm text-[#94A3B8]">
                              {tool.points.map((pt) => (
                                <li key={pt}>— {pt}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Dedicated AI Tools inside AI */}
                    {cat.id === 'ai' && (
                      <div className="mt-8 border-t border-emerald-900/45 pt-7">
                        <h4 className="text-sm font-semibold text-[#F8FAFC]">
                          AI Tools I Use and Explore
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          {aiTools.map((tool) => (
                            <div
                              key={tool.name}
                              className="rounded-xl bg-[#07130C] p-5"
                            >
                              <p className="font-display text-base font-semibold text-[#F8FAFC]">
                                {tool.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#34D399]">
                                {tool.role}
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                                {tool.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Beyond Technology — Leadership & Personal Skills */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Beyond Technology"
          title="Leadership & Personal Skills"
          description="Alongside technical learning, I value teamwork, responsibility, leadership, and the ability to turn ideas into meaningful work."
        />
        <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4">
          {personalSkills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-emerald-900/45 bg-[#07130C]/55 px-3.5 py-3.5 sm:px-5 sm:py-4 text-xs sm:text-sm font-medium text-[#F8FAFC]"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Skills in Practice */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              kicker="Applied Learning"
              title="Putting Skills Into Action"
              description="Real web projects where I have practiced design, development, and AI exploration."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-emerald-900/45 border-t border-emerald-900/45">
            {liveProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors shrink-0"
                  >
                    <span>Visit Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Approach & Future Skills */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader kicker="Process" title="Always Learning, Always Improving" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {learningApproach.map((item) => (
            <div
              key={item.step}
              className="border-t border-emerald-900/45 pt-5"
            >
              <p className="tabular-nums text-xs font-medium text-[#34D399]">
                {item.step}.
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-emerald-900/40 pt-14">
          <SectionHeader
            kicker="Next Steps"
            title="Currently Exploring & Future Learning"
            description="Skills I plan to deepen over time — listed here as active learning goals, not completed credentials."
          />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {futureSkills.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-emerald-900/45 bg-[#07130C]/45 px-4 py-3.5 text-sm text-[#F8FAFC]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
            Have a Project in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            Let’s discuss ideas, explore possibilities, and create something useful through
            technology and creativity.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
            >
              Contact Me
            </Link>
            <Link
              to="/projects"
              className="rounded-lg border border-emerald-800/55 px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              Explore My Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
