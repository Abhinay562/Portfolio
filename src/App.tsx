/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Pencil } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';
import {
  PortfolioEditorDrawer,
  type EditorTab,
} from './components/PortfolioEditorDrawer';
import {
  DEFAULT_PORTFOLIO_CONFIG,
  type PortfolioConfig,
} from './data/portfolio';

const STORAGE_KEY = 'abhinay_portfolio_config_v2';

function loadSavedConfig(): PortfolioConfig {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PortfolioConfig>;
    return {
      ...DEFAULT_PORTFOLIO_CONFIG,
      ...parsed,
      contact: {
        ...DEFAULT_PORTFOLIO_CONFIG.contact,
        ...(parsed.contact ?? {}),
      },
      snapshot: Array.isArray(parsed.snapshot)
        ? parsed.snapshot
        : DEFAULT_PORTFOLIO_CONFIG.snapshot,
      skillGroups: Array.isArray(parsed.skillGroups)
        ? parsed.skillGroups
        : DEFAULT_PORTFOLIO_CONFIG.skillGroups,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_PORTFOLIO_CONFIG.projects,
    };
  } catch {
    return DEFAULT_PORTFOLIO_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(() => loadSavedConfig());
  const [isEditMode, setIsEditMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [config]);

  const openEditorAt = (tab: EditorTab) => {
    setEditorTab(tab);
    setDrawerOpen(true);
  };

  const handleToggleEditMode = () => {
    const next = !isEditMode;
    setIsEditMode(next);
    setDrawerOpen(next);
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_PORTFOLIO_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070B14] text-zinc-100">
      <AmbientBackdrop />

      <Navbar
        name={config.name}
        resumeUrl={config.resumeUrl}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection
          name={config.name}
          role={config.role}
          bio={config.bio}
          resumeUrl={config.resumeUrl}
          snapshot={config.snapshot}
          isEditMode={isEditMode}
          onEditClick={() => openEditorAt('profile')}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
        <ProjectsSection
          projects={config.projects}
          isEditMode={isEditMode}
          onEditClick={() => openEditorAt('projects')}
        />
        <AboutSection
          name={config.name}
          location={config.location}
          bio={config.bio}
          avatarUrl={config.avatarUrl}
          skillGroups={config.skillGroups}
          isEditMode={isEditMode}
          onEditClick={() => openEditorAt('skills')}
        />
      </main>

      <ContactFooter
        name={config.name}
        email={config.contact.email}
        github={config.contact.github}
        linkedin={config.contact.linkedin}
        instagram={config.contact.instagram}
        isEditMode={isEditMode}
        onEditClick={() => openEditorAt('links')}
      />

      {/* Compact corner Edit Mode toggle */}
      <button
        type="button"
        onClick={handleToggleEditMode}
        aria-pressed={isEditMode}
        className={`fixed bottom-4 right-4 z-40 inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
          isEditMode
            ? 'border-cyan-400 bg-cyan-400 text-[#070B14]'
            : 'border-white/15 bg-[#0c1324] text-zinc-200 hover:border-cyan-400/50 hover:text-white'
        }`}
      >
        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isEditMode ? 'Editing On' : 'Edit Mode'}</span>
      </button>

      <ResumeModal
        isOpen={resumeModalOpen}
        config={config}
        onClose={() => setResumeModalOpen(false)}
      />

      <PortfolioEditorDrawer
        isOpen={drawerOpen}
        activeTab={editorTab}
        onTabChange={setEditorTab}
        config={config}
        onChange={setConfig}
        onReset={handleResetDefaults}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
