import { forwardRef } from 'react';
import {
  BookOpen,
  Bot,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Globe,
  GraduationCap,
  Laptop,
  LayoutDashboard,
  MapPin,
  Mail,
  Phone,
  School,
  TrainFront,
  Trophy,
  Users,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export const CV_WIDTH = 900;
export const CV_HEIGHT = 1180;

const ABOUT_TIMELINE = [
  {
    badge: 'EDU',
    title: 'DARUL HUDA ISLAMIC UNIVERSITY',
    subtitle: 'CLASS 12 / SENIOR SECONDARY',
  },
  {
    badge: 'ROLE',
    title: 'FORMER CLASS SECRETARY',
    subtitle: 'SR. SECONDARY 1ST YEAR (CLASS 11)',
  },
  {
    badge: 'TECH',
    title: 'WEB & AI PROJECT ENTHUSIAST',
    subtitle: 'DEVELOPING SOLUTIONS',
  },
  {
    badge: 'AIM',
    title: 'BECOME AN IMAM',
    subtitle: 'COMMUNITY SERVICE & FAITH',
  },
  {
    badge: 'GOAL',
    title: 'SERVE VILLAGE & COMMUNITY',
    subtitle: 'EDUCATION & MODERN TECH',
  },
];

function MosqueBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v2" />
      <path d="M12 5c3 0 5 2.4 5 5.5V20H7v-9.5C7 7.4 9 5 12 5Z" />
      <path d="M3 20v-8l2-2 2 2" />
      <path d="M21 20v-8l-2-2-2 2" />
      <path d="M10.2 20v-3.5a1.8 1.8 0 0 1 3.6 0V20" />
      <path d="M2 20h20" />
    </svg>
  );
}

const MAJOR_PROJECTS = [
  { name: 'ILM APP', icon: GraduationCap, accent: '#38BDF8', bg: '#0C3144' },
  { name: 'MADARSA GAUSIYA PORTAL', customIcon: 'mosque' as const, accent: '#34D399', bg: '#0C342B' },
  { name: 'S.V.N GURUKULAM SCHOOL', icon: School, accent: '#F59E0B', bg: '#3A2A0A' },
  { name: 'DHIU TRAVEL SYSTEM', icon: TrainFront, accent: '#22D3EE', bg: '#0B303A' },
  { name: 'COMPETITION SYSTEM', icon: Trophy, accent: '#FACC15', bg: '#382C08' },
  { name: 'DHIU MARKSHEET', icon: FileSpreadsheet, accent: '#4ADE80', bg: '#0F331E' },
  { name: 'ONE AI ASSISTANT', icon: Bot, accent: '#60A5FA', bg: '#102A4A' },
];

const TECHNICAL_SKILLS = [
  { label: 'WEB', icon: Code2, arcColor: '#F2C94C' },
  { label: 'AI', icon: Cpu, arcColor: '#4DD4E8' },
  { label: 'SQL', icon: Database, arcColor: '#F2C94C' },
  { label: 'XLS', icon: FileSpreadsheet, arcColor: '#4DD4E8' },
  { label: 'UI', icon: LayoutDashboard, arcColor: '#F2C94C' },
  { label: 'PDF', icon: FileText, arcColor: '#4DD4E8' },
];

function IslamicStudiesIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
      <path
        d="M14 4.2a4.6 4.6 0 1 0 3.7 7.3 3.7 3.7 0 1 1-3.7-7.3Z"
        fill="#F2C94C"
      />
      <path d="M16.2 6.8l.45.95 1 .1-.75.68.22 1-.92-.52-.92.52.22-1-.75-.68 1-.1.45-.95Z" fill="#F2C94C" />
      <path
        d="M4.5 19.5c3.2-1.8 6.4-1.8 9.5 0 3.1-1.8 6.3-1.8 9.5 0v3.2c-3.2-1.5-6.4-1.5-9.5 0-3.1-1.5-6.3-1.5-9.5 0v-3.2Z"
        stroke="#4DD4E8"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="#0E2A33"
      />
      <path d="M14 19.5v3.2" stroke="#4DD4E8" strokeWidth="1.5" />
    </svg>
  );
}

function ArabicGlyphIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#0F2A33" stroke="#F2C94C" strokeWidth="1.4" />
      <text
        x="16"
        y="22.5"
        textAnchor="middle"
        fill="#F2C94C"
        fontSize="18"
        fontWeight="700"
        fontFamily="'Noto Naskh Arabic', 'Amiri', 'Traditional Arabic', Georgia, serif"
      >
        ع
      </text>
    </svg>
  );
}

export const DilshadCvCard = forwardRef<HTMLDivElement>(function DilshadCvCard(_, ref) {
  const portraitSrc = personalInfo.profilePhotoUrl || '/assets/aistudio/11766509_c44a3af3.jpg';

  return (
    <div
      ref={ref}
      id="dilshad-cv-print-root"
      style={{
        width: `${CV_WIDTH}px`,
        height: `${CV_HEIGHT}px`,
        background:
          'radial-gradient(circle at 18% 12%, #1B3D47 0%, #0E232B 42%, #08151B 100%)',
        color: '#F8FAFC',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
      className="relative overflow-hidden select-none"
    >
      {/* Subtle architectural background geometry (crisp, non-AI) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="cv-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#4DD4E8" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cv-grid)" />
      </svg>

      {/* Top accent bar */}
      <div
        className="relative z-10 h-[6px] w-full"
        style={{
          background: 'linear-gradient(90deg, #4DD4E8 0%, #F2C94C 52%, #E5A923 100%)',
        }}
      />

      {/* Top Tagline */}
      <div className="relative z-10 flex justify-end px-10 pt-5">
        <p
          className="text-[17px] font-bold italic tracking-[0.06em]"
          style={{ color: '#F1F5F9' }}
        >
          “COMBINING KNOWLEDGE, TECHNOLOGY AND SERVICE”
        </p>
      </div>

      {/* HERO HEADER */}
      <div className="relative z-10 mt-2 flex items-center px-8 pb-7">
        {/* Cyan/Gold Circular Portrait Ring + REAL unedited photo */}
        <div className="relative h-[222px] w-[222px] shrink-0">
          <svg
            viewBox="0 0 260 260"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="130"
              cy="130"
              r="125"
              fill="none"
              stroke="#4DD4E8"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle
              cx="130"
              cy="130"
              r="116"
              fill="none"
              stroke="#F2C94C"
              strokeWidth="4.5"
            />
            <path
              d="M 130 14 A 116 116 0 0 1 246 130"
              fill="none"
              stroke="#4DD4E8"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 130 246 A 116 116 0 0 1 14 130"
              fill="none"
              stroke="#4DD4E8"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle
              cx="130"
              cy="130"
              r="107"
              fill="none"
              stroke="#08151B"
              strokeWidth="5"
            />
            <circle
              cx="130"
              cy="130"
              r="103"
              fill="none"
              stroke="#F2C94C"
              strokeOpacity="0.7"
              strokeWidth="1.8"
            />
          </svg>
          <div
            className="absolute inset-[22px] overflow-hidden rounded-full"
            style={{ backgroundColor: '#E2E8F0', boxShadow: '0 10px 28px rgba(0,0,0,0.45)' }}
          >
            <img
              src={portraitSrc}
              alt="Dilshad Ansari"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_22%]"
            />
          </div>
        </div>

        {/* Gold Angled Ribbons */}
        <div className="relative z-10 -ml-5 flex flex-1 min-w-0 flex-col gap-2.5 pr-3">
          {/* Name Banner */}
          <div
            style={{
              background: 'linear-gradient(90deg, #F7D459 0%, #E7B32F 100%)',
              clipPath: 'polygon(0 0, 100% 0, 95.5% 100%, 0 100%)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
            }}
            className="px-7 py-2.5"
          >
            <h1
              className="whitespace-nowrap font-display text-[32px] font-extrabold leading-none tracking-[0.03em]"
              style={{ color: '#091A20' }}
            >
              DILSHAD ANSARI
            </h1>
          </div>

          {/* Class Banner */}
          <div
            style={{
              background: 'linear-gradient(90deg, #F4CA4B 0%, #DCA324 100%)',
              clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)',
              width: '92%',
            }}
            className="px-7 py-2"
          >
            <p
              className="whitespace-nowrap text-[14.5px] font-bold tracking-[0.04em]"
              style={{ color: '#091A20' }}
            >
              CLASS 12 / SENIOR SECONDARY
            </p>
          </div>

          {/* University Banner */}
          <div
            style={{
              background: 'linear-gradient(90deg, #ECC040 0%, #CFA021 100%)',
              clipPath: 'polygon(0 0, 100% 0, 95.5% 100%, 0 100%)',
              width: '98%',
            }}
            className="px-7 py-1.5"
          >
            <p
              className="whitespace-nowrap text-[12px] font-bold tracking-[0.025em]"
              style={{ color: '#091A20' }}
            >
              DARUL HUDA ISLAMIC UNIVERSITY (DHIU)
            </p>
          </div>

          {/* Languages strip */}
          <div
            className="mt-0.5 inline-flex w-fit items-center gap-2 rounded-sm px-6 py-1.5"
            style={{
              backgroundColor: 'rgba(20, 48, 58, 0.92)',
              borderLeft: '3px solid #4DD4E8',
            }}
          >
            <p
              className="whitespace-nowrap text-[11px] font-semibold tracking-[0.08em]"
              style={{ color: '#E2E8F0' }}
            >
              LANGUAGES: ENGLISH · ARABIC · URDU / HINDI
            </p>
          </div>
        </div>

        {/* Contact Column */}
        <div className="w-[214px] shrink-0 text-right">
          <h2
            className="font-display text-[21px] font-extrabold tracking-[0.06em]"
            style={{ color: '#F2C94C' }}
          >
            CONTACT
          </h2>
          <div
            className="ml-auto mt-1.5 mb-3 h-[2px] w-[124px]"
            style={{ backgroundColor: '#F2C94C' }}
          />
          <ul className="space-y-2.5">
            <li className="flex items-center justify-end gap-2 text-[12.5px] font-medium text-[#F1F5F9]">
              <span className="whitespace-nowrap">+91 7209629509</span>
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: '#F2C94C', color: '#091A20' }}
              >
                <Phone className="h-3.5 w-3.5" />
              </span>
            </li>
            <li className="flex items-center justify-end gap-2 text-[12.5px] font-medium text-[#F1F5F9]">
              <span className="whitespace-nowrap">arzaildc@gmail.com</span>
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: '#F2C94C', color: '#091A20' }}
              >
                <Mail className="h-3.5 w-3.5" />
              </span>
            </li>
            <li className="flex items-center justify-end gap-2 text-[12.5px] font-medium text-[#F1F5F9]">
              <span className="whitespace-nowrap">dillubhai.vercel.app</span>
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: '#F2C94C', color: '#091A20' }}
              >
                <Globe className="h-3.5 w-3.5" />
              </span>
            </li>
            <li className="flex items-center justify-end gap-2 text-[12.5px] font-medium text-[#F1F5F9]">
              <span className="whitespace-nowrap">Palamu, Jharkhand, India</span>
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: '#F2C94C', color: '#091A20' }}
              >
                <MapPin className="h-3.5 w-3.5" />
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Horizontal divider under header */}
      <div className="relative z-10 mx-10 h-[1px]" style={{ backgroundColor: 'rgba(77, 212, 232, 0.25)' }} />

      {/* MAIN TWO-COLUMN BODY */}
      <div className="relative z-10 grid h-[816px] grid-cols-12 px-10 pt-8 pb-8">
        {/* LEFT COLUMN — ABOUT ME TIMELINE */}
        <div
          className="col-span-6 flex flex-col justify-between pr-8"
          style={{ borderRight: '1.5px solid rgba(77, 212, 232, 0.25)' }}
        >
          <div>
            {/* Section Title */}
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  border: '2px solid #F2C94C',
                  backgroundColor: 'rgba(242, 201, 76, 0.14)',
                }}
              >
                <div
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: '#F2C94C' }}
                />
              </div>
              <h2
                className="font-display text-[23px] font-extrabold tracking-[0.06em]"
                style={{ color: '#F8FAFC' }}
              >
                ABOUT ME
              </h2>
            </div>

            {/* Vertical Timeline */}
            <div className="relative mt-7 pl-1">
              {/* Vertical cyan line */}
              <div
                aria-hidden="true"
                className="absolute left-[31px] top-[28px] bottom-[28px] w-[2.5px]"
                style={{
                  background:
                    'linear-gradient(180deg, #4DD4E8 0%, rgba(77,212,232,0.55) 100%)',
                }}
              />

              <div className="space-y-9">
                {ABOUT_TIMELINE.map((item) => (
                  <div key={item.badge} className="relative flex items-center gap-4">
                    {/* Gold badge circle */}
                    <div
                      className="relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full font-display text-[13px] font-extrabold tracking-[0.04em]"
                      style={{
                        backgroundColor: '#102730',
                        border: '3px solid #F2C94C',
                        color: '#F2C94C',
                        boxShadow: '0 0 0 4px rgba(77,212,232,0.16)',
                      }}
                    >
                      {item.badge}
                    </div>

                    {/* Crisp vector arrow */}
                    <svg viewBox="0 0 22 10" className="h-2.5 w-5 shrink-0" aria-hidden="true">
                      <line x1="0" y1="5" x2="17" y2="5" stroke="#4DD4E8" strokeWidth="1.8" />
                      <polyline points="13,1 19,5 13,9" fill="none" stroke="#4DD4E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    {/* Copy */}
                    <div>
                      <p
                        className="text-[15px] font-extrabold leading-snug tracking-[0.02em]"
                        style={{ color: '#FFFFFF' }}
                      >
                        {item.title}
                      </p>
                      <p
                        className="mt-0.5 text-[12.5px] font-medium tracking-[0.04em]"
                        style={{ color: '#CBD5E1' }}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Crisp Geometric DA Monogram (Bottom Left) */}
          <div className="mt-6 flex items-center gap-3.5 pt-2">
            <svg viewBox="0 0 80 56" className="h-[52px] w-[74px]" aria-hidden="true">
              {/* Geometric D */}
              <path
                d="M6 8 H21 C34.5 8 41 16 41 28 C41 40 34.5 48 21 48 H6 Z M13.5 14.5 V41.5 H20.8 C29.6 41.5 33.2 36.5 33.2 28 C33.2 19.5 29.6 14.5 20.8 14.5 Z"
                fill="#4DD4E8"
              />
              {/* Subtle cutout behind A */}
              <path
                d="M52 4 L76 50 H61 L55 38 H40 L34 50 H20 Z"
                fill="#08151B"
              />
              {/* Geometric A */}
              <path
                d="M49 8 L71 48 H62 L57 38 H41 L36 48 H27.5 L49 8 Z M49 19.5 L43.8 31.5 H54.2 Z"
                fill="#F2C94C"
              />
            </svg>
            <div>
              <p
                className="font-display text-[15px] font-extrabold tracking-[0.12em]"
                style={{ color: '#F2C94C' }}
              >
                DILSHAD ANSARI
              </p>
              <p
                className="text-[11px] font-medium tracking-[0.08em]"
                style={{ color: '#94A3B8' }}
              >
                PORTFOLIO &amp; CV · DHIU
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — PROJECTS, SKILLS, INTERESTS */}
        <div className="col-span-6 flex flex-col justify-between pl-8">
          {/* MAJOR PROJECTS */}
          <div>
            <div className="flex items-center gap-4">
              <h2
                className="whitespace-nowrap font-display text-[21px] font-extrabold tracking-[0.06em]"
                style={{ color: '#F2C94C' }}
              >
                MAJOR PROJECTS
              </h2>
              <div className="h-[1.5px] flex-1" style={{ backgroundColor: 'rgba(242,201,76,0.4)' }} />
            </div>

            <div className="mt-5 space-y-3">
              {MAJOR_PROJECTS.map((project) => {
                const Icon = project.icon;
                return (
                  <div key={project.name} className="flex items-center gap-3">
                    {/* Cyan node */}
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: '#4DD4E8',
                        boxShadow: '0 0 0 3px rgba(77,212,232,0.2)',
                      }}
                    />
                    <span
                      className="whitespace-nowrap text-[13.5px] font-bold tracking-[0.03em]"
                      style={{ color: '#F8FAFC' }}
                    >
                      {project.name}
                    </span>
                    {/* Straight crisp dashed connector */}
                    <div
                      className="h-0 flex-1"
                      style={{ borderBottom: '1.6px dashed rgba(242, 201, 76, 0.7)' }}
                    />
                    {/* Crisp rounded icon tile */}
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: project.bg,
                        border: `1.4px solid ${project.accent}55`,
                        color: project.accent,
                      }}
                    >
                      {project.customIcon === 'mosque' ? (
                        <MosqueBadgeIcon />
                      ) : Icon ? (
                        <Icon className="h-[18px] w-[18px]" style={{ color: project.accent }} />
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TECHNICAL SKILLS */}
          <div className="mt-6">
            <div className="flex items-center gap-4">
              <h2
                className="whitespace-nowrap font-display text-[21px] font-extrabold tracking-[0.06em]"
                style={{ color: '#F2C94C' }}
              >
                TECHNICAL SKILLS
              </h2>
              <div className="h-[1.5px] flex-1" style={{ backgroundColor: 'rgba(242,201,76,0.4)' }} />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-x-4 gap-y-5">
              {TECHNICAL_SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div key={skill.label} className="flex flex-col items-center">
                    <div className="relative flex h-[92px] w-[92px] items-center justify-center">
                      <svg viewBox="0 0 96 96" className="absolute inset-0 h-full w-full" aria-hidden="true">
                        <circle
                          cx="48"
                          cy="48"
                          r="43"
                          fill="#0E252E"
                          stroke="#1E4654"
                          strokeWidth="5"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r="43"
                          fill="none"
                          stroke={skill.arcColor}
                          strokeWidth="4.5"
                          strokeDasharray="195 75"
                          strokeLinecap="round"
                          transform="rotate(-90 48 48)"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r="36"
                          fill="none"
                          stroke="#4DD4E8"
                          strokeOpacity="0.28"
                          strokeWidth="1.2"
                        />
                      </svg>
                      <div className="relative z-10 flex flex-col items-center justify-center gap-1">
                        <Icon className="h-6 w-6" style={{ color: '#F1F5F9' }} />
                        <span
                          className="font-display text-[12px] font-extrabold tracking-[0.08em]"
                          style={{ color: '#F2C94C' }}
                        >
                          {skill.label}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTERESTS */}
          <div className="mt-6">
            <div className="flex items-center gap-4">
              <h2
                className="whitespace-nowrap font-display text-[21px] font-extrabold tracking-[0.06em]"
                style={{ color: '#F2C94C' }}
              >
                INTERESTS
              </h2>
              <div className="h-[1.5px] flex-1" style={{ backgroundColor: 'rgba(242,201,76,0.4)' }} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F2A33', border: '1px solid rgba(77,212,232,0.35)' }}>
                  <BookOpen className="h-[18px] w-[18px]" style={{ color: '#F2C94C' }} />
                </span>
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">READING</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F2A33', border: '1px solid rgba(77,212,232,0.35)' }}>
                  <Laptop className="h-[18px] w-[18px]" style={{ color: '#4DD4E8' }} />
                </span>
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">TECHNOLOGY</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F2A33', border: '1px solid rgba(77,212,232,0.35)' }}>
                  <Cpu className="h-[18px] w-[18px]" style={{ color: '#4DD4E8' }} />
                </span>
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">AI TOOLS</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F2A33', border: '1px solid rgba(242,201,76,0.35)' }}>
                  <IslamicStudiesIcon />
                </span>
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">ISLAMIC STUDIES</span>
              </div>

              <div className="flex items-center gap-3">
                <ArabicGlyphIcon />
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">ARABIC</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F2A33', border: '1px solid rgba(77,212,232,0.35)' }}>
                  <Users className="h-[18px] w-[18px]" style={{ color: '#F2C94C' }} />
                </span>
                <span className="text-[13.5px] font-bold tracking-[0.04em] text-[#F8FAFC]">COMMUNITY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom slim accent bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[5px]"
        style={{
          background: 'linear-gradient(90deg, #E5A923 0%, #F2C94C 48%, #4DD4E8 100%)',
        }}
      />
    </div>
  );
});
