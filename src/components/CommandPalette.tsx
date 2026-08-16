import React, { useState, useEffect } from 'react';
import { NavTab } from '../types';
import { PERSONAL_INFO, PROJECTS, CERTIFICATES, RESEARCH_PAPERS } from '../data/portfolioData';
import { 
  Search, 
  X, 
  BrainCircuit, 
  Code2, 
  Award, 
  FileText, 
  ExternalLink, 
  Mail, 
  Github, 
  Linkedin,
  ArrowRight
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: NavTab) => void;
  onOpenResume: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectCertificate: (certId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  setActiveTab,
  onOpenResume,
  onSelectProject,
  onSelectCertificate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredCertificates = CERTIFICATES.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.issuer.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredResearch = RESEARCH_PAPERS.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase()) ||
    r.domain.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-cocoa-950/70 dark:bg-cocoa-950/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl bg-white dark:bg-cocoa-950 border border-cocoa-200 dark:border-cocoa-800 rounded-2xl shadow-2xl overflow-hidden glass-panel">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-cocoa-200 dark:border-cocoa-800 bg-cocoa-50/90 dark:bg-cocoa-950/80">
          <Search className="w-5 h-5 text-cocoa-800 dark:text-amber-400 mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Type a command, search projects, IEEE papers, or credentials..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-cocoa-950 dark:text-white placeholder-cocoa-400 focus:outline-none font-sans font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 text-cocoa-400 hover:text-cocoa-950 dark:hover:text-white rounded-lg hover:bg-cocoa-100 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions Section */}
          {!query && (
            <div>
              <div className="text-[11px] font-semibold text-cocoa-700 dark:text-cocoa-400 uppercase tracking-wider px-3 mb-1 font-mono">
                Quick Navigation &amp; Actions
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setActiveTab('research');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cocoa-100 dark:hover:bg-cocoa-900/60 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-amber-400">
                      <BrainCircuit className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-300">
                        View IEEE 2026 Research Paper
                      </span>
                      <span className="block text-[11px] text-cocoa-700 dark:text-cocoa-400 font-medium">
                        GI Disease Image Classification on Raspberry Pi 5
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-cocoa-400 group-hover:text-chocolate-accent dark:group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                </button>

                <button
                  onClick={() => {
                    onOpenResume();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cocoa-100 dark:hover:bg-cocoa-900/60 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-400">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-300">
                        Open Official CV (PDF)
                      </span>
                      <span className="block text-[11px] text-cocoa-700 dark:text-cocoa-400 font-medium">
                        Centurion University CSE • CGPA 8.8
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-cocoa-400 group-hover:text-chocolate-accent dark:group-hover:text-amber-400 transition-all" />
                </button>
              </div>
            </div>
          )}

          {/* Research Results */}
          {filteredResearch.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-cocoa-700 dark:text-cocoa-400 uppercase tracking-wider px-3 mb-1 font-mono">
                IEEE Research
              </div>
              <div className="space-y-1">
                {filteredResearch.map((paper) => (
                  <button
                    key={paper.id}
                    onClick={() => {
                      setActiveTab('research');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cocoa-100 dark:hover:bg-cocoa-900/80 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-400">
                        <BrainCircuit className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-cocoa-950 dark:text-white">{paper.title}</span>
                        <span className="block text-[11px] text-cocoa-700 dark:text-cocoa-400 font-medium">{paper.conference} • {paper.domain}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-cocoa-700 dark:text-cocoa-400 uppercase tracking-wider px-3 mb-1 font-mono">
                Projects ({filteredProjects.length})
              </div>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onSelectProject(project.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cocoa-100 dark:hover:bg-cocoa-900/80 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-400">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-300">
                          {project.title}
                        </span>
                        <span className="block text-[11px] text-cocoa-700 dark:text-cocoa-400 font-medium">{project.subtitle}</span>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-300 font-mono font-bold">
                      {project.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Certificates Results */}
          {filteredCertificates.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-cocoa-700 dark:text-cocoa-400 uppercase tracking-wider px-3 mb-1 font-mono">
                Verified Credentials ({filteredCertificates.length})
              </div>
              <div className="space-y-1">
                {filteredCertificates.map((cert) => (
                  <button
                    key={cert.id}
                    onClick={() => {
                      onSelectCertificate(cert.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cocoa-100 dark:hover:bg-cocoa-900/80 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-amber-400">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-300">
                          {cert.title}
                        </span>
                        <span className="block text-[11px] text-cocoa-700 dark:text-cocoa-400 font-medium">{cert.issuer}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* External Social Links */}
          <div className="pt-2 border-t border-cocoa-200 dark:border-cocoa-800 grid grid-cols-3 gap-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900/60 hover:bg-cocoa-200 text-xs text-cocoa-900 dark:text-cocoa-200 font-bold transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-cocoa-500" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900/60 hover:bg-cocoa-200 text-xs text-cocoa-900 dark:text-cocoa-200 font-bold transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-cocoa-500" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center justify-center gap-2 p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900/60 hover:bg-cocoa-200 text-xs text-cocoa-900 dark:text-cocoa-200 font-bold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
