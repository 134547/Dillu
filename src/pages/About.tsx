import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  MapPin,
  Scale,
  Calculator,
  FileText,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { leadershipRoles } from '../data/experience';
import { awards } from '../data/achievements';
import { projects } from '../data/projects';
import { EDITORIAL_ASSETS } from '../data/assets';
import { ProfileFrame } from '../components/ProfileFrame';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';
import { MetricTile } from '../components/MetricTile';

export function About() {
  const roleIcons = [Scale, Calculator, FileText];

  return (
    <div>
      <PageMeta
        title="About Me"
        description="Get to know Dilshad Ansari — Senior Secondary student at Darul Huda Islamic University, aspiring Islamic scholar and Faqih, web developer, and digital creator."
      />

      {/* About Hero */}
      <section className="relative overflow-hidden border-b border-emerald-900/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07130C]/60 to-[#030705]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#34D399]">Get to Know Me</p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
                About Me
              </h1>
              <p className="mt-3 text-lg text-slate-300">
                An Introduction to My Journey, Interests, and Ambitions.
              </p>

              <div className="mt-8 border-t border-emerald-900/45 pt-6">
                <p className="font-display text-2xl font-semibold text-[#F8FAFC]">
                  {personalInfo.name}
                </p>
                <p className="mt-1 text-sm font-medium text-[#34D399]">
                  {personalInfo.headline}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#94A3B8]">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  <span>{personalInfo.location}</span>
                </p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
                  I am a student of Darul Huda Islamic University (DHIU), passionate about Islamic
                  knowledge, technology, web development, and creative digital solutions. I believe
                  in continuous learning and using knowledge and skills to make a meaningful
                  contribution to society.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProfileFrame className="h-full min-h-[320px] lg:min-h-[380px]" />
            </div>
          </div>

          {/* CodeSpot-style smooth count-up summary strip */}
          <div className="mt-10 sm:mt-12 overflow-hidden rounded-2xl border border-emerald-500/25 bg-emerald-900/45 shadow-[0_0_50px_-20px_rgba(16,185,129,0.3)]">
            <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
              <MetricTile
                value={parseInt(personalInfo.projectsCountLabel, 10) || 20}
                suffix="+"
                duration={1500}
                label="Digital Projects"
                sublabel="Websites & apps built"
                sizeClass="text-3xl sm:text-4xl"
              />
              <MetricTile
                value={projects.length}
                padZero={2}
                suffix="+"
                duration={1300}
                label="Featured Builds"
                sublabel="Published in showcase"
                sizeClass="text-3xl sm:text-4xl"
              />
              <MetricTile
                value={leadershipRoles.length}
                padZero={2}
                suffix="+"
                duration={1150}
                label="Leadership Roles"
                sublabel="At DHIU"
                sizeClass="text-3xl sm:text-4xl"
              />
              <MetricTile
                value={awards.length}
                padZero={2}
                suffix="+"
                duration={1100}
                label="Recognitions"
                sublabel="Awards earned"
                sizeClass="text-3xl sm:text-4xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who Am I */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker="Introduction" title="Who Am I?" />
            <p className="mt-6 text-sm leading-relaxed text-[#94A3B8]">
              Alongside my studies in Islamic sciences, I enjoy designing practical websites and
              exploring how technology can serve education and institutions.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#94A3B8]">
            {personalInfo.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Profile Cards */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader
            kicker="Overview"
            title="Personal Profile"
            description="Public academic and personal overview. Private personal details are intentionally excluded."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {personalInfo.profileFields.map((field) => (
              <div
                key={field.label}
                className="rounded-xl border border-emerald-900/45 bg-[#030705]/70 p-5"
              >
                <p className="text-xs text-slate-400">{field.label}</p>
                <p className="mt-1.5 text-sm font-medium text-[#F8FAFC] leading-snug">
                  {field.value}
                </p>
              </div>
            ))}
            <div className="rounded-xl border border-emerald-900/45 bg-[#030705]/70 p-5">
              <p className="text-xs text-slate-400">Languages</p>
              <p className="mt-1.5 text-sm font-medium text-[#F8FAFC] leading-snug">
                {personalInfo.languages.map((l) => l.name).join(', ')}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Proficiency levels editable in data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Main Interests */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Core Pursuits"
          title="My Two Main Interests"
        />
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Islamic Knowledge */}
          <article className="overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#07130C]/70">
            <div className="relative h-48 overflow-hidden">
              <img
                src={EDITORIAL_ASSETS.islamicKnowledge}
                alt="Carved Islamic geometric motif"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-85 emerald-backdrop"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07130C] via-[#07130C]/30 to-transparent" />
            </div>
            <div className="p-8">
              <BookOpen className="h-6 w-6 text-[#34D399]" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                My Journey in Islamic Knowledge
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Islamic education is an important part of my life. I want to deepen my
                understanding of Islamic sciences, especially Fiqh, and continue learning from
                authentic scholarly sources.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                My long-term ambition is to become an Islamic scholar and Faqih, and to use my
                knowledge for the benefit of people and society.
              </p>
              <p className="mt-6 border-t border-emerald-900/40 pt-4 text-xs text-slate-400">
                Islamic Studies · Fiqh · Reading · Islamic History · Continuous Learning
              </p>
            </div>
          </article>

          {/* Technology & Digital Creativity */}
          <article className="overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#07130C]/70">
            <div className="relative h-48 overflow-hidden">
              <img
                src={EDITORIAL_ASSETS.digitalCraft}
                alt="Layered glass planes representing digital systems"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-88 emerald-backdrop"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07130C] via-[#07130C]/30 to-transparent" />
            </div>
            <div className="p-8">
              <Code2 className="h-6 w-6 text-[#34D399]" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                My Passion for Technology
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Technology gives me an opportunity to turn ideas into practical solutions. I enjoy
                designing websites, building digital platforms, creating posters, working with
                Excel and Google Sheets, and exploring artificial intelligence tools.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                I continuously try to improve my technical and creative abilities through practice
                and new projects.
              </p>
              <p className="mt-6 border-t border-emerald-900/40 pt-4 text-xs text-slate-400">
                Web Development · Website Design · UI/UX · Spreadsheets · AI Tools · Poster Design
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Personality & Values */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader kicker="Values" title="What Drives Me?" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {personalInfo.coreValues.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-6"
              >
                <p className="tabular-nums text-xs text-[#34D399]">0{idx + 1}.</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsibilities & Leadership Timeline */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Leadership"
              title="Responsibilities & Leadership"
              description="Institutional and class roles held during my academic journey at Darul Huda Islamic University."
            />
            <div className="mt-6">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors"
              >
                <span>View Full Experience</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-8 border-l border-emerald-900/45 pl-7">
              {leadershipRoles.map((role, index) => {
                const Icon = roleIcons[index] ?? Compass;
                return (
                  <li key={role.id} className="relative">
                    <span className="absolute -left-[39px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-[#07130C] text-[#34D399]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-xs text-[#34D399]">{role.status}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                      {role.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-300">{role.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {role.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Interests & Hobbies */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader kicker="Hobbies" title="Things I Enjoy" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {personalInfo.interests.map((interest) => (
              <div
                key={interest.title}
                className="rounded-xl border border-emerald-900/45 bg-[#030705]/60 p-5"
              >
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  {interest.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Journey So Far */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader kicker="Timeline" title="My Journey So Far" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {personalInfo.journeyStages.map((item, idx) => (
            <div
              key={item.stage}
              className="border-t border-emerald-900/45 pt-5"
            >
              <p className="tabular-nums text-xs text-[#34D399]">0{idx + 1}.</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">
                {item.stage}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader kicker="Recognition" title="A Few Milestones" />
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
                className="rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-6"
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
        </div>
      </section>

      {/* Philosophy & Future Ambition */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="rounded-2xl border border-emerald-900/45 bg-gradient-to-br from-[#07130C] to-[#030705] p-8 sm:p-12">
          <p className="text-sm font-medium text-[#34D399]">My Philosophy</p>
          <blockquote className="mt-4 font-editorial-serif text-3xl italic leading-snug text-[#F8FAFC] sm:text-4xl max-w-3xl">
            “{personalInfo.tagline}”
          </blockquote>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            I believe that knowledge, creativity, and consistent effort can open doors to
            meaningful opportunities. My goal is to keep learning, keep creating, and use my
            abilities responsibly.
          </p>

          <div className="mt-10 border-t border-emerald-900/45 pt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                Where I Want to Go
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                {personalInfo.vision.paragraphs[0]} {personalInfo.vision.paragraphs[2]}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/vision"
                className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
              >
                <span>Explore My Vision</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC]">
            Let’s Connect and Create Something Meaningful
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            Have an idea, project, or opportunity? Feel free to connect with me. I am always
            interested in learning, collaborating, and helping others turn ideas into meaningful
            solutions.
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
