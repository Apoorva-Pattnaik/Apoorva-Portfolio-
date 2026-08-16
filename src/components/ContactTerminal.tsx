import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Terminal, 
  Send, 
  CheckCircle2, 
  Copy,
  Check
} from 'lucide-react';

export const ContactTerminal: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <Mail className="w-4 h-4" />
          <span>CONNECT &amp; COLLABORATE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Initiate <span className="gradient-text-accent">Communication</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          Open to research collaborations, AI/ML engineering roles, software development opportunities, and technical discussions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Digital Terminal & Links */}
        <div className="lg:col-span-5 space-y-6">
          {/* Terminal Simulator Box - Chocolate Dark Theme */}
          <div className="bg-[#1A0E08] text-cocoa-100 rounded-3xl border border-cocoa-800 overflow-hidden shadow-xl">
            {/* Terminal Top Bar */}
            <div className="bg-cocoa-950 px-4 py-3 border-b border-cocoa-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-600 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
              </div>
              <span className="text-[11px] font-mono text-cocoa-300 flex items-center gap-1.5 font-bold">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                apoorva@edge-ai-node:~
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-6 font-mono text-xs space-y-3 leading-relaxed text-cocoa-200">
              <p className="text-cocoa-500"># System diagnostic check</p>
              <p><span className="text-amber-400">apoorva@node:~$</span> status --verbose</p>
              
              <div className="pl-3 border-l-2 border-cocoa-800 space-y-1 text-[11px]">
                <p><span className="text-cocoa-400">NAME:</span> Apoorva Pattnaik</p>
                <p><span className="text-cocoa-400">DEGREE:</span> B.Tech CSE (2023-Present)</p>
                <p><span className="text-cocoa-400">UNIVERSITY:</span> Centurion University (CUTM)</p>
                <p><span className="text-cocoa-400">CGPA:</span> 8.8 / 10</p>
                <p><span className="text-cocoa-400">IEEE PAPER:</span> Published IEEE 2026 (Pune)</p>
                <p><span className="text-cocoa-400">HARDWARE:</span> Raspberry Pi 5 Edge AI</p>
                <p><span className="text-cocoa-400">LOCATION:</span> Odisha, India</p>
                <p><span className="text-cocoa-400">AVAILABILITY:</span> Open to Industry &amp; Research Roles</p>
              </div>

              <p className="text-emerald-400 pt-2 font-bold">&gt; Connection endpoint active [200 OK]</p>
            </div>
          </div>

          {/* Direct Contact Cards */}
          <div className="space-y-3">
            {/* Email Card */}
            <div className="glass-panel p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-amber-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block font-semibold">Direct Email</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold text-cocoa-950 dark:text-white hover:text-chocolate-accent transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-cocoa-100 dark:bg-cocoa-900 hover:bg-cocoa-200 text-cocoa-800 dark:text-cocoa-300 transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block font-semibold">Phone Contact</span>
                <span className="text-xs font-bold text-cocoa-950 dark:text-white font-mono">{PERSONAL_INFO.phone}</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl glass-panel hover:bg-cocoa-100 dark:hover:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 flex items-center justify-center gap-2 text-xs font-bold text-cocoa-950 dark:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cocoa-800 dark:text-amber-400" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-2xl glass-panel hover:bg-cocoa-100 dark:hover:bg-cocoa-900 border border-cocoa-200 dark:border-cocoa-800 flex items-center justify-center gap-2 text-xs font-bold text-cocoa-950 dark:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-cocoa-800 dark:text-cocoa-200" />
                <span>GitHub Repos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-cocoa-200 dark:border-cocoa-800">
            <h3 className="text-2xl font-bold font-display text-cocoa-950 dark:text-white mb-2">
              Send a Direct Message
            </h3>
            <p className="text-xs text-cocoa-700 dark:text-cocoa-400 mb-8 font-medium">
              Fill out the form below to send a message directly to Apoorva Pattnaik.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-300 dark:border-emerald-500/30 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-cocoa-950 dark:text-white">Message Dispatched Successfully!</h4>
                <p className="text-xs text-cocoa-800 dark:text-cocoa-200 max-w-md mx-auto font-medium">
                  Thank you for reaching out. Apoorva will review your message and respond promptly at <strong className="text-cocoa-950 dark:text-white">{formData.email}</strong>.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-4 py-2 rounded-xl bg-cocoa-800 dark:bg-cocoa-700 hover:bg-cocoa-700 text-xs text-white font-semibold transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-cocoa-800 dark:text-cocoa-200 block mb-2 font-bold">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-cocoa-950/70 border border-cocoa-300 dark:border-cocoa-800 text-cocoa-950 dark:text-white text-xs placeholder-cocoa-400 focus:outline-none focus:border-chocolate-accent transition-colors font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-cocoa-800 dark:text-cocoa-200 block mb-2 font-bold">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-cocoa-950/70 border border-cocoa-300 dark:border-cocoa-800 text-cocoa-950 dark:text-white text-xs placeholder-cocoa-400 focus:outline-none focus:border-chocolate-accent transition-colors font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-cocoa-800 dark:text-cocoa-200 block mb-2 font-bold">Subject</label>
                  <input
                    type="text"
                    placeholder="Research inquiry, project opportunity, or collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-cocoa-950/70 border border-cocoa-300 dark:border-cocoa-800 text-cocoa-950 dark:text-white text-xs placeholder-cocoa-400 focus:outline-none focus:border-chocolate-accent transition-colors font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-cocoa-800 dark:text-cocoa-200 block mb-2 font-bold">Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your inquiry or proposal..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-cocoa-950/70 border border-cocoa-300 dark:border-cocoa-800 text-cocoa-950 dark:text-white text-xs placeholder-cocoa-400 focus:outline-none focus:border-chocolate-accent transition-colors resize-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cocoa-900 via-cocoa-800 to-amber-800 hover:from-cocoa-800 hover:to-amber-700 text-white font-bold text-xs tracking-wider uppercase shadow-lg shadow-cocoa-900/25 hover:shadow-cocoa-900/40 transition-all flex items-center justify-center gap-2 group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span>Transmit Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
