import { useState } from 'react';
import { User } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { EDITORIAL_ASSETS } from '../data/assets';

interface ProfileFrameProps {
  className?: string;
  showCaption?: boolean;
}

/**
 * Portrait frame displaying Dilshad's photograph with crisp framing and subtle
 * bottom vignette integration into the obsidian and emerald-green portfolio theme.
 */
export function ProfileFrame({ className = '', showCaption = true }: ProfileFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(personalInfo.profilePhotoUrl) && !imgFailed;

  if (showPhoto) {
    return (
      <div
        className={`group relative overflow-hidden rounded-[28px] border border-emerald-500/35 bg-[#030705] shadow-[0_0_72px_-16px_rgba(16,185,129,0.48)] ${className}`}
      >
        {/* Venom emerald atmospheric rim glow behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(16,185,129,0.32),rgba(7,19,12,0.58)_54%,#030705_88%)]"
        />

        <img
          src={personalInfo.profilePhotoUrl as string}
          alt={`${personalInfo.name} — Islamic Student, Web Developer, and Digital Creator`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="relative z-10 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Subtle emerald edge sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[28px] ring-1 ring-inset ring-emerald-400/25"
        />

        {/* Sharp tactical L-corner brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-l-2 border-t-2 border-[#34D399]/75" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-r-2 border-t-2 border-[#34D399]/75" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-l-2 border-[#34D399]/75" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-r-2 border-[#34D399]/75" />

        {/* Deep obsidian-emerald bottom blend gradient for legible caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 sm:h-44 bg-gradient-to-t from-[#030705] via-[#030705]/78 to-transparent"
        />

        {showCaption && (
          <div className="absolute inset-x-0 bottom-0 z-30 px-5 pb-5 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
            <p className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
              {personalInfo.name}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#6EE7B7]">
              Darul Huda Islamic University · Palamu
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-emerald-900/55 bg-[#07130C] ${className}`}
    >
      <img
        src={EDITORIAL_ASSETS.islamicKnowledge}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover opacity-40 emerald-backdrop"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030705]/95 via-[#030705]/70 to-[#07130C]/50" />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-slate-600/60 bg-[#030705]/60 text-[#34D399]">
          <User className="h-9 w-9 stroke-[1.5]" />
        </div>
        <p className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {personalInfo.name}
        </p>
        <p className="mt-1.5 text-sm text-[#94A3B8]">Portrait Photo Placeholder</p>
      </div>
    </div>
  );
}
