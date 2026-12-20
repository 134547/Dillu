import { Award, BookOpen, Eye, Trophy } from 'lucide-react';
import type { AwardItem } from '../data/achievements';

interface AwardCardProps {
  award: AwardItem;
  onPreview?: (award: AwardItem) => void;
}

export function AwardCard({ award, onPreview }: AwardCardProps) {
  const Icon =
    award.id === 'team-leader-award'
      ? Trophy
      : award.id === 'best-leader-award'
        ? Award
        : BookOpen;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-emerald-900/45 bg-[#07130C]/70 p-6 transition-colors duration-200 hover:border-[#10B981]/60">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-800/50 bg-[#030705]/70 text-[#34D399]">
            <Icon className="h-5 w-5" />
          </div>
          <span className="tabular-nums text-xs text-slate-500">{award.number}</span>
        </div>

        <p className="mt-5 text-xs text-[#94A3B8]">
          {award.category}
          {award.date && (
            <>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="tabular-nums">{award.date}</span>
            </>
          )}
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {award.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {award.description}
        </p>

        {award.issuer && (
          <p className="mt-3 text-xs text-slate-400">Issued by {award.issuer}</p>
        )}
      </div>

      <div className="mt-6 border-t border-emerald-900/40 pt-4">
        {award.certificateImage ? (
          <button
            type="button"
            onClick={() => onPreview?.(award)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Eye className="h-4 w-4" />
            <span>View Certificate</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onPreview?.(award)}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Certificate upload placeholder</span>
          </button>
        )}
      </div>
    </article>
  );
}
