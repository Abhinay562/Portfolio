import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import type { PortfolioConfig } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  config: PortfolioConfig;
  onClose: () => void;
}

export function ResumeModal({ isOpen, config, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadText = () => {
    const lines = [
      config.name.toUpperCase(),
      config.role,
      `${config.location} | ${config.contact.email}`,
      `GitHub: ${config.contact.github} | LinkedIn: ${config.contact.linkedin}`,
      '',
      'SUMMARY',
      config.bio,
      '',
      'TECHNICAL SKILLS',
      ...config.skillGroups.map(
        (group) =>
          `${group.title}: ${group.items.map((i) => `${i.name} (${i.focus})`).join(', ')}`,
      ),
      '',
      'PROJECTS',
      ...config.projects.flatMap((p) => [
        `${p.title} (${p.year})`,
        p.summary,
        `Impact: ${p.impact}`,
        `Tech Stack: ${p.stack.join(', ')}`,
        `GitHub: ${p.githubUrl}`,
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.name.toLowerCase().replace(/\s+/g, '_')}_resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B1120] text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-medium text-cyan-400">
              Recruiter Resume Preview
            </p>
            <h3
              id="resume-modal-title"
              className="mt-0.5 font-display text-lg font-semibold text-zinc-50"
            >
              {config.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-5 py-6 text-sm sm:px-7">
          <div className="border-b border-white/[0.08] pb-4">
            <p className="font-display text-xl font-semibold text-zinc-50">
              {config.name}
            </p>
            <p className="mt-1 text-xs font-medium text-cyan-400">
              {config.role}
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              {config.location} · {config.contact.email}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Profile Summary
            </h4>
            <p className="mt-2 leading-relaxed text-zinc-300">{config.bio}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Technical Stack
            </h4>
            <div className="mt-2.5 space-y-2">
              {config.skillGroups.map((group) => (
                <p key={group.id} className="text-zinc-300">
                  <span className="font-semibold text-zinc-100">
                    {group.title}:{' '}
                  </span>
                  {group.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Key Projects
            </h4>
            <div className="mt-3 space-y-4">
              {config.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-white/[0.08] bg-[#070B14] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display font-semibold text-zinc-100">
                      {proj.title}
                    </p>
                    <span className="font-mono text-xs text-zinc-400">
                      {proj.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {proj.summary}
                  </p>
                  <p className="mt-2 text-xs text-emerald-300">
                    Impact: {proj.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-7">
          <p className="text-xs text-zinc-400">
            Tip: Attach a custom PDF link anytime in Edit Mode.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#070B14] whitespace-nowrap shrink-0 transition-colors hover:bg-cyan-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
