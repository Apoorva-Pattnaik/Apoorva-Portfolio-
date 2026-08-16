import React, { useState } from 'react';
import { CERTIFICATES } from '../data/portfolioData';
import { ShieldCheck, ArrowUpRight, FileCheck, Hash } from 'lucide-react';

interface CertificatesVaultProps {
  onSelectCertificate: (certId: string) => void;
}

export const CertificatesVault: React.FC<CertificatesVaultProps> = ({ onSelectCertificate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'NPTEL', 'Govt & MSME', 'Industry Leader', 'Internship'];

  const filteredCertificates =
    selectedCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory);

  return (
    <section className="py-6 sm:py-10 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>VERIFIED CREDENTIALS &amp; ACCREDITATIONS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4">
          Certifications &amp; <span className="gradient-text">Accreditations</span>
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-sm sm:text-base leading-relaxed">
          Official certifications from NPTEL IIT Kharagpur, Ministry of MSME, Tata Consultancy Services, Plasmid Data Analytics, and IIT Roorkee Cognizance.
        </p>
      </div>

      {/* Category Filters */}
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

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCertificates.map((cert) => (
          <div
            key={cert.id}
            onClick={() => onSelectCertificate(cert.id)}
            className="glass-panel glass-panel-hover rounded-3xl p-6 border border-cocoa-200 dark:border-cocoa-800 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
          >
            <div>
              {/* Category & Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-[11px] font-mono font-bold border border-cocoa-200 dark:border-cocoa-800">
                  {cert.category}
                </span>

                <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold font-display text-cocoa-950 dark:text-white mb-2 group-hover:text-chocolate-accent dark:group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>{cert.title}</span>
                <ArrowUpRight className="w-4 h-4 text-cocoa-500 group-hover:text-chocolate-accent dark:group-hover:text-amber-300 transition-transform shrink-0 ml-2" />
              </h3>

              <p className="text-xs text-cocoa-800 dark:text-cocoa-300 mb-4 font-sans leading-relaxed font-medium">
                {cert.issuer}
              </p>

              {/* Roll / ID Pills */}
              <div className="space-y-1.5 mb-4">
                {cert.rollNo && (
                  <div className="text-[11px] font-mono text-cocoa-900 dark:text-cocoa-200 flex items-center gap-1.5 font-medium">
                    <Hash className="w-3.5 h-3.5 text-chocolate-accent dark:text-amber-400 shrink-0" />
                    <span>Roll No: <strong className="text-cocoa-950 dark:text-white">{cert.rollNo}</strong></span>
                  </div>
                )}
                {cert.credentialId && (
                  <div className="text-[11px] font-mono text-cocoa-900 dark:text-cocoa-200 flex items-center gap-1.5 font-medium">
                    <FileCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    <span>ID: <strong className="text-cocoa-950 dark:text-white">{cert.credentialId}</strong></span>
                  </div>
                )}
                {cert.score && (
                  <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-extrabold">
                    Score: {cert.score}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-cocoa-200 dark:border-cocoa-800 flex items-center justify-between">
              <span className="text-[11px] font-mono text-cocoa-600 dark:text-cocoa-400 font-medium">
                Issued: {cert.date}
              </span>

              <span className="text-xs font-semibold text-cocoa-800 dark:text-amber-400 group-hover:underline">
                View Record &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
