import React, { useState, useEffect } from 'react';
import { NavTab, Project, Certificate } from './types';
import { PROJECTS, CERTIFICATES } from './data/portfolioData';
import {
  NeuralCanvas,
  Navbar,
  CommandPalette,
  Hero,
  About,
  ResearchShowcase,
  Projects,
  ProjectModal,
  CertificatesVault,
  CertificateModal,
  SkillsMatrix,
  ExperienceTimeline,
  ResumeViewer,
  ContactTerminal
} from './components';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('hero');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  // Synchronize HTML element class with dark mode state
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSelectProjectById = (id: string) => {
    const proj = PROJECTS.find((p) => p.id === id);
    if (proj) setSelectedProject(proj);
  };

  const handleSelectCertificateById = (id: string) => {
    const cert = CERTIFICATES.find((c) => c.id === id);
    if (cert) setSelectedCertificate(cert);
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen relative text-cocoa-900 dark:text-cocoa-100 bg-[#FDFBF7] dark:bg-[#1A0E08] selection:bg-amber-700 selection:text-white transition-colors duration-300 w-full overflow-x-hidden">
      {/* Background Neural Particle Canvas */}
      <NeuralCanvas />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* Main Multi-Page View Container */}
      <main className="relative z-10 w-full pt-20 sm:pt-24 pb-8 sm:pb-12">
        {activeTab === 'hero' && (
          <Hero
            setActiveTab={setActiveTab}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        )}

        {activeTab === 'about' && <About />}

        {activeTab === 'research' && <ResearchShowcase />}

        {activeTab === 'projects' && (
          <Projects onSelectProject={handleSelectProjectById} />
        )}

        {activeTab === 'certificates' && (
          <CertificatesVault onSelectCertificate={handleSelectCertificateById} />
        )}

        {activeTab === 'skills' && <SkillsMatrix />}

        {activeTab === 'experience' && <ExperienceTimeline />}

        {activeTab === 'contact' && <ContactTerminal />}
      </main>

      {/* Interactive Modals */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        setActiveTab={setActiveTab}
        onOpenResume={() => setIsResumeOpen(true)}
        onSelectProject={handleSelectProjectById}
        onSelectCertificate={handleSelectCertificateById}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <ResumeViewer
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
