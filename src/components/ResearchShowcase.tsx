import React from 'react';
import { RESEARCH_PAPERS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  Award, 
  Cpu, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  Zap, 
  ShieldCheck,
  Activity
} from 'lucide-react';

export const ResearchShowcase: React.FC = () => {
  const paper = RESEARCH_PAPERS[0];

  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <Award className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
          <span>IEEE CONFERENCE 2026 AUTHOR</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Featured Research &amp; <span className="gradient-text-accent">Publications</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          Pioneering hardware-accelerated deep learning pipelines for low-cost, point-of-care medical diagnostics.
        </p>
      </div>

      {/* Main Research Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-cocoa-300 dark:border-cocoa-800 shadow-xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-cocoa-200 dark:border-cocoa-800 mb-8">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {paper.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-xs font-mono border border-cocoa-200 dark:border-cocoa-800 font-semibold">
              {paper.conference}
            </span>
            <span className="text-xs font-mono text-cocoa-700 dark:text-cocoa-400 font-medium">
              {paper.location} ({paper.year})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-bold">
              <Activity className="w-3.5 h-3.5" />
              Raspberry Pi 5 Acceleration
            </span>
          </div>
        </div>

        {/* Paper Title */}
        <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-cocoa-950 dark:text-white mb-4 leading-tight">
          {paper.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cocoa-700 dark:text-cocoa-400 mb-6 font-medium">
          <span>Authors:</span>
          {paper.authors.map((author, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 font-bold border border-cocoa-200 dark:border-transparent">
              {author} (Lead Researcher)
            </span>
          ))}
          <span className="text-cocoa-400">•</span>
          <span>Centurion University of Technology and Management</span>
        </div>

        {/* Abstract Box */}
        <div className="bg-cocoa-50/80 dark:bg-cocoa-950/70 p-6 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 mb-8">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cocoa-700 dark:text-cocoa-400 mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
            <span>Abstract &amp; Summary</span>
          </h4>
          <p className="text-cocoa-900 dark:text-cocoa-200 text-xs sm:text-sm leading-relaxed font-sans font-medium">
            {paper.abstract}
          </p>
        </div>

        {/* Key Innovations & System Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Key Innovations */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-cocoa-950 dark:text-white flex items-center gap-2 font-display">
              <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Key Technical Innovations</span>
            </h4>
            <div className="space-y-2.5">
              {paper.keyInnovations.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800">
                  <CheckCircle2 className="w-4 h-4 text-chocolate-accent dark:text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-cocoa-900 dark:text-cocoa-200 font-medium leading-normal">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hardware & Software Stack */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-cocoa-950 dark:text-white flex items-center gap-2 font-display">
              <Cpu className="w-4 h-4 text-cocoa-800 dark:text-cocoa-300" />
              <span>Hardware-Software Co-Design Stack</span>
            </h4>
            
            <div className="glass-panel p-4 rounded-2xl space-y-3">
              <div>
                <span className="text-[11px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-1.5 font-bold">HARDWARE PLATFORM</span>
                <div className="flex flex-wrap gap-2">
                  {paper.hardwareUsed.map((h, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 text-xs font-mono border border-emerald-300 dark:border-emerald-500/30 font-bold">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-1.5 font-bold">SOFTWARE &amp; FRAMEWORKS</span>
                <div className="flex flex-wrap gap-2">
                  {paper.techStack.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-xs font-mono border border-cocoa-200 dark:border-cocoa-800 font-bold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-1 font-bold">PUBLICATION VENUE</span>
                <p className="text-xs text-cocoa-950 dark:text-cocoa-200 font-bold">
                  IEEE Conference 2026, Pune • Peer Reviewed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Paper Footer Action */}
        <div className="pt-6 border-t border-cocoa-200 dark:border-cocoa-800 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-cocoa-700 dark:text-cocoa-400 font-medium">
            Research Domain: <span className="text-cocoa-950 dark:text-white font-bold">{paper.domain}</span>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-cocoa-800 hover:bg-cocoa-700 text-white font-semibold text-xs shadow-lg shadow-cocoa-800/25 transition-all flex items-center gap-2"
          >
            <span>Access Repository / Code</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
