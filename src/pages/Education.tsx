import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  Laptop,
  Maximize2,
} from 'lucide-react';
import {
  currentEducation,
  educationalGoals,
  educationTimeline,
  favouriteSubjects,
  learningInterests,
  onlineLearning,
  previousEducation,
} from '../data/education';
import { EDITORIAL_ASSETS } from '../data/assets';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';
import { LightboxModal, type LightboxEntry } from '../components/LightboxModal';

const DHIU_CAMPUS_MEDIA: LightboxEntry[] = [
  {
    id: 'edu-dhiu-flowers',
    title: 'Darul Huda Islamic University — Main Campus',
    subtitle: 'Campus Photography · Darul Huda',
    description:
      'Main white-domed building of Darul Huda Islamic University framed by golden cosmos flowers beneath dramatic skies.',
    imageUrl: '/assets/aistudio/IMG-20260827-WA0000_1fd3dad1.jpg',
  },
  {
    id: 'edu-dhiu-monsoon',
    title: 'MONSOON @ DHIU',
    subtitle: 'Campus Atmosphere · Darul Huda',
    description:
      'Five-frame monsoon collage capturing rain-soaked courtyards and stormy skies across campus.',
    imageUrl: '/assets/aistudio/IMG-20260708-WA0000_6a94e82f.jpg',
  },
  {
    id: 'edu-afnan-friends',
    title: 'Afnan Friends — Class Group Photo',
    subtitle: '23rd Batch · Darul Huda',
    description:
      'Classmates posing together holding the framed Afnan Friends Darul Huda Islamic University batch collage.',
    imageUrl: '/assets/aistudio/IMG-20260821-WA0052_fb751865.jpg',
  },
];

export function Education() {
  const [campusIndex, setCampusIndex] = useState<number | null>(null);
  return (
    <div>
      <PageMeta
        title="Education & Learning Journey"
        description="Academic journey of Dilshad Ansari — Darul Huda Islamic University, Darul Ulum Qadriyanwari Sayadna, and online programming study."
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-emerald-900/40">
        <img
          src={EDITORIAL_ASSETS.editorialLibrary}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030705]/80 via-[#030705]/85 to-[#030705]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">My Academic Background</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Education & Learning Journey
          </h1>
          <p className="mt-3 sm:mt-4 font-editorial-serif text-xl sm:text-2xl italic text-slate-200">
            “Knowledge is a Journey That Never Ends.”
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            My educational journey brings together Islamic studies, academic learning, and
            technology. I believe in continuously developing my knowledge and learning new skills.
          </p>
        </div>
      </section>

      {/* Current Education Highlight */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader kicker="Currently Studying" title="Current Institution" />

        <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#07130C]/70">
          {/* Featured real campus hero photograph */}
          <button
            type="button"
            onClick={() => setCampusIndex(0)}
            aria-label="Open Darul Huda Islamic University campus photo"
            className="group relative block w-full overflow-hidden border-b border-emerald-900/45 bg-[#030705] text-left cursor-pointer"
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src={DHIU_CAMPUS_MEDIA[0].imageUrl as string}
                alt="Darul Huda Islamic University main domed building framed by golden flowers"
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030705] via-[#030705]/30 to-transparent" />
              <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/40 bg-[#030705]/70 text-[#F8FAFC] opacity-80 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-6 sm:px-8 sm:pb-6 lg:px-10">
                <p className="text-xs font-medium text-[#6EE7B7]">Active Academic Institution</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {currentEducation.institution}
                </h2>
              </div>
            </div>
          </button>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-800/50 bg-[#030705]/70 text-[#34D399]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs text-[#34D399]">Current Level</p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                    {currentEducation.level}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  {DHIU_CAMPUS_MEDIA.slice(1).map((item, offset) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCampusIndex(offset + 1)}
                      aria-label={`View ${item.title}`}
                      className="group relative h-14 w-20 overflow-hidden rounded-lg border border-emerald-900/55 bg-[#030705] cursor-pointer hover:border-[#34D399]"
                    >
                      <img
                        src={item.imageUrl as string}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                  <Link
                    to="/gallery"
                    className="text-xs font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
                  >
                    More Campus Photos →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-8 border-t border-emerald-900/45 pt-8 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">Favourite Subjects</h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    {currentEducation.favouriteSubjects.join(' · ')}
                  </p>

                  <h3 className="mt-6 text-sm font-semibold text-[#F8FAFC]">
                    Academic Activities
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#94A3B8]">
                    {currentEducation.activities.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    Leadership Responsibilities
                  </h3>
                  <ul className="mt-2.5 space-y-2.5 text-sm text-[#94A3B8]">
                    {currentEducation.leadershipRoles.map((role) => (
                      <li key={role}>— {role}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Education & Online Learning */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Previous */}
            <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8">
              <div>
                <BookOpen className="h-6 w-6 text-[#34D399]" />
                <p className="mt-4 text-xs text-slate-400">My Previous Learning</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {previousEducation.institution}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#34D399]">
                  {previousEducation.focus}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {previousEducation.description}
                </p>
              </div>
            </article>

            {/* Online Learning */}
            <article className="flex flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8">
              <div>
                <Laptop className="h-6 w-6 text-[#34D399]" />
                <p className="mt-4 text-xs text-slate-400">Learning Beyond the Classroom</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {onlineLearning.platform}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#34D399]">
                  Topics Studied: {onlineLearning.topics.join(' · ')}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {onlineLearning.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-900/40">
                <a
                  href={onlineLearning.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
                >
                  <span>Visit SoloLearn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Favourite Subjects */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader kicker="Subjects I Enjoy" title="Core Academic Interests" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {favouriteSubjects.map((subject) => {
            const Icon = subject.id === 'fiqh' ? BookOpen : Code2;
            return (
              <div
                key={subject.id}
                className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-8"
              >
                <Icon className="h-6 w-6 text-[#34D399]" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {subject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {subject.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Areas I Want to Explore */}
        <div className="mt-16 border-t border-emerald-900/40 pt-14">
          <SectionHeader
            kicker="Curiosity"
            title="Areas I Want to Explore"
            description="Ongoing learning interests rather than completed qualifications."
          />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {learningInterests.map((interest) => (
              <div
                key={interest}
                className="rounded-xl border border-emerald-900/45 bg-[#07130C]/50 px-5 py-4 text-sm font-medium text-[#F8FAFC]"
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Recognition */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-8 items-center rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Award className="h-6 w-6 text-[#34D399]" />
              <p className="mt-4 text-xs text-slate-400">Academic Recognition</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                Best Reader of the Month
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                Recognized for reading activities and interest in learning.
              </p>
              <div className="mt-6">
                <Link
                  to="/achievements"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
                >
                  <span>View All Achievements</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-emerald-800/60 bg-[#07130C]/70 p-6 text-center">
                <Award className="h-8 w-8 text-slate-500" />
                <p className="mt-3 text-sm font-medium text-[#F8FAFC]">
                  Certificate Placeholder
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Replace with your actual award image when uploaded.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline & Future Goals */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader kicker="Timeline" title="Education Timeline" />
            <ol className="mt-10 relative space-y-8 border-l border-emerald-900/45 pl-7">
              {educationTimeline.map((entry) => (
                <li key={entry.id} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#10B981] ring-4 ring-[#030705]" />
                  <p className="text-xs text-[#34D399]">
                    {entry.stageLabel}
                    {entry.dateRange && (
                      <>
                        <span aria-hidden="true" className="mx-2 text-slate-600">
                          ·
                        </span>
                        <span className="tabular-nums">{entry.dateRange}</span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                    {entry.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-300">{entry.level}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {entry.description}
                  </p>
                  <p className="mt-2.5 text-xs text-slate-400">
                    {entry.highlights.join(' · ')}
                  </p>
                  {entry.url && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:underline"
                    >
                      <span>Visit Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Roadmap"
              title="What I Want to Achieve"
              description="Future ambitions rather than completed milestones."
            />
            <ol className="mt-8 space-y-4">
              {educationalGoals.map((goal, idx) => (
                <li
                  key={goal}
                  className="flex gap-4 rounded-xl border border-emerald-900/45 bg-[#07130C]/60 p-4"
                >
                  <span className="tabular-nums text-xs font-medium text-[#34D399] pt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[#F8FAFC]">{goal}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
            Learning Today, Building Tomorrow
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            I believe every new lesson brings an opportunity to grow. My aim is to continue
            learning, strengthen my knowledge, and use my education to make a positive contribution
            to society.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/skills"
              className="rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
            >
              Explore My Skills
            </Link>
            <Link
              to="/projects"
              className="rounded-lg border border-emerald-800/55 px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              View My Projects
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal
        items={DHIU_CAMPUS_MEDIA}
        activeIndex={campusIndex}
        onClose={() => setCampusIndex(null)}
        onChangeIndex={setCampusIndex}
      />
    </div>
  );
}
