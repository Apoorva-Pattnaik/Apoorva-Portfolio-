import React from 'react';
import { NavTab } from '../types';
import { 
  BrainCircuit, 
  Code2, 
  Award, 
  FileText, 
  ArrowRight, 
  Cpu, 
  GraduationCap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ setActiveTab, onOpenResume }) => {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-12 overflow-hidden w-full">
      <div className="w-full max-w-[1500px] mx-auto relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 text-left space-y-5 sm:space-y-6">
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full glass-panel border border-cocoa-300 dark:border-cocoa-700 text-[11px] sm:text-xs font-mono text-cocoa-900 dark:text-cocoa-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400 animate-ping shrink-0"></span>
              <span className="text-amber-800 dark:text-amber-300 font-bold">IEEE Conference 2026 Author</span>
              <span className="hidden sm:inline text-cocoa-400">•</span>
              <span className="hidden sm:inline">Centurion University CSE (CGPA 8.8)</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight font-display leading-[1.15] text-cocoa-950 dark:text-white">
              Bridging <span className="gradient-text">Deep Learning</span> &amp;{' '}
              <span className="gradient-text-accent">Edge Hardware</span> for Medical AI.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-lg lg:text-xl text-cocoa-800 dark:text-cocoa-200 leading-relaxed font-sans max-w-2xl font-medium">
              I am <strong className="text-cocoa-950 dark:text-white font-extrabold">Apoorva Pattnaik</strong>, a Computer Science &amp; Engineering scholar passionate about real-time Edge AI systems, Human-centric software, and UI/UX designing.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setActiveTab('research');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cocoa-900 via-cocoa-800 to-amber-800 hover:from-cocoa-800 hover:to-amber-700 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-cocoa-900/25 hover:shadow-cocoa-900/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
              >
                <BrainCircuit className="w-4 h-4 text-amber-300" />
                <span>Explore IEEE Research Paper</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setActiveTab('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl glass-panel hover:bg-white text-cocoa-950 dark:text-white font-semibold text-xs sm:text-sm border border-cocoa-300 dark:border-cocoa-700 transition-all flex items-center justify-center gap-2"
              >
                <Code2 className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
                <span>View Projects</span>
              </button>

              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white dark:bg-cocoa-900 hover:bg-cocoa-50 dark:hover:bg-cocoa-800 border border-cocoa-300 dark:border-cocoa-700 text-cocoa-900 dark:text-cocoa-200 font-mono text-xs shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-cocoa-700 dark:text-amber-400" />
                <span>Verified CV (PDF)</span>
              </button>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4">
              <div className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 text-center hover:border-chocolate-accent transition-all">
                <div className="text-lg sm:text-2xl font-extrabold font-display text-cocoa-950 dark:text-white mb-0.5">
                  8.8 <span className="text-[10px] sm:text-xs font-normal text-cocoa-600 dark:text-cocoa-400">/ 10</span>
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-cocoa-700 dark:text-cocoa-300 flex items-center justify-center gap-1 font-semibold">
                  <GraduationCap className="w-3 h-3 text-cocoa-700 dark:text-amber-400" />
                  CGPA
                </div>
              </div>

              <div className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 text-center hover:border-amber-600 transition-all">
                <div className="text-lg sm:text-2xl font-extrabold font-display text-amber-700 dark:text-amber-400 mb-0.5">
                  IEEE 2026
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-cocoa-700 dark:text-cocoa-300 flex items-center justify-center gap-1 font-semibold">
                  <BrainCircuit className="w-3 h-3 text-amber-700 dark:text-amber-400" />
                  Publication
                </div>
              </div>

              <div className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 text-center hover:border-cocoa-700 transition-all">
                <div className="text-lg sm:text-2xl font-extrabold font-display text-cocoa-800 dark:text-cocoa-200 mb-0.5">
                  5 Verified
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-cocoa-700 dark:text-cocoa-300 flex items-center justify-center gap-1 font-semibold">
                  <Award className="w-3 h-3 text-cocoa-800 dark:text-cocoa-300" />
                  Credentials
                </div>
              </div>

              <div className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 text-center hover:border-emerald-600 transition-all">
                <div className="text-lg sm:text-2xl font-extrabold font-display text-emerald-700 dark:text-emerald-400 mb-0.5">
                  RPi 5 Edge
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-cocoa-700 dark:text-cocoa-300 flex items-center justify-center gap-1 font-semibold">
                  <Cpu className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                  Hardware AI
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Profile Card featuring Apoorva's Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Glowing ring backdrop */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-600/30 via-chocolate-accent/20 to-cocoa-900/30 rounded-3xl blur-2xl pointer-events-none" />

              <div className="glass-panel p-3.5 sm:p-5 rounded-3xl border border-cocoa-300 dark:border-amber-500/30 shadow-2xl relative overflow-hidden group">
                
                {/* Image Wrapper with smart face positioning */}
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-cocoa-200 dark:border-cocoa-800 bg-cocoa-950/40 shadow-inner">
                  <img
                    src="/images/profile/apoorva-profile.jpg"
                    alt="Apoorva Pattnaik — Centurion University CSE Scholar"
                    className="w-full h-full object-cover object-[center_10%] group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient Overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0E08]/95 via-[#1A0E08]/50 to-transparent p-4 sm:p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold font-display text-white">Apoorva Pattnaik</h3>
                        <p className="text-[11px] sm:text-xs text-amber-300 font-mono font-medium">CSE Undergraduate • CUTM</p>
                      </div>
                      <span className="px-2 sm:px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-mono font-bold flex items-center gap-1 shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                        Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Chips around photo */}
                <div className="mt-3 sm:mt-4 flex items-center justify-between text-[11px] sm:text-xs font-mono text-cocoa-800 dark:text-cocoa-200 px-1">
                  <span className="flex items-center gap-1 font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Medical Edge AI Focus
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-cocoa-600 dark:text-cocoa-400">Centurion University</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Core Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-4xl mx-auto mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-cocoa-200 dark:border-cocoa-800/60">
          <span className="text-[11px] sm:text-xs font-mono text-cocoa-600 dark:text-cocoa-400 uppercase tracking-widest mr-2 font-semibold w-full sm:w-auto text-center sm:text-left mb-1 sm:mb-0">
            Core Technical Stack:
          </span>
          {['Python', 'TensorFlow', 'Raspberry Pi 5', 'OpenCV', 'React Native', 'Keras', 'Power BI', 'Firebase', 'Node.js'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono bg-white dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 border border-cocoa-200 dark:border-cocoa-800 shadow-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};
