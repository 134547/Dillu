import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, FileBadge2, Maximize2 } from 'lucide-react';
import {
  achievementTimeline,
  awards,
  CERTIFICATE_CATEGORIES,
  competitionsParticipation,
  type AwardItem,
  type CertificateCategory,
} from '../data/achievements';
import { AwardCard } from '../components/AwardCard';
import { LightboxModal, type LightboxEntry } from '../components/LightboxModal';
import { SectionHeader } from '../components/SectionHeader';
import { PageMeta } from '../components/PageMeta';
import { MetricTile } from '../components/MetricTile';

const STAGE_RECOGNITION_PHOTO: LightboxEntry = {
  id: 'stage-recognition-darul-huda',
  title: 'Stage Award Recognition — Darul Huda',
  subtitle: 'Event Moment · Darul Huda',
  description:
    'On-stage recognition ceremony captured at Darul Huda with the Arts Runners Up rolling trophy visible in the foreground.',
  imageUrl: '/assets/aistudio/IMG_20260915_163506_e4b7b21e.jpg',
};

export function Achievements() {
  const [certCategory, setCertCategory] = useState<CertificateCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [stageModalOpen, setStageModalOpen] = useState(false);

  const filteredAwards = useMemo(() => {
    if (certCategory === 'All') return awards;
    return awards.filter((a) => a.category === certCategory);
  }, [certCategory]);

  const lightboxItems: LightboxEntry[] = useMemo(
    () =>
      filteredAwards.map((award) => ({
        id: award.id,
        title: award.title,
        subtitle: award.category,
        description: award.certificateImage
          ? award.description
          : `${award.description} Upload the scanned certificate image in src/data/achievements.ts to display it here.`,
        imageUrl: award.certificateImage,
      })),
    [filteredAwards]
  );

  const openAwardPreview = (award: AwardItem) => {
    const idx = filteredAwards.findIndex((a) => a.id === award.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
    } else {
      setCertCategory('All');
      const allIdx = awards.findIndex((a) => a.id === award.id);
      setLightboxIndex(allIdx >= 0 ? allIdx : 0);
    }
  };

  return (
    <div>
      <PageMeta
        title="Achievements & Awards"
        description="Academic recognition, leadership awards, competitions, and certificate showcase of Dilshad Ansari."
      />

      {/* Hero */}
      <section className="border-b border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <p className="text-sm font-medium text-[#34D399]">Milestones & Recognition</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Achievements & Awards
          </h1>
          <p className="mt-4 font-editorial-serif text-xl sm:text-2xl italic text-slate-200">
            “Every Achievement Reflects Effort, Learning, and Growth.”
          </p>
          <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            Every achievement is a reminder of the importance of dedication, responsibility, and
            continuous improvement. My journey includes academic recognition, leadership awards,
            competitions, and institutional participation.
          </p>

          <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-emerald-500/25 bg-emerald-900/45 shadow-[0_0_50px_-20px_rgba(16,185,129,0.3)]">
            <div className="grid grid-cols-3 gap-px">
              <MetricTile
                value={awards.length}
                padZero={2}
                suffix="+"
                duration={1100}
                label="Awards"
                sublabel="Academic & leadership"
                sizeClass="text-2xl sm:text-4xl lg:text-5xl"
              />
              <MetricTile
                value={CERTIFICATE_CATEGORIES.length - 1}
                padZero={2}
                suffix="+"
                duration={1250}
                label="Categories"
                sublabel="Archive tracks"
                sizeClass="text-2xl sm:text-4xl lg:text-5xl"
              />
              <MetricTile
                value={competitionsParticipation.length}
                padZero={2}
                suffix="+"
                duration={1350}
                label="Activities"
                sublabel="Debate & writing"
                sizeClass="text-2xl sm:text-4xl lg:text-5xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Awards */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="My Recognitions"
          title="Awards & Honors"
          description="Dates, issuing organizations, and scanned certificates remain editable so only verified records are ever shown."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {awards.map((award) => (
            <AwardCard
              key={award.id}
              award={award}
              onPreview={openAwardPreview}
            />
          ))}
        </div>

        {/* Real Stage Recognition Moment */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-emerald-900/45 bg-[#07130C]/55">
          <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setStageModalOpen(true)}
              aria-label="Inspect stage recognition photo"
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#030705] lg:col-span-6 lg:aspect-[5/4] cursor-pointer"
            >
              <img
                src={STAGE_RECOGNITION_PHOTO.imageUrl as string}
                alt={STAGE_RECOGNITION_PHOTO.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/70 via-transparent to-transparent" />
              <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-800/50 bg-[#030705]/80 text-[#F8FAFC] opacity-80 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
            <div className="p-8 sm:p-10 lg:col-span-6">
              <p className="text-xs font-medium text-[#34D399]">On Stage · Darul Huda</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                Stage Award Recognition
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                A memorable moment receiving recognition on stage at Darul Huda, with the{' '}
                <span className="text-[#F8FAFC]">Arts Runners Up</span> rolling trophy displayed in
                the foreground.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setStageModalOpen(true)}
                  className="rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors cursor-pointer"
                >
                  View Full Photo
                </button>
                <Link
                  to="/gallery"
                  className="rounded-lg border border-emerald-800/55 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#34D399] transition-colors"
                >
                  Open Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Gallery */}
      <section className="border-y border-emerald-900/40 bg-[#07130C]/35">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader
            kicker="Certificates"
            title="My Certificates"
            description="Reserved certificate slots ready for your real scanned images. No synthetic or sample certificates are fabricated."
          />

          {/* Interactive category filter — single-line scroll on mobile */}
          <div className="mt-8 flex flex-nowrap overflow-x-auto no-scrollbar pb-1 gap-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {CERTIFICATE_CATEGORIES.map((category) => {
              const active = certCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCertCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#021208] font-semibold'
                      : 'border border-emerald-900/45 bg-[#030705]/70 font-medium text-[#94A3B8] hover:border-emerald-500/50 hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredAwards.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAwards.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-900/45 bg-[#030705]/75 text-left transition-colors hover:border-[#10B981]/60 cursor-pointer"
                >
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-emerald-900/45 bg-[#07130C]/60 p-6 text-center">
                    {item.certificateImage ? (
                      <img
                        src={item.certificateImage}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <FileBadge2 className="h-8 w-8 text-slate-500 group-hover:text-[#34D399] transition-colors" />
                        <p className="mt-3 text-sm font-medium text-[#F8FAFC]">
                          Certificate Image Slot
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Click to inspect preview frame
                        </p>
                      </>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#34D399]">{item.category}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#94A3B8]">
                      {item.issuer ? `Issued by ${item.issuer}` : 'Issuer editable in data'}
                      {item.date ? ` · ${item.date}` : ''}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-emerald-900/45 bg-[#030705]/60 p-10 text-center">
              <Award className="mx-auto h-7 w-7 text-slate-500" />
              <p className="mt-3 font-display text-base font-semibold text-[#F8FAFC]">
                No certificates added in “{certCategory}” yet
              </p>
              <p className="mt-1 text-sm text-[#94A3B8]">
                Add new entries directly inside <span className="text-[#F8FAFC]">src/data/achievements.ts</span> when available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Competitions & Activities */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeader
          kicker="Participation"
          title="Competitions & Activities"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {competitionsParticipation.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-900/45 bg-[#07130C]/55 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Achievement Journey Timeline */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-emerald-900/40 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              kicker="Journey"
              title="My Achievement Journey"
              description="Dates are intentionally omitted until verified dates are added."
            />
          </div>
          <ol className="lg:col-span-7 relative space-y-7 border-l border-emerald-900/45 pl-7">
            {achievementTimeline.map((entry) => (
              <li key={entry.title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#10B981] ring-4 ring-[#030705]" />
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{entry.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote & CTA */}
      <section className="border-t border-emerald-900/40 bg-gradient-to-b from-[#07130C]/70 to-[#030705]">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <p className="text-sm font-medium text-[#34D399]">Beyond Awards and Certificates</p>
          <blockquote className="mt-4 font-editorial-serif text-3xl italic leading-snug text-[#F8FAFC] sm:text-4xl">
            “True Achievement Is Not Just About Recognition. It Is About Learning, Growth,
            Responsibility, and Positive Contribution.”
          </blockquote>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            I believe there is always more to learn, more to create, and more opportunities to grow.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/experience"
              className="rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
            >
              Explore My Experience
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
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
      <LightboxModal
        items={[STAGE_RECOGNITION_PHOTO]}
        activeIndex={stageModalOpen ? 0 : null}
        onClose={() => setStageModalOpen(false)}
        onChangeIndex={() => {}}
      />
    </div>
  );
}
