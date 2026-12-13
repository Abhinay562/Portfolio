import { useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type { PortfolioConfig, ProjectItem } from '../data/portfolio';

export type EditorTab = 'profile' | 'skills' | 'projects' | 'links';

interface PortfolioEditorDrawerProps {
  isOpen: boolean;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  config: PortfolioConfig;
  onChange: (next: PortfolioConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function PortfolioEditorDrawer({
  isOpen,
  activeTab,
  onTabChange,
  config,
  onChange,
  onReset,
  onClose,
}: PortfolioEditorDrawerProps) {
  const [newSkillNames, setNewSkillNames] = useState<Record<string, string>>({});
  const [newSkillFocus, setNewSkillFocus] = useState<Record<string, string>>({});
  const [copiedConfig, setCopiedConfig] = useState(false);

  if (!isOpen) return null;

  const updateProfileField = <K extends keyof PortfolioConfig>(
    key: K,
    value: PortfolioConfig[K],
  ) => {
    onChange({ ...config, [key]: value });
  };

  const updateContactField = (
    key: keyof PortfolioConfig['contact'],
    value: string,
  ) => {
    onChange({
      ...config,
      contact: { ...config.contact, [key]: value },
    });
  };

  const updateSnapshotItem = (
    index: number,
    field: 'label' | 'value',
    val: string,
  ) => {
    const nextSnapshot = config.snapshot.map((item, idx) =>
      idx === index ? { ...item, [field]: val } : item,
    );
    updateProfileField('snapshot', nextSnapshot);
  };

  const handleAddSkillToGroup = (groupId: string) => {
    const name = (newSkillNames[groupId] || '').trim();
    const focus = (newSkillFocus[groupId] || '').trim() || 'Applied';
    if (!name) return;

    const nextGroups = config.skillGroups.map((group) => {
      if (group.id !== groupId) return group;
      if (group.items.some((i) => i.name.toLowerCase() === name.toLowerCase())) {
        return group;
      }
      return {
        ...group,
        items: [...group.items, { name, focus }],
      };
    });

    updateProfileField('skillGroups', nextGroups);
    setNewSkillNames((prev) => ({ ...prev, [groupId]: '' }));
    setNewSkillFocus((prev) => ({ ...prev, [groupId]: '' }));
  };

  const handleRemoveSkillFromGroup = (groupId: string, skillName: string) => {
    const nextGroups = config.skillGroups.map((group) =>
      group.id === groupId
        ? {
            ...group,
            items: group.items.filter((i) => i.name !== skillName),
          }
        : group,
    );
    updateProfileField('skillGroups', nextGroups);
  };

  const updateSkillItem = (
    groupId: string,
    skillIndex: number,
    field: 'name' | 'focus',
    val: string,
  ) => {
    const nextGroups = config.skillGroups.map((group) => {
      if (group.id !== groupId) return group;
      return {
        ...group,
        items: group.items.map((item, idx) =>
          idx === skillIndex ? { ...item, [field]: val } : item,
        ),
      };
    });
    updateProfileField('skillGroups', nextGroups);
  };

  const updateProject = (index: number, patch: Partial<ProjectItem>) => {
    const nextProjects = config.projects.map((proj, idx) =>
      idx === index ? { ...proj, ...patch } : proj,
    );
    updateProfileField('projects', nextProjects);
  };

  const handleAddProject = () => {
    const nextIndex = String(config.projects.length + 1).padStart(2, '0');
    const newProject: ProjectItem = {
      id: `project-${Date.now()}`,
      index: nextIndex,
      title: 'New Data Analytics Project',
      category: 'Data Analytics · Python',
      year: 'Personal Project',
      summary: 'Brief description of what this project does and the problem it solves.',
      impact: 'Quantifiable outcome or engineering impact.',
      architecture: '',
      highlights: [],
      stack: ['Python', 'SQL'],
      visualTheme: 'custom',
      demoMode: 'analytics-cluster',
      liveUrl: 'Coming Soon',
      githubUrl: 'Coming Soon',
      metrics: [],
    };
    updateProfileField('projects', [...config.projects, newProject]);
  };

  const handleRemoveProject = (index: number) => {
    const nextProjects = config.projects
      .filter((_, idx) => idx !== index)
      .map((proj, idx) => ({
        ...proj,
        index: String(idx + 1).padStart(2, '0'),
      }));
    updateProfileField('projects', nextProjects);
  };

  const handleCopyConfig = async () => {
    const serialized = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(serialized);
      setCopiedConfig(true);
      window.setTimeout(() => setCopiedConfig(false), 2000);
    } catch {
      setCopiedConfig(false);
    }
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'profile', label: 'Profile' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'links', label: 'Links' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-label="Edit portfolio details"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/[0.1] bg-[#0B1120] text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 className="font-display text-base font-semibold text-zinc-50">
              Edit Portfolio
            </h2>
            <p className="text-xs text-zinc-400">
              Changes save automatically in this browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1 border-b border-white/[0.08] bg-[#070B14] px-5 py-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-zinc-100 text-[#070B14]'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Drawer Form Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {activeTab === 'profile' && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={config.name}
                  onChange={(e) => updateProfileField('name', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 text-sm text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Role / Tagline
                </label>
                <input
                  type="text"
                  value={config.role}
                  onChange={(e) => updateProfileField('role', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 text-sm text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Location
                </label>
                <input
                  type="text"
                  value={config.location}
                  onChange={(e) =>
                    updateProfileField('location', e.target.value)
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 text-sm text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Resume PDF / Drive URL (Optional)
                </label>
                <input
                  type="text"
                  value={config.resumeUrl}
                  onChange={(e) =>
                    updateProfileField('resumeUrl', e.target.value)
                  }
                  placeholder="Leave blank to use built-in Resume Viewer"
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Profile Photo URL
                </label>
                <input
                  type="text"
                  value={config.avatarUrl}
                  onChange={(e) =>
                    updateProfileField('avatarUrl', e.target.value)
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Short Bio
                </label>
                <textarea
                  rows={4}
                  value={config.bio}
                  onChange={(e) => updateProfileField('bio', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 text-sm leading-relaxed text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {/* Recruiter Snapshot Strip Editor */}
              <div className="border-t border-white/[0.08] pt-4">
                <p className="text-xs font-semibold text-cyan-400">
                  Recruiter Snapshot Cards
                </p>
                <div className="mt-3 space-y-2.5">
                  {config.snapshot.map((snap, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-5 gap-2 rounded-lg border border-white/[0.08] bg-[#070B14] p-2.5"
                    >
                      <input
                        type="text"
                        value={snap.label}
                        onChange={(e) =>
                          updateSnapshotItem(idx, 'label', e.target.value)
                        }
                        aria-label={`Snapshot ${idx + 1} label`}
                        className="col-span-2 rounded border border-white/10 bg-[#0B1120] px-2 py-1 text-xs text-zinc-300 focus:border-cyan-400 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={snap.value}
                        onChange={(e) =>
                          updateSnapshotItem(idx, 'value', e.target.value)
                        }
                        aria-label={`Snapshot ${idx + 1} value`}
                        className="col-span-3 rounded border border-white/10 bg-[#0B1120] px-2 py-1 text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {config.skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="space-y-3 rounded-xl border border-white/[0.08] bg-[#070B14] p-4"
                >
                  <p className="font-display text-sm font-semibold text-cyan-300">
                    {group.title}
                  </p>

                  <div className="space-y-2">
                    {group.items.map((skill, sIdx) => (
                      <div key={`${group.id}-${sIdx}`} className="flex gap-2">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) =>
                            updateSkillItem(
                              group.id,
                              sIdx,
                              'name',
                              e.target.value,
                            )
                          }
                          aria-label="Skill name"
                          className="w-1/2 rounded border border-white/10 bg-[#0B1120] px-2.5 py-1.5 text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={skill.focus}
                          onChange={(e) =>
                            updateSkillItem(
                              group.id,
                              sIdx,
                              'focus',
                              e.target.value,
                            )
                          }
                          aria-label="Skill focus"
                          className="w-1/2 rounded border border-white/10 bg-[#0B1120] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 focus:border-cyan-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveSkillFromGroup(group.id, skill.name)
                          }
                          aria-label={`Remove ${skill.name}`}
                          className="shrink-0 text-zinc-500 hover:text-rose-400"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={newSkillNames[group.id] || ''}
                      onChange={(e) =>
                        setNewSkillNames((prev) => ({
                          ...prev,
                          [group.id]: e.target.value,
                        }))
                      }
                      placeholder="New skill"
                      className="w-1/2 rounded border border-white/10 bg-[#0B1120] px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newSkillFocus[group.id] || ''}
                      onChange={(e) =>
                        setNewSkillFocus((prev) => ({
                          ...prev,
                          [group.id]: e.target.value,
                        }))
                      }
                      placeholder="Focus tag"
                      className="w-1/2 rounded border border-white/10 bg-[#0B1120] px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSkillToGroup(group.id)}
                      aria-label={`Add skill to ${group.title}`}
                      className="inline-flex shrink-0 items-center rounded bg-zinc-100 px-2.5 py-1.5 text-xs font-semibold text-[#070B14] hover:bg-cyan-300"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              {config.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className="space-y-3 rounded-xl border border-white/[0.08] bg-[#070B14] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-cyan-400">
                      Project {project.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveProject(idx)}
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] text-zinc-400">
                      Title
                    </label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) =>
                        updateProject(idx, { title: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-white/10 bg-[#0B1120] px-2.5 py-1.5 text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-zinc-400">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={project.summary}
                      onChange={(e) =>
                        updateProject(idx, { summary: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-white/10 bg-[#0B1120] px-2.5 py-1.5 text-xs leading-relaxed text-zinc-100 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-emerald-300">
                      Key Outcome / Impact
                    </label>
                    <textarea
                      rows={2}
                      value={project.impact}
                      onChange={(e) =>
                        updateProject(idx, { impact: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-emerald-400/25 bg-[#0B1120] px-2.5 py-1.5 text-xs leading-relaxed text-zinc-100 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-zinc-400">
                      Tech Stack (comma separated)
                    </label>
                    <input
                      type="text"
                      value={project.stack.join(', ')}
                      onChange={(e) =>
                        updateProject(idx, {
                          stack: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-1 w-full rounded-md border border-white/10 bg-[#0B1120] px-2.5 py-1.5 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] text-zinc-400">
                        Live Link
                      </label>
                      <input
                        type="text"
                        value={project.liveUrl}
                        onChange={(e) =>
                          updateProject(idx, { liveUrl: e.target.value })
                        }
                        className="mt-1 w-full rounded-md border border-white/10 bg-[#0B1120] px-2.5 py-1.5 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-zinc-400">
                        GitHub Link
                      </label>
                      <input
                        type="text"
                        value={project.githubUrl}
                        onChange={(e) =>
                          updateProject(idx, { githubUrl: e.target.value })
                        }
                        className="mt-1 w-full rounded-md border border-white/10 bg-[#0B1120] px-2.5 py-1.5 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddProject}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Project</span>
              </button>
            </div>
          )}

          {activeTab === 'links' && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={config.contact.email}
                  onChange={(e) => updateContactField('email', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={config.contact.github}
                  onChange={(e) => updateContactField('github', e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={config.contact.linkedin}
                  onChange={(e) =>
                    updateContactField('linkedin', e.target.value)
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Instagram Profile URL (Optional)
                </label>
                <input
                  type="url"
                  value={config.contact.instagram}
                  onChange={(e) =>
                    updateContactField('instagram', e.target.value)
                  }
                  placeholder="https://instagram.com/yourhandle"
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#070B14] px-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-5 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleCopyConfig}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-[#070B14] transition-colors hover:bg-cyan-300"
          >
            {copiedConfig ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied JSON</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Config</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
