import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CalendarRange,
  FileText,
  HeartHandshake,
  Maximize2,
  Scale,
  Users,
  Presentation,
} from 'lucide-react';
import {
  experienceCategories,
  leadershipRoles,
  skillsThroughExperience,
} from '../data/experience';
import { awards } from '../data/achievements';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';
import { LightboxModal, type LightboxEntry } from '../components/LightboxModal';

const KHAYAL_TEAM_MEDIA: LightboxEntry[] = [
  {
    id: 'khayal-noesis',
    title: 'NOESIS — Team Leadership',
    subtitle: 'Khayal 2K26 · Manager (Dilshad Ansari)',
    description:
      'Official team leadership poster for NOESIS (Khayal 2K26), featuring Dilshad Ansari in the Manager role alongside the Leader and Asst. LDR.',
    imageUrl: '/assets/aistudio/file_00000000e30481fdb88dbe483095d9e6_fa929851.png',
  },
  {
    id: 'khayal-kairos',
    title: 'KAIROS — Team Leadership',
    subtitle: 'Khayal 2K26 · Official Team',
    description:
      'Official team leadership poster for KAIROS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0009_3a78b559.jpg',
  },
  {
    id: 'khayal-logos',
    title: 'LOGOS — Team Leadership',
    subtitle: 'Khayal 2K26 · Official Team',
    description:
      'Official team leadership poster for LOGOS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0008_14228b69.jpg',
  },
  {
    id: 'khayal-ontos',
    title: 'ONTOS — Team Leadership',
    subtitle: 'Khayal 2K26 · Official Team',
    description:
      'Official team leadership poster for ONTOS (Khayal 2K26) featuring the Leader, Manager, and Assistant Leader.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0010_3b16f92b.jpg',
  },
  {
    id: 'khayal-controllers',
    title: 'Art-Fest CONTROLLERS 2K26',
    subtitle: 'Khayal 2K26 · Event Controllers',
    description:
      'Official Khayal 2K26 Art-Fest Controllers poster honoring the coordination team.',
    imageUrl: '/assets/aistudio/IMG-20260909-WA0006_17f083b1.jpg',
  },
  {
    id: 'khayal-field-controllers',
    title: 'Field Controllers on Duty',
    subtitle: 'Khayal 2K26 · Sports Coordination',
    description:
      'Controllers with whistles overseeing live outdoor Sports Fest matches.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0097_ce99271d.jpg',
  },
  {
    id: 'khayal-judge-panel',
    title: 'Judges Reviewing Evaluations',
    subtitle: 'Khayal 2K26 · Judging Panel',
    description:
      'Two judges discussing evaluation notes during Khayal 2K26 competitive rounds.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0025_2928d931.jpg',
  },
  {
    id: 'khayal-collage',
    title: 'Glimpses of Khayal 2K26',
    subtitle: 'Khayal 2K26 · Sports & Arts Fest',
    description:
      'Full collage of Sports Fest, Arts Fest, stage performances, judges, and student highlights.',
    imageUrl: '/assets/aistudio/Noesis_COLLAGE_DIGITAL_394b38fa.jpg',
  },
];

const LIVE_OPERATIONS_MEDIA: LightboxEntry[] = [
  {
    id: 'exp-audio-console',
    title: 'Operating Sound Console',
    subtitle: 'Technical Operations · Event Audio',
    description:
      'Handling live audio mixing levels and console faders during institutional sessions.',
    imageUrl: '/assets/aistudio/IMG-20260906-WA0002_6bd8467f.jpg',
  },
  {
    id: 'exp-uhf-mic',
    title: 'Wireless UHF Microphone Check',
    subtitle: 'Technical Operations · Soundcheck',
    description:
      'Verifying UHF wireless microphone frequency (866.25 MHz) and signal strength ahead of programs.',
    imageUrl: '/assets/aistudio/IMG-20260830-WA0000_ed8446fb.jpg',
  },
  {
    id: 'exp-audio-rack',
    title: 'Mixer & Amplifier Rack Setup',
    subtitle: 'Technical Operations · Sound System',
    description:
      'SMProfessional mixing console paired with equalizer and Ahuja amplifier rack setup.',
    imageUrl: '/assets/aistudio/IMG-20260830-WA0001_47169691.jpg',
  },
  {
    id: 'exp-candidate-podium',
    title: 'Stage Program & Podium Session',
    subtitle: 'Program Coordination · Khayal 2K26',
    description:
      'Candidate delivering a speech at the podium while scoring desk coordinates beside the stage.',
    imageUrl: '/assets/aistudio/IMG-20260913-WA0106_c06fc4a7.jpg',
  },
];

const ALL_EXPERIENCE_MEDIA: LightboxEntry[] = [
  ...KHAYAL_TEAM_MEDIA,
  ...LIVE_OPERATIONS_MEDIA,
];

const OVERVIEW_ITEMS = [
  {
    title: 'Institutional Responsibilities',
    detail: 'Serving in academic roles within Darul Huda Islamic University.',
    Icon: Scale,
  },
  {
    title: 'Class Leadership',
    detail: 'Supporting classmates through coordination and class stewardship.',
    Icon: FileText,
  },
  {
    title: 'Team Coordination',
    detail: 'Collaborating on shared goals, competitions, and group initiatives.',
    Icon: Users,
  },
  {
    title: 'Teaching & Training',
    detail: 'Sharing knowledge and helping fellow learners grow.',
    Icon: Presentation,
  },
];

export function Experience() {
  const [mediaIndex, setMediaIndex] = useState<number | null>(null);
  const roleIcons = [Scale, Calculator, FileText];
  const catIcons = [Presentation, Users, CalendarRange, HeartHandshake];

  return (
    <div>
      <PageMeta
        title="Experience & Leadership"
        description="Institutional responsibilities, class leadership roles, teaching activities, and teamwork experience of Dilshad Ansari at Darul Huda Islamic University."
      />

      {/* Hero */}
      <section className="border-b border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">My Experience</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Experience & Leadership
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg text-slate-300">
            Taking Responsibility. Leading with Purpose. Growing Through Experience.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            Alongside my academic journey, I have participated in institutional activities,
            accepted leadership responsibilities, worked with teams, and explored opportunities to
            teach, organize, and contribute.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OVERVIEW_ITEMS.map(({ title, detail, Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-emerald-900/45 bg-[#030705]/70 p-6"
              >
                <Icon className="h-5 w-5 text-[#34D399]" />
                <h2 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Leadership Timeline */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Institutional Roles"
              title="My Leadership Journey at DHIU"
              description="Academic and class responsibilities held within Darul Huda Islamic University. These are institutional student roles rather than paid employment."
            />
          </div>

          <div className="lg:col-span-7 pl-2 sm:pl-0">
            <ol className="relative space-y-8 sm:space-y-10 border-l border-emerald-900/45 pl-6 sm:pl-8">
              {leadershipRoles.map((role, idx) => {
                const Icon = roleIcons[idx] ?? Scale;
                return (
                  <li key={role.id} className="relative">
                    <span className="absolute -left-[39px] sm:-left-[47px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-emerald-700/60 bg-[#07130C] text-[#34D399]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/60 p-5 sm:p-7">
                      <p className="text-xs font-medium text-[#34D399]">{role.status}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC]">
                        {role.role}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">{role.organization}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                        {role.description}
                      </p>
                      <div className="mt-5 border-t border-emerald-900/40 pt-4">
                        <p className="text-xs font-medium text-slate-400">
                          Key Responsibilities
                        </p>
                        <p className="mt-1.5 text-sm text-[#94A3B8]">
                          {role.responsibilities.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Teaching, Team Leadership, Events, Volunteering */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader
            kicker="Participation"
            title="Teaching, Teamwork & Community"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {experienceCategories.map((cat, idx) => {
              const Icon = catIcons[idx] ?? Users;
              return (
                <article
                  key={cat.id}
                  className="rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-7"
                >
                  <Icon className="h-5 w-5 text-[#34D399]" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {cat.description}
                  </p>
                  <p className="mt-5 border-t border-emerald-900/40 pt-4 text-xs text-slate-400">
                    {cat.items.join(' · ')}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Khayal 2K26 — 4 Teams, Controllers & Judges */}
          <div className="mt-16 border-t border-emerald-900/40 pt-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader
                kicker="Khayal 2K26 · Darul Huda"
                title="4 Teams, Controllers & Judges"
                description="Official leadership posters for NOESIS, KAIROS, LOGOS, and ONTOS alongside Art-Fest controllers and judging panel highlights."
              />
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {KHAYAL_TEAM_MEDIA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMediaIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="group overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#030705]/75 text-left transition-colors hover:border-[#10B981]/60 cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#07130C]">
                    <img
                      src={item.imageUrl as string}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/70 via-transparent to-transparent" />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-800/50 bg-[#030705]/80 text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#34D399]">{item.subtitle.split(' · ')[1] ?? 'Khayal 2K26'}</p>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Live Program & Audio Operations Photos */}
          <div className="mt-16 border-t border-emerald-900/40 pt-14">
            <SectionHeader
              kicker="Behind the Scenes"
              title="Program & Sound Operating Highlights"
              description="Real photos from live stage sessions and audio console handling during institutional programs."
            />
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LIVE_OPERATIONS_MEDIA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMediaIndex(KHAYAL_TEAM_MEDIA.length + idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="group overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#030705]/75 text-left transition-colors hover:border-[#10B981]/60 cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#07130C]">
                    <img
                      src={item.imageUrl as string}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/70 via-transparent to-transparent" />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-800/50 bg-[#030705]/80 text-[#F8FAFC] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#34D399]">{item.subtitle.split(' · ')[0]}</p>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            kicker="Awards"
            title="Recognition for My Efforts"
          />
          <Link
            to="/achievements"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            <span>View All Achievements</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {awards.map((award) => (
            <div
              key={award.id}
              className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/60 p-6"
            >
              <p className="text-xs text-[#94A3B8]">{award.category}</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                {award.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {award.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skills developed */}
        <div className="mt-20 border-t border-emerald-900/40 pt-16">
          <SectionHeader
            kicker="Growth"
            title="What I Have Learned Through Responsibility"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillsThroughExperience.map((item, idx) => (
              <div key={item.title} className="border-t border-emerald-900/45 pt-5">
                <p className="tabular-nums text-xs text-[#34D399]">0{idx + 1}.</p>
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

      {/* Leadership Philosophy */}
      <section className="border-t border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <p className="text-sm font-medium text-[#34D399]">Leadership Philosophy</p>
          <blockquote className="mt-4 font-editorial-serif text-3xl italic leading-snug text-[#F8FAFC] sm:text-4xl">
            “Leadership Is Not Just About Position. It Is About Responsibility, Service, and Action.”
          </blockquote>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            I believe a good leader should keep learning, take responsibility, respect others, and
            contribute positively to the team.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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
      <LightboxModal
        items={ALL_EXPERIENCE_MEDIA}
        activeIndex={mediaIndex}
        onClose={() => setMediaIndex(null)}
        onChangeIndex={setMediaIndex}
      />
    </div>
  );
}
