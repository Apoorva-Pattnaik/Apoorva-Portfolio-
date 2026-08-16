import React, { useState } from 'react';
import { EDUCATION_LIST, STRENGTHS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  User, 
  GraduationCap, 
  CheckCircle, 
  Cpu, 
  Sparkles,
  Camera,
  X
} from 'lucide-react';

export const About: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: '/images/profile/apoorva-profile.jpg',
      title: 'Centurion University Campus Portrait',
      subtitle: 'B.Tech CSE Scholar with University Lanyard',
      pos: 'object-[center_10%]'
    },
    {
      src: '/images/profile/apoorva-outdoor-portrait.jpg',
      title: 'Outdoor Portrait',
      subtitle: 'Apoorva Pattnaik',
      pos: 'object-[center_12%]'
    },
    {
      src: '/images/profile/apoorva-outdoor-landscape.jpg',
      title: 'Outdoor Landscape View',
      subtitle: 'Campus Life & Reflections',
      pos: 'object-[center_20%]'
    }
  ];

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1600px] w-full mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cocoa-100 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-cocoa-800 dark:text-amber-400 text-xs font-mono mb-4 font-semibold">
          <User className="w-3.5 h-3.5" />
          <span>IDENTITY &amp; PHILOSOPHY</span>
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-cocoa-950 dark:text-white mb-4 leading-tight">
          Innovating at the Intersection of <span className="gradient-text">AI &amp; Hardware</span>.
        </h2>
        <p className="text-cocoa-800 dark:text-cocoa-200 text-xs sm:text-base leading-relaxed">
          I am a Computer Science &amp; Engineering student driven by a vision to deploy high-performance deep learning models onto embedded hardware for real-world impact.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-12 sm:mb-16">
        {/* Left Column: Personal Narrative + Photo */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-5 sm:p-8 rounded-3xl border border-cocoa-200 dark:border-cocoa-800 relative overflow-hidden">
            
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start mb-6">
              {/* Profile Photo Thumbnail */}
              <div
                className="w-24 sm:w-28 h-32 sm:h-36 rounded-2xl overflow-hidden shrink-0 border border-cocoa-300 dark:border-amber-500/40 shadow-lg relative group cursor-pointer bg-cocoa-900/20"
                onClick={() => setActiveImage('/images/profile/apoorva-profile.jpg')}
              >
                <img
                  src="/images/profile/apoorva-profile.jpg"
                  alt="Apoorva Pattnaik"
                  className="w-full h-full object-cover object-[center_10%] group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Camera className="w-5 h-5" />
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-cocoa-950 dark:text-white mb-2 flex items-center gap-2 font-display">
                  <Sparkles className="w-5 h-5 text-cocoa-800 dark:text-amber-400" />
                  <span>Career Objective &amp; Vision</span>
                </h3>
                <p className="text-cocoa-900 dark:text-cocoa-200 text-xs sm:text-sm leading-relaxed font-medium">
                  {PERSONAL_INFO.bio}
                </p>
              </div>
            </div>

            <p className="text-cocoa-900 dark:text-cocoa-200 text-xs sm:text-base leading-relaxed mb-6">
              My engineering philosophy centers around <strong className="text-cocoa-950 dark:text-white font-extrabold">hardware-software co-design</strong>: ensuring that complex deep learning algorithms—such as semantic road segmentation and medical image classification—can execute efficiently on low-cost, low-power edge devices like the Raspberry Pi 5 without sacrificing diagnostic accuracy.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-cocoa-200 dark:border-cocoa-800">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cocoa-950 dark:text-white block">Medical Edge AI</span>
                  <span className="text-[11px] text-cocoa-700 dark:text-cocoa-400">IEEE 2026 Author on GI Disease Classification</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cocoa-800 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cocoa-950 dark:text-white block">Computer Vision &amp; FCN</span>
                  <span className="text-[11px] text-cocoa-700 dark:text-cocoa-400">Semantic Segmentation &amp; OpenCV</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cocoa-950 dark:text-white block">Data Analytics</span>
                  <span className="text-[11px] text-cocoa-700 dark:text-cocoa-400">Plasmid Power BI Dashboard Specialist</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cocoa-700 dark:text-cocoa-300 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cocoa-950 dark:text-white block">Verified Credentials</span>
                  <span className="text-[11px] text-cocoa-700 dark:text-cocoa-400">NPTEL Elite, TCS iON, CTTC MSME</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Strengths Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STRENGTHS.map((strength, index) => (
              <div
                key={index}
                className="glass-panel p-4 sm:p-5 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 hover:border-chocolate-accent transition-all"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-800 dark:text-amber-400 flex items-center justify-center mb-2.5 font-mono text-xs font-bold">
                  0{index + 1}
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-cocoa-950 dark:text-white mb-1">{strength.title}</h4>
                <p className="text-[11px] sm:text-xs text-cocoa-800 dark:text-cocoa-300 leading-relaxed">{strength.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Academic Record & Photo Gallery */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-5 sm:p-8 rounded-3xl border border-cocoa-200 dark:border-cocoa-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-cocoa-950 dark:text-white flex items-center gap-2 font-display">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-cocoa-800 dark:text-amber-400" />
                <span>Academic Record</span>
              </h3>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 border border-cocoa-300 dark:border-cocoa-700 font-bold">
                Verified
              </span>
            </div>

            <div className="relative border-l-2 border-cocoa-200 dark:border-cocoa-800 ml-2 sm:ml-3 space-y-6 sm:space-y-8 pl-5 sm:pl-6">
              {EDUCATION_LIST.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[27px] sm:-left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-cocoa-800 dark:bg-amber-500 border-4 border-[#FDFBF7] dark:border-[#1A0E08] group-hover:scale-125 transition-transform" />

                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] sm:text-xs font-mono text-cocoa-800 dark:text-amber-400 font-bold">
                      {edu.period}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cocoa-100 dark:bg-cocoa-900 text-cocoa-900 dark:text-cocoa-200 text-[10px] sm:text-xs font-bold font-mono border border-cocoa-200 dark:border-transparent">
                      {edu.grade}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-cocoa-950 dark:text-white group-hover:text-chocolate-accent dark:group-hover:text-amber-300 transition-colors">
                    {edu.degree}
                  </h4>

                  <p className="text-[11px] sm:text-xs text-cocoa-700 dark:text-cocoa-400 mb-2 font-medium">
                    {edu.institution} • {edu.location}
                  </p>

                  <ul className="space-y-1">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="text-[10px] sm:text-[11px] text-cocoa-800 dark:text-cocoa-300 flex items-start gap-1.5">
                        <span className="text-cocoa-800 dark:text-amber-400 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Photo Gallery */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-cocoa-200 dark:border-cocoa-800">
            <h4 className="text-sm font-bold font-display text-cocoa-950 dark:text-white mb-3 sm:mb-4 flex items-center gap-2">
              <Camera className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
              <span>Personal Gallery</span>
            </h4>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(img.src)}
                  className="rounded-2xl overflow-hidden aspect-square border border-cocoa-300 dark:border-cocoa-800 bg-cocoa-950/40 cursor-pointer relative group shadow-sm hover:border-amber-500/60 transition-all"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className={`w-full h-full object-cover ${img.pos} group-hover:scale-105 transition-transform duration-300`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1.5 text-white">
                    <span className="text-[9px] font-mono font-semibold flex items-center gap-1">
                      <Camera className="w-3 h-3 text-amber-400" />
                      View
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal Lightbox */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn" onClick={() => setActiveImage(null)}>
          <div className="relative max-w-4xl w-full bg-cocoa-950 rounded-3xl overflow-hidden border border-cocoa-800 shadow-2xl p-2 sm:p-4 max-h-[92vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-black/70 text-white hover:bg-black transition-colors z-10"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full h-full max-h-[82vh] overflow-hidden flex items-center justify-center rounded-2xl bg-cocoa-950/80 p-2">
              <img
                src={activeImage}
                alt="Enlarged Profile View"
                className="max-h-[80vh] max-w-full w-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
