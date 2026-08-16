import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { BrainCircuit, Cpu, Code2, BarChart3, Sparkles } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit': return <BrainCircuit className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <BrainCircuit className="w-4 h-4" />
          <span>TECHNICAL CAPABILITIES MATRIX</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Skills &amp; <span className="gradient-text">Domain Expertise</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          Categorized technical skills spanning deep learning algorithms, edge compute acceleration, web applications, and data analytics.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategoryIndex(idx)}
            className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 ${
              activeCategoryIndex === idx
                ? 'glass-panel border-cocoa-800 bg-cocoa-100/90 dark:bg-cocoa-900/60 shadow-md'
                : 'glass-panel border-cocoa-200 dark:border-cocoa-800 hover:border-cocoa-400'
            }`}
          >
            <div
              className={`p-3 rounded-xl ${
                activeCategoryIndex === idx
                  ? 'bg-cocoa-800 text-white shadow-md'
                  : 'bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-cocoa-200'
              }`}
            >
              {getCategoryIcon(cat.iconName)}
            </div>
            <div>
              <h3 className="text-sm font-bold text-cocoa-950 dark:text-white mb-1 font-display">
                {cat.title}
              </h3>
              <p className="text-[11px] text-cocoa-700 dark:text-cocoa-300 line-clamp-2 font-medium">
                {cat.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Active Category Skill Bars Grid */}
      <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-cocoa-200 dark:border-cocoa-800">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-cocoa-200 dark:border-cocoa-800">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-cocoa-950 dark:text-white mb-1">
              {SKILL_CATEGORIES[activeCategoryIndex].title}
            </h3>
            <p className="text-xs text-cocoa-800 dark:text-cocoa-300 font-medium">
              {SKILL_CATEGORIES[activeCategoryIndex].description}
            </p>
          </div>
          <div className="hidden sm:block text-xs font-mono text-cocoa-900 dark:text-cocoa-200 bg-cocoa-100 dark:bg-cocoa-900 px-3 py-1.5 rounded-full border border-cocoa-200 dark:border-cocoa-800 font-bold">
            {SKILL_CATEGORIES[activeCategoryIndex].skills.length} Technical Directives
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, sIdx) => (
            <div key={sIdx} className="bg-cocoa-50/90 dark:bg-cocoa-950/60 p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 hover:border-cocoa-300 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-cocoa-950 dark:text-white font-sans">{skill.name}</span>
                <span className="text-xs font-mono font-bold text-cocoa-800 dark:text-amber-400">{skill.level}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-cocoa-200 dark:bg-cocoa-900 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-cocoa-900 via-cocoa-700 to-amber-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded bg-white dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-[10px] font-mono border border-cocoa-200 dark:border-cocoa-800 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
