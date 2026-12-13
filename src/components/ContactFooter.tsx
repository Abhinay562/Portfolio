import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { isValidHttpUrl } from './ProjectModal';

interface ContactFooterProps {
  name: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  isEditMode?: boolean;
  onEditClick?: () => void;
}

export function ContactFooter({
  name,
  email,
  github,
  linkedin,
  instagram,
  isEditMode = false,
  onEditClick,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let success = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: github },
    { label: 'LinkedIn', href: linkedin },
    { label: 'Instagram', href: instagram },
  ].filter((item) => isValidHttpUrl(item.href));

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-lg">
            <div className="flex items-center gap-3">
              <p className="text-xs font-medium tracking-wide text-cyan-400">
                Contact
              </p>
              {isEditMode && onEditClick && (
                <button
                  type="button"
                  onClick={onEditClick}
                  className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
                >
                  Edit Links
                </button>
              )}
            </div>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s connect and build with data.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to Data Analyst, Python Developer, and junior AI/ML
              engineering roles.
            </p>

            {/* Direct Email Copy & Mailto */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-[#070B14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 font-mono text-xs sm:text-sm text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
              >
                <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>{email}</span>
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? `${email} copied to clipboard` : ''}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-xs font-medium text-zinc-500">Social Profiles</p>
            <ul className="flex flex-wrap items-center gap-5 sm:gap-6">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-zinc-500"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {name}
          </p>
          <a
            href="#top"
            className="w-fit text-zinc-400 transition-colors duration-150 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
