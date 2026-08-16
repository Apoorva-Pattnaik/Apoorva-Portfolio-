import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { 
  Code2, 
  Cpu, 
  ArrowUpRight,
  Award
} from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (projectId: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Edge AI', 'Computer Vision', 'Web & Mobile', 'AI & ML'];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <Code2 className="w-4 h-4" />
          <span>SELECTED WORKS &amp; SYSTEMS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Featured <span className="gradient-text">Engineering Projects</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          From edge-accelerated medical diagnostic models on Raspberry Pi 5 to pixel-wise autonomous road segmentation algorithms.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-cocoa-800 dark:bg-cocoa-700 text-white font-bold shadow-md shadow-cocoa-800/30'
                : 'glass-panel text-cocoa-800 dark:text-cocoa-300 hover:text-cocoa-950 dark:hover:text-white hover:bg-cocoa-100 dark:hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className="glass-panel glass-panel-hover rounded-3xl p-6 border border-cocoa-200 dark:border-cocoa-800 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
          >
            <div>
              {/* Category Badge & Conference Callout */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-[11px] font-mono font-bold border border-cocoa-200 dark:border-cocoa-800">
                  {project.category}
                </span>

                {project.conference && (
                  <span className="px-2.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 text-[10px] font-mono flex items-center gap-1 border border-amber-300 dark:border-amber-500/30 font-bold">
                    <Award className="w-3 h-3" />
                    IEEE 2026
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold font-display text-cocoa-950 dark:text-white mb-2 group-hover:text-chocolate-accent dark:group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>{project.title}</span>
                <ArrowUpRight className="w-5 h-5 text-cocoa-500 group-hover:text-chocolate-accent dark:group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
              </h3>

              <p className="text-xs text-cocoa-800 dark:text-cocoa-300 mb-4 line-clamp-3 leading-relaxed font-medium">
                {project.description}
              </p>

              {/* Hardware Pill if available */}
              {project.hardware && project.hardware.length > 0 && (
                <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-400 text-xs font-mono border border-emerald-300 dark:border-emerald-500/20 font-bold">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Target: {project.hardware.join(', ')}</span>
                </div>
              )}
            </div>

            <div>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-cocoa-200 dark:border-cocoa-800">
                {project.tags.slice(0, 4).map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-cocoa-100 dark:bg-cocoa-950 text-cocoa-900 dark:text-cocoa-300 text-[10px] font-mono border border-cocoa-200 dark:border-cocoa-800 font-medium"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="px-2 py-0.5 rounded bg-cocoa-100 dark:bg-cocoa-950 text-cocoa-700 text-[10px] font-mono">
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
