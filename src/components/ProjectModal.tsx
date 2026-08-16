import React from 'react';
import { Project } from '../types';
import { 
  X, 
  Github, 
  CheckCircle2, 
  Award, 
  Code2 
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa-950/70 dark:bg-cocoa-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="w-full max-w-4xl bg-white dark:bg-cocoa-950 border border-cocoa-200 dark:border-cocoa-800 rounded-3xl shadow-2xl overflow-hidden glass-panel my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 sticky top-0 z-10">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-chocolate-accent dark:text-amber-400 block mb-1">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-cocoa-950 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-cocoa-400 hover:text-cocoa-950 dark:hover:text-white hover:bg-cocoa-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Subtitle & Impact */}
          <div>
            <p className="text-sm font-bold text-cocoa-800 dark:text-amber-300 mb-2 font-mono">
              {project.subtitle}
            </p>
            <p className="text-cocoa-900 dark:text-cocoa-200 text-sm leading-relaxed font-medium">
              {project.longDescription}
            </p>
          </div>

          {/* Metrics Grid */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="bg-cocoa-50 dark:bg-cocoa-900/60 p-3 rounded-xl border border-cocoa-200 dark:border-cocoa-800 text-center">
                  <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-0.5 font-bold">{m.label}</span>
                  <span className="text-sm font-bold text-cocoa-950 dark:text-white font-display">{m.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Key Features */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-cocoa-900 dark:text-cocoa-200 uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Core Architectural Highlights</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-cocoa-50 dark:bg-cocoa-900/50 border border-cocoa-200 dark:border-cocoa-800 text-xs text-cocoa-900 dark:text-cocoa-200 font-medium flex items-start gap-2">
                  <span className="text-chocolate-accent dark:text-amber-400 font-bold">•</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware & Tech Stack Tags */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-cocoa-900 dark:text-cocoa-200 uppercase tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
              <span>Technologies &amp; Libraries</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t, idx) => (
                <span key={idx} className="px-3 py-1 rounded-full bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-xs font-mono border border-cocoa-200 dark:border-cocoa-800 font-bold">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Conference Tag if available */}
          {project.conference && (
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-300 flex items-center gap-3 font-medium">
              <Award className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" />
              <div>
                <span className="font-bold block">Academic Publication Venue</span>
                <span>{project.conference}</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 flex justify-end gap-3 sticky bottom-0 z-10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-cocoa-100 dark:bg-cocoa-900 hover:bg-cocoa-200 dark:hover:bg-cocoa-800 text-cocoa-950 dark:text-white font-bold text-xs transition-colors flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>View Repository</span>
            </a>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cocoa-800 hover:bg-cocoa-700 text-white font-bold text-xs transition-colors shadow-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
