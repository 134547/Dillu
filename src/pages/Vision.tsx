import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Compass,
  HeartHandshake,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { visionContent } from '../data/vision';
import { EDITORIAL_ASSETS } from '../data/assets';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';

const VALUE_ICONS = [
  BookOpen,
  Compass,
  Target,
  ShieldCheck,
  HeartHandshake,
  Lightbulb,
];

export function Vision() {
  return (
    <div>
      <PageMeta
        title="My Vision"
        description="Explore Dilshad Ansari's vision, purpose, Islamic values, technology goals, social commitment, and three-stage roadmap."
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-emerald-900/40">
        <img
          src={EDITORIAL_ASSETS.visionHorizon}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-48 emerald-backdrop"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030705]/65 via-[#030705]/75 to-[#030705]"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-24 lg:py-32">
          <p className="text-sm font-medium text-[#34D399]">{visionContent.kicker}</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl leading-[1.08]">
            {visionContent.title}
          </h1>
          <p className="mt-4 sm:mt-5 font-editorial-serif text-xl italic leading-relaxed text-slate-100 sm:text-3xl max-w-3xl">
            “{visionContent.subtitle}”
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            {visionContent.intro}
          </p>
        </div>
      </section>

      {/* 2. My Biggest Ambition — Becoming an Islamic Scholar */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <SectionHeader
              kicker="My Biggest Ambition"
              title={visionContent.biggestAmbition.title}
              description={visionContent.biggestAmbition.description}
            />
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-emerald-900/45 pt-7">
              {visionContent.biggestAmbition.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#07130C]">
              <img
                src={EDITORIAL_ASSETS.islamicKnowledge}
                alt="Carved geometric stone motif representing Islamic scholarship"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-88 emerald-backdrop"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. My Technology Vision */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#030705]">
                <img
                  src={EDITORIAL_ASSETS.digitalCraft}
                  alt="Abstract layered glass planes representing structured digital systems"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-90 emerald-backdrop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/80 via-transparent to-transparent" />
              </div>
            </div>

            <div className="order-1 lg:order-2 flex flex-col justify-center lg:col-span-7">
              <SectionHeader
                kicker="My Technology Vision"
                title={visionContent.techVision.title}
                description={visionContent.techVision.description}
              />
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-emerald-900/45 pt-7">
                {visionContent.techVision.interests.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F8FAFC]"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My Social Purpose */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="My Social Purpose"
              title={visionContent.socialPurpose.title}
              description={visionContent.socialPurpose.description}
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visionContent.socialPurpose.highlights.map((item, idx) => (
              <div
                key={item}
                className="rounded-xl border border-emerald-900/45 bg-[#07130C]/55 p-5"
              >
                <p className="tabular-nums text-xs text-[#34D399]">0{idx + 1}.</p>
                <p className="mt-1.5 font-display text-base font-semibold text-[#F8FAFC]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. My Core Values */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader
            kicker="Principles"
            title="My Core Values"
            description="The values guiding my studies, digital work, and responsibilities."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visionContent.coreValues.map((value, idx) => {
              const Icon = VALUE_ICONS[idx] ?? Compass;
              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-6 transition-colors hover:border-[#10B981]/60"
                >
                  <Icon className="h-5 w-5 text-[#34D399]" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F8FAFC]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. My Future Goals — Three-Stage Roadmap */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Roadmap"
          title="My Future Goals"
          description="A three-stage direction for my studies, skills, and service. No fixed completion dates are guaranteed."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visionContent.roadmap.map((phase) => (
            <article
              key={phase.stage}
              className="flex h-full flex-col rounded-2xl border border-emerald-900/45 bg-[#07130C]/65 p-7"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="tabular-nums font-medium text-[#34D399]">
                  Stage {phase.stage}
                </span>
                <span className="text-slate-400">{phase.label}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F8FAFC]">
                {phase.title}
              </h3>
              <ul className="mt-6 flex-1 space-y-3 border-t border-emerald-900/45 pt-5">
                {phase.items.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Balancing Knowledge and Technology */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Islamic Knowledge */}
            <div className="flex flex-col justify-center rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8 lg:col-span-4">
              <BookOpen className="h-6 w-6 text-[#34D399]" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                {visionContent.balance.leftTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {visionContent.balance.leftBody}
              </p>
            </div>

            {/* Center Statement */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#10B981]/40 bg-gradient-to-b from-[#0B1E13] to-[#030705] p-7 sm:p-8 text-center lg:col-span-4 shadow-[0_0_40px_-20px_rgba(16,185,129,0.35)]">
              <Scale className="h-6 w-6 text-[#34D399]" />
              <p className="mt-4 font-editorial-serif text-2xl italic leading-snug text-[#F8FAFC]">
                “{visionContent.balance.centerStatement}”
              </p>
            </div>

            {/* Right: Modern Technology */}
            <div className="flex flex-col justify-center rounded-2xl border border-emerald-900/45 bg-[#030705]/65 p-8 lg:col-span-4">
              <Code2 className="h-6 w-6 text-[#34D399]" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC]">
                {visionContent.balance.rightTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {visionContent.balance.rightBody}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-[#94A3B8]">
            {visionContent.balance.explanation}
          </p>
        </div>
      </section>

      {/* 8. Personal Message */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <p className="text-sm font-medium text-[#34D399]">Personal Message</p>
        <blockquote className="mt-4 font-editorial-serif text-3xl italic leading-snug text-[#F8FAFC] sm:text-4xl">
          “{visionContent.personalMessage.quote}”
        </blockquote>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
          {visionContent.personalMessage.supporting}
        </p>
      </section>

      {/* 9. Final Closing Section */}
      <section className="relative overflow-hidden border-t border-emerald-900/40">
        <img
          src={EDITORIAL_ASSETS.heroGeometry}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 emerald-backdrop"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030705] via-[#030705]/85 to-[#030705]/90"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {visionContent.closing.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            {visionContent.closing.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-emerald-800/60 bg-[#030705]/70 px-6 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
            >
              Contact Me
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
