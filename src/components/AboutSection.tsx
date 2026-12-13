import { useEffect, useState } from 'react';
import { BarChart3, Code2, Wrench } from 'lucide-react';
import type { SkillCategory } from '../data/portfolio';

interface AboutSectionProps {
  name: string;
  location: string;
  bio: string;
  avatarUrl: string;
  skillGroups: SkillCategory[];
  isEditMode?: boolean;
  onEditClick?: () => void;
}

const GROUP_ICONS = [BarChart3, Code2, Wrench];

export function AboutSection({
  name,
  location,
  bio,
  avatarUrl,
  skillGroups,
  isEditMode = false,
  onEditClick,
}: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        {/* Top Profile + Bio Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Circular Portrait Frame with cyan/emerald glowing border */}
            <div className="relative h-32 w-32 sm:h-36 sm:w-36 shrink-0 rounded-full p-1 bg-gradient-to-br from-cyan-400/70 via-emerald-400/35 to-white/10 shadow-[0_0_32px_rgba(6,182,212,0.22)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#0B1120]">
                {!imgError && avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={`Portrait of ${name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[40%_48%]"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121c33] to-[#070B14] font-display text-2xl font-semibold tracking-tight text-cyan-300"
                    aria-label={name}
                  >
                    {initials || 'CA'}
                  </div>
                )}
              </div>
            </div>

            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <p className="text-xs font-medium tracking-wide text-cyan-400">
                  About &amp; Capabilities
                </p>
                {isEditMode && onEditClick && (
                  <button
                    type="button"
                    onClick={onEditClick}
                    className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
                  >
                    Edit Skills &amp; Bio
                  </button>
                )}
              </div>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {name}
              </h2>
              <p className="mt-1.5 font-mono text-xs text-emerald-300">
                {location}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {bio}
              </p>
            </div>
          </div>
        </div>

        {/* Categorized Bento Cards for Technical Stack */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            const accentColor =
              idx === 1 ? 'text-emerald-400' : 'text-cyan-400';

            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#0c1324]/75 backdrop-blur-md p-6 transition-colors duration-200 hover:border-cyan-400/30"
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${accentColor}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-semibold tracking-tight text-zinc-50">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {group.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="font-medium text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400 whitespace-nowrap shrink-0">
                        {skill.focus}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
