import React from 'react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <Briefcase className="w-4 h-4" />
          <span>INDUSTRIAL EXPERIENCE &amp; TRAINING</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Practical <span className="gradient-text">Engineering Journey</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          Hands-on internships and specialized industrial training programs at recognized organizations and MSME institutes.
        </p>
      </div>

      {/* Experience Timeline Cards */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {EXPERIENCE_LIST.map((exp) => (
          <div
            key={exp.id}
            className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 border border-cocoa-200 dark:border-cocoa-800 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-xs font-mono font-bold border border-cocoa-200 dark:border-cocoa-800 inline-block mb-2">
                  {exp.type}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-cocoa-950 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm font-bold text-chocolate-accent dark:text-amber-300 font-sans">
                  {exp.organization}
                </p>
              </div>

              <div className="text-right space-y-1">
                <div className="text-xs font-mono text-cocoa-800 dark:text-amber-400 flex items-center justify-end gap-1.5 font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.period}
                </div>
                <div className="text-xs font-mono text-cocoa-600 dark:text-cocoa-400 flex items-center justify-end gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-cocoa-400" />
                  {exp.location}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-cocoa-900 dark:text-cocoa-200 mb-6 leading-relaxed font-medium">
              {exp.description}
            </p>

            {/* Key Learnings List */}
            <div className="space-y-2 mb-6">
              <h4 className="text-xs font-mono font-bold text-cocoa-700 dark:text-cocoa-400 uppercase tracking-wider">
                Key Accomplishments &amp; Competencies:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {exp.keyLearnings.map((item, lIdx) => (
                  <div key={lIdx} className="p-2.5 rounded-xl bg-cocoa-50/90 dark:bg-cocoa-950/60 border border-cocoa-200 dark:border-cocoa-800 text-xs text-cocoa-900 dark:text-cocoa-200 font-medium flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Credential Footer */}
            {exp.credentialId && (
              <div className="pt-4 border-t border-cocoa-200 dark:border-cocoa-800 flex items-center justify-between text-xs font-mono">
                <span className="text-cocoa-700 dark:text-cocoa-400 font-medium">Credential Verification Reference:</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  {exp.credentialId}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
