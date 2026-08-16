import React from 'react';
import { NavTab } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PageNavigationProps {
  currentTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

const PAGE_ORDER: { id: NavTab; label: string }[] = [
  { id: 'hero', label: '1. Home & Entrance' },
  { id: 'about', label: '2. Identity & Academic Journey' },
  { id: 'research', label: '3. IEEE 2026 Research Paper' },
  { id: 'projects', label: '4. Project Showcase Suite' },
  { id: 'certificates', label: '5. Verified Credentials Vault' },
  { id: 'skills', label: '6. Technical Capabilities Matrix' },
  { id: 'experience', label: '7. Industrial Experience & Training' },
  { id: 'contact', label: '8. Connect & Communication' },
];

export const PageNavigation: React.FC<PageNavigationProps> = ({ currentTab, setActiveTab }) => {
  const currentIndex = PAGE_ORDER.findIndex((p) => p.id === currentTab);
  const prevPage = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const nextPage = currentIndex < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div className="mt-16 pt-8 border-t border-cocoa-200 dark:border-cocoa-800 max-w-[1600px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Previous Page Button */}
      {prevPage ? (
        <button
          onClick={() => {
            setActiveTab(prevPage.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white dark:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-cocoa-200 hover:text-cocoa-950 dark:hover:text-white hover:border-cocoa-400 shadow-sm transition-all flex items-center justify-center sm:justify-start gap-3 group"
        >
          <ChevronLeft className="w-4 h-4 text-cocoa-800 dark:text-amber-400 group-hover:-translate-x-1 transition-transform" />
          <div className="text-left">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cocoa-500 dark:text-cocoa-400 block font-semibold">
              Previous Page
            </span>
            <span className="text-xs font-bold font-display text-cocoa-950 dark:text-white">{prevPage.label}</span>
          </div>
        </button>
      ) : (
        <div />
      )}

      {/* Page Counter Indicator */}
      <div className="text-xs font-mono text-cocoa-700 dark:text-cocoa-300 bg-cocoa-100/80 dark:bg-cocoa-900/80 px-4 py-1.5 rounded-full border border-cocoa-200 dark:border-cocoa-800 font-semibold">
        Page <span className="font-bold text-cocoa-950 dark:text-white">{currentIndex + 1}</span> of {PAGE_ORDER.length}
      </div>

      {/* Next Page Button */}
      {nextPage ? (
        <button
          onClick={() => {
            setActiveTab(nextPage.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-cocoa-800 via-cocoa-700 to-amber-700 hover:from-cocoa-700 hover:to-amber-600 text-white font-semibold text-xs shadow-lg shadow-cocoa-800/25 hover:shadow-cocoa-800/40 transition-all flex items-center justify-center sm:justify-end gap-3 group"
        >
          <div className="text-right">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80 block font-semibold">
              Next Page
            </span>
            <span className="text-xs font-bold font-display">{nextPage.label}</span>
          </div>
          <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
        </button>
      ) : (
        <div />
      )}
    </div>
  );
};
