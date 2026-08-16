import React, { useState, useEffect } from 'react';
import { NavTab } from '../types';
import { 
  Command, 
  FileText, 
  Menu, 
  X, 
  Sparkles, 
  BrainCircuit, 
  Code2, 
  Award, 
  User, 
  Mail, 
  Briefcase,
  Sun,
  Moon
} from 'lucide-react';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCommandPalette,
  onOpenResume,
  isDarkMode,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'hero', label: 'Home', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <User className="w-4 h-4" /> },
    { id: 'research', label: 'IEEE Research', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Code2 className="w-4 h-4" /> },
    { id: 'certificates', label: 'Certificates', icon: <Award className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel py-3 shadow-md border-b border-cocoa-200 dark:border-cocoa-800'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo / Name */}
          <button
            onClick={() => {
              setActiveTab('hero');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-cocoa-300 dark:border-amber-500/40 shadow-md shadow-cocoa-900/20 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/images/profile/apoorva-profile.jpg"
                alt="Apoorva Pattnaik"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-400 transition-colors font-display">
                APOORVA PATTNAIK
              </span>
              <div className="flex items-center gap-1.5 text-[11px] text-cocoa-700 dark:text-cocoa-300 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse"></span>
                <span>Edge AI &amp; Deep Learning</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/90 dark:bg-cocoa-950/80 p-1.5 rounded-full border border-cocoa-200 dark:border-cocoa-800 backdrop-blur-md shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === item.id
                    ? 'bg-cocoa-800 dark:bg-cocoa-700 text-white shadow-md shadow-cocoa-800/30 font-semibold'
                    : 'text-cocoa-800 dark:text-cocoa-200 hover:text-cocoa-950 dark:hover:text-white hover:bg-cocoa-100/70 dark:hover:bg-white/10'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Theme Switcher */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-white dark:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-cocoa-200 hover:text-cocoa-950 dark:hover:text-white shadow-sm transition-colors"
              title={isDarkMode ? "Switch to Light Warm Cream Mode" : "Switch to Dark Chocolate Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cocoa-800" />}
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-cocoa-900/80 border border-cocoa-200 dark:border-cocoa-800 text-xs text-cocoa-800 dark:text-cocoa-200 hover:text-cocoa-950 dark:hover:text-white shadow-sm transition-all group"
              title="Search & Quick Actions (Cmd + K)"
            >
              <Command className="w-3.5 h-3.5 text-chocolate-accent dark:text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-cocoa-100 dark:bg-cocoa-950 text-cocoa-700 dark:text-cocoa-400 rounded border border-cocoa-200 dark:border-cocoa-800">
                ⌘K
              </kbd>
            </button>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cocoa-800 via-cocoa-700 to-amber-700 hover:from-cocoa-700 hover:to-amber-600 text-white text-xs font-semibold shadow-md shadow-cocoa-800/30 hover:shadow-cocoa-800/50 transition-all hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV / Resume</span>
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-white dark:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-cocoa-200"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cocoa-800" />}
            </button>

            <button
              onClick={onOpenCommandPalette}
              className="p-2 rounded-xl bg-white dark:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-cocoa-200"
            >
              <Command className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white dark:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-cocoa-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-cocoa-200 dark:border-cocoa-800 px-4 pt-3 pb-6 mt-3 shadow-xl space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors ${
                  activeTab === item.id
                    ? 'bg-cocoa-800 text-white font-semibold'
                    : 'bg-cocoa-100 dark:bg-cocoa-900/60 text-cocoa-900 dark:text-cocoa-200'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-cocoa-200 dark:border-cocoa-800 flex gap-2">
            <button
              onClick={() => {
                onOpenResume();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cocoa-800 text-white text-xs font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>View Verified Resume (PDF)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
