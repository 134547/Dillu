import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  variant?: 'default' | 'featured';
}

export function ProjectCard({ project, onSelect, variant = 'default' }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-900/45 surface-glass transition-colors duration-200 hover:border-[#10B981]/65 ${
        variant === 'featured' ? 'lg:flex-row' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(380px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(52, 211, 153, 0.09), transparent 70%)',
        }}
      />

      <div
        className={`relative z-10 overflow-hidden ${
          variant === 'featured' ? 'aspect-[16/10] lg:aspect-auto lg:w-[46%]' : 'aspect-[16/10]'
        }`}
      >
        <ProjectPreviewFrame project={project} className="h-full w-full" />
      </div>

      <div
        className={`relative z-10 flex flex-1 flex-col p-5 sm:p-6 ${
          variant === 'featured' ? 'lg:p-8 justify-between' : ''
        }`}
      >
        <div>
          <p className="text-xs text-[#94A3B8]">
            <span className="tabular-nums text-[#34D399]">{project.projectNumber}</span>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              ·
            </span>
            <span>{project.categoryLabel}</span>
          </p>

          <h3
            className={`mt-3 font-display font-semibold tracking-tight text-[#F8FAFC] ${
              variant === 'featured' ? 'text-2xl' : 'text-xl'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] line-clamp-3">
            {project.description}
          </p>

          {project.technologies.length > 0 && (
            <p className="mt-4 text-xs text-slate-400">
              {project.technologies.join(' · ')}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 pt-4 border-t border-emerald-900/40">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#021208] hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className={`inline-flex min-h-[40px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              project.liveUrl
                ? 'border border-emerald-800/55 font-medium text-[#F8FAFC] hover:border-emerald-500/55 hover:bg-emerald-950/60'
                : 'bg-[#10B981] font-semibold text-[#021208] hover:bg-[#34D399]'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            <span>View Project Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
