import { Download } from 'lucide-react';
import { isValidHttpUrl } from './ProjectModal';

interface NavbarProps {
  name: string;
  resumeUrl: string;
  onOpenResumeModal: () => void;
}

export function Navbar({ name, resumeUrl, onOpenResumeModal }: NavbarProps) {
  const hasExternalResume = isValidHttpUrl(resumeUrl);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070B14]/95 border-b border-white/[0.08]">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-xs sm:text-base font-semibold tracking-tight text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          {name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 sm:gap-7 text-[11px] sm:text-sm font-medium text-zinc-400"
        >
          <a
            href="#projects"
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-cyan-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Projects
          </a>
          <a
            href="#about"
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-cyan-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            About
          </a>
          <a
            href="#contact"
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-cyan-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Contact
          </a>
        </nav>

        <div className="shrink-0">
          {hasExternalResume ? (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-cyan-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-400 hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-cyan-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-400 hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
