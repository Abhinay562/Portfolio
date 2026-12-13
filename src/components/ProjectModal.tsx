import { useEffect, useState } from 'react';
import { ArrowUpRight, Box, Eye, Github, TrendingUp, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { SculptureCanvas } from './SculptureCanvas';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: 'overview' | 'interactive';
  onClose: () => void;
}

export function isValidHttpUrl(value: string): boolean {
  return /^https?:\/\/.+/i.test(value.trim());
}

export function ProjectModal({
  project,
  initialTab = 'overview',
  onClose,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive'>(
    initialTab,
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveUrl = isValidHttpUrl(project.liveUrl);
  const hasGithubUrl = isValidHttpUrl(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B1120] text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-mono tabular-nums text-cyan-400">
                {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-zinc-300 transition-colors duration-150 hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Project preview mode"
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#070B14] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  activeTab === 'overview'
                    ? 'bg-zinc-100 text-[#070B14]'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Architecture Diagram</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'interactive'}
                onClick={() => setActiveTab('interactive')}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  activeTab === 'interactive'
                    ? 'bg-zinc-100 text-[#070B14]'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D Concept View</span>
              </button>
            </div>

            {activeTab === 'interactive' && (
              <span className="text-xs text-zinc-400">
                Drag to orbit 3D cluster
              </span>
            )}
          </div>

          {/* Media Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070B14]">
            {activeTab === 'overview' ? (
              <ProjectArtwork theme={project.visualTheme} title={project.title} />
            ) : (
              <SculptureCanvas preset={project.demoMode} interactiveOrbit />
            )}
          </div>

          {/* Key Outcome / Impact */}
          {project.impact && (
            <div className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <TrendingUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Key Outcome / Impact</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                {project.impact}
              </p>
            </div>
          )}

          {/* Metrics Row */}
          {project.metrics.length > 0 && (
            <div className="mt-5 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-xs text-zinc-400">{metric.label}</p>
                  <p className="mt-1 font-mono text-xs font-medium text-zinc-100 sm:text-sm">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Description & Highlights */}
          <div className="mt-5 space-y-4">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.summary}
            </p>
            {project.architecture && (
              <p className="text-sm leading-relaxed text-zinc-400">
                {project.architecture}
              </p>
            )}

            {project.highlights.length > 0 && (
              <ul className="space-y-2 pt-1 text-sm text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stack */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300 whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-7">
          <div className="text-xs text-zinc-400">
            {!hasLiveUrl && (
              <span>Live deployment: {project.liveUrl || 'Coming Soon'}</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasGithubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            ) : (
              <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/[0.08] px-4 py-2 text-xs text-zinc-500 whitespace-nowrap shrink-0">
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub: {project.githubUrl || 'Coming Soon'}</span>
              </span>
            )}

            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-semibold text-[#070B14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
