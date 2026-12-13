import { ArrowDownRight, Download } from 'lucide-react';
import type { SnapshotItem } from '../data/portfolio';
import { isValidHttpUrl } from './ProjectModal';
import { SculptureCanvas } from './SculptureCanvas';

interface HeroSectionProps {
  name: string;
  role: string;
  bio: string;
  resumeUrl: string;
  snapshot: SnapshotItem[];
  isEditMode?: boolean;
  onEditClick?: () => void;
  onOpenResumeModal: () => void;
}

export function HeroSection({
  name,
  role,
  bio,
  resumeUrl,
  snapshot,
  isEditMode = false,
  onEditClick,
  onOpenResumeModal,
}: HeroSectionProps) {
  const hasExternalResume = isValidHttpUrl(resumeUrl);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden"
    >
      {/* Full-viewport 3D Data Analytics Cluster backdrop; touch-action: pan-y keeps vertical scrolling seamless */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-90 sm:opacity-100"
        aria-hidden="true"
      >
        <SculptureCanvas preset="analytics-cluster" offsetRightOnDesktop />
      </div>

      {/* Subtle directional legibility scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#070B14]/94 via-[#070B14]/72 to-transparent sm:via-[#070B14]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#070B14] to-transparent"
        aria-hidden="true"
      />

      {/* Semantic DOM Hero Intro */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-cyan-400">
              {role}
            </p>
            {isEditMode && onEditClick && (
              <button
                type="button"
                onClick={onEditClick}
                className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
              >
                Edit Intro &amp; Resume
              </button>
            )}
          </div>

          <h1
            className="mt-4 font-display text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            {name}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
            {bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-semibold text-[#070B14] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-cyan-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {hasExternalResume ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-400/45 bg-cyan-400/15 px-5 py-3 text-sm font-semibold text-cyan-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-400 hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-400/45 bg-cyan-400/15 px-5 py-3 text-sm font-semibold text-cyan-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-400 hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Glassmorphism Recruiter Snapshot Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {snapshot.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="rounded-xl border border-white/[0.1] bg-[#0c1324]/75 backdrop-blur-md px-4 py-3.5 transition-colors duration-150 hover:border-cyan-400/35"
            >
              <p className="font-mono text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                {item.label}
              </p>
              <p
                className={`mt-1.5 text-sm font-medium leading-snug ${
                  idx === 3 ? 'text-emerald-300' : 'text-zinc-100'
                }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
