import { useState } from 'react';
import { ArrowUpRight, Eye, Github, TrendingUp } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { isValidHttpUrl, ProjectModal } from './ProjectModal';

function ProjectCard({
  project,
  onOpenModal,
}: {
  project: ProjectItem;
  onOpenModal: (project: ProjectItem, tab: 'overview' | 'interactive') => void;
}) {
  const hasLiveUrl = isValidHttpUrl(project.liveUrl);
  const hasGithubUrl = isValidHttpUrl(project.githubUrl);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c1324]/75 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_0_32px_rgba(6,182,212,0.12)]">
      {/* Clickable preview thumbnail */}
      <button
        type="button"
        onClick={() => onOpenModal(project, 'overview')}
        aria-label={`Preview ${project.title}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
      >
        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
          <ProjectArtwork theme={project.visualTheme} title={project.title} />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1324]/85 via-transparent to-transparent"
          aria-hidden="true"
        />
      </button>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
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

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-100">
            <button
              type="button"
              onClick={() => onOpenModal(project, 'overview')}
              className="text-left transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
            {project.summary}
          </p>

          {/* Highlighted Key Outcome / Impact Callout */}
          {project.impact && (
            <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Key Outcome / Impact</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                {project.impact}
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={() => onOpenModal(project, 'overview')}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-[#070B14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview</span>
            </button>

            {hasGithubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <span className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 text-xs text-zinc-500 whitespace-nowrap shrink-0">
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.githubUrl || 'Coming Soon'}</span>
              </span>
            )}

            {hasLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex min-h-10 items-center gap-1 px-2 py-2 text-xs font-medium text-cyan-400 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="ml-auto text-xs text-zinc-500 whitespace-nowrap shrink-0">
                Live: {project.liveUrl || 'Coming Soon'}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isEditMode?: boolean;
  onEditClick?: () => void;
}

export function ProjectsSection({
  projects,
  isEditMode = false,
  onEditClick,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [modalTab, setModalTab] = useState<'overview' | 'interactive'>(
    'overview',
  );

  const handleOpenModal = (
    project: ProjectItem,
    tab: 'overview' | 'interactive',
  ) => {
    setModalTab(tab);
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-3">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              Selected Projects
            </p>
            {isEditMode && onEditClick && (
              <button
                type="button"
                onClick={onEditClick}
                className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
              >
                Edit Projects
              </button>
            )}
          </div>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Applied Data, Vision &amp; ML Builds
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          Practical engineering projects spanning computer vision automation,
          assistive deep learning, and IoT machine learning telemetry.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        initialTab={modalTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
