import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/projects';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-emerald-900/45 bg-[#07130C] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#030705]/80 border border-emerald-800/55 text-[#F8FAFC] hover:border-[#34D399] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-emerald-900/45">
              <ProjectPreviewFrame project={project} className="h-full w-full" />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs text-[#94A3B8]">
                  <span className="tabular-nums text-[#34D399]">
                    Project {project.projectNumber}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span>{project.categoryLabel}</span>
                </p>
                <h2
                  id="project-detail-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                {project.description}
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-emerald-900/45 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">Project Purpose</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {project.purpose}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">My Contribution</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="border-t border-emerald-900/45 pt-6">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">Project Highlights</h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#94A3B8]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#34D399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.technologies.length > 0 && (
                <div className="border-t border-emerald-900/45 pt-6">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    Relevant Areas
                  </h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-emerald-900/45 pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="text-xs text-slate-400">
                    No public link is currently published for this project.
                  </p>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:bg-emerald-950/60 transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
