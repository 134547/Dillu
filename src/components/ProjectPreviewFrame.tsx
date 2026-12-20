import { useState } from 'react';
import {
  BookOpen,
  Building2,
  CalendarRange,
  MessageSquare,
  PlaySquare,
  Sparkles,
  LayoutGrid,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectPreviewFrameProps {
  project: ProjectItem;
  className?: string;
}

const MOTIF_CONFIG: Record<
  ProjectItem['motif'],
  { gradient: string; accent: string; label: string; Icon: typeof Building2 }
> = {
  school: {
    gradient: 'from-[#072617] via-[#07130C] to-[#030705]',
    accent: 'text-[#34D399]',
    label: 'School & Storefront Platform',
    Icon: Building2,
  },
  madrasa: {
    gradient: 'from-[#082419] via-[#07130C] to-[#030705]',
    accent: 'text-[#6EE7B7]',
    label: 'Institutional Portal',
    Icon: BookOpen,
  },
  video: {
    gradient: 'from-[#09291B] via-[#07130C] to-[#030705]',
    accent: 'text-[#34D399]',
    label: 'Video Platform',
    Icon: PlaySquare,
  },
  chat: {
    gradient: 'from-[#07231A] via-[#07130C] to-[#030705]',
    accent: 'text-[#6EE7B7]',
    label: 'Communication Web App',
    Icon: MessageSquare,
  },
  ai: {
    gradient: 'from-[#0A2E1D] via-[#07130C] to-[#030705]',
    accent: 'text-[#34D399]',
    label: 'AI Web Workspace',
    Icon: Sparkles,
  },
  program: {
    gradient: 'from-[#062216] via-[#07130C] to-[#030705]',
    accent: 'text-[#6EE7B7]',
    label: 'Program Management',
    Icon: CalendarRange,
  },
  portal: {
    gradient: 'from-[#07271A] via-[#07130C] to-[#030705]',
    accent: 'text-[#34D399]',
    label: 'Education ERP Portal',
    Icon: LayoutGrid,
  },
};

/**
 * Renders the project's actual uploaded screenshot if provided,
 * otherwise renders a clean, distinct, honestly labeled screenshot placeholder slot.
 */
export function ProjectPreviewFrame({ project, className = '' }: ProjectPreviewFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const config = MOTIF_CONFIG[project.motif];
  const Icon = config.Icon;

  if (project.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#07130C] ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${config.gradient} architectural-grid ${className}`}
    >
      {/* Subtle geometric corner accents — never pretending to be a real UI screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#10B981]/15 blur-2xl"
      />
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="tabular-nums font-medium">Project {project.projectNumber}</span>
          <span>Screenshot Slot</span>
        </div>

        <div className="my-auto py-4">
          <div
            className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-800/45 bg-[#030705]/60 ${config.accent}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <p className="font-display text-lg font-semibold leading-snug text-[#F8FAFC] line-clamp-2">
            {project.title}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{config.label}</p>
        </div>

        <p className="text-[11px] text-slate-500">
          Replace with real screenshot in projects.ts
        </p>
      </div>
    </div>
  );
}
