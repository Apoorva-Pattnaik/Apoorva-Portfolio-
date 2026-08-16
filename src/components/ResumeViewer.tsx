import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { X, FileText, Download, ShieldCheck } from 'lucide-react';

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeViewer: React.FC<ResumeViewerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa-950/70 dark:bg-cocoa-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="w-full max-w-5xl bg-white dark:bg-cocoa-950 border border-cocoa-200 dark:border-cocoa-800 rounded-3xl shadow-2xl overflow-hidden glass-panel my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-amber-400 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cocoa-800 dark:text-amber-400 block">
                Official Document Viewer
              </span>
              <h3 className="text-lg font-bold font-display text-cocoa-950 dark:text-white">
                Apoorva Pattnaik — Curriculum Vitae
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`/${PERSONAL_INFO.cvPath}`}
              download
              className="px-3.5 py-1.5 rounded-xl bg-cocoa-800 hover:bg-cocoa-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-cocoa-400 hover:text-cocoa-950 dark:hover:text-white hover:bg-cocoa-100 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Top Info Banner */}
          <div className="bg-cocoa-50 dark:bg-cocoa-900/60 p-6 rounded-2xl border border-cocoa-200 dark:border-cocoa-800">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h4 className="text-xl font-bold font-display text-cocoa-950 dark:text-white">{PERSONAL_INFO.name}</h4>
                <p className="text-xs text-cocoa-800 dark:text-amber-400 font-mono font-bold">{PERSONAL_INFO.degree} • {PERSONAL_INFO.university}</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 text-xs font-mono border border-emerald-300 dark:border-emerald-500/30 flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CGPA 8.8 / 10 Verified</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-cocoa-800 dark:text-cocoa-300 pt-3 border-t border-cocoa-200 dark:border-cocoa-800 font-medium">
              <div>Email: <span className="text-cocoa-950 dark:text-white font-bold">{PERSONAL_INFO.email}</span></div>
              <div>Phone: <span className="text-cocoa-950 dark:text-white font-bold">{PERSONAL_INFO.phone}</span></div>
              <div>Location: <span className="text-cocoa-950 dark:text-white font-bold">{PERSONAL_INFO.location}</span></div>
            </div>
          </div>

          {/* Render PDF iframe or Document Preview */}
          <div className="bg-cocoa-100 dark:bg-cocoa-950 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 overflow-hidden h-[500px]">
            <iframe
              src={`/${PERSONAL_INFO.cvPath}#toolbar=0`}
              title="Apoorva Pattnaik CV"
              className="w-full h-full border-0"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 flex justify-between items-center">
          <span className="text-xs font-mono text-cocoa-700 dark:text-cocoa-400 font-medium">
            Centurion University of Technology and Management
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cocoa-100 dark:bg-cocoa-900 hover:bg-cocoa-200 text-cocoa-950 dark:text-white font-bold text-xs transition-colors"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
