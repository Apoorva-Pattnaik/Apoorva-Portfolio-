import React from 'react';
import { Certificate } from '../types';
import { X, Award, ShieldCheck, CheckCircle, BookOpen, Hash, Download, ExternalLink } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const isImage = certificate.pdfPath?.toLowerCase().endsWith('.jpeg') || certificate.pdfPath?.toLowerCase().endsWith('.jpg') || certificate.pdfPath?.toLowerCase().endsWith('.png');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa-950/70 dark:bg-cocoa-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="w-full max-w-4xl bg-white dark:bg-cocoa-950 border border-cocoa-200 dark:border-cocoa-800 rounded-3xl shadow-2xl overflow-hidden glass-panel my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 block">
                {certificate.category} Credential
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-cocoa-950 dark:text-white">
                {certificate.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {certificate.pdfPath && (
              <a
                href={`/${certificate.pdfPath}`}
                target="_blank"
                rel="noreferrer"
                download
                className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-cocoa-400 hover:text-cocoa-950 dark:hover:text-white hover:bg-cocoa-100 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Issuer & Date */}
          <div className="bg-cocoa-50 dark:bg-cocoa-900/60 p-4 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 uppercase block font-bold">Issuing Authority</span>
              <span className="text-xs sm:text-sm font-bold text-cocoa-950 dark:text-white">{certificate.issuer}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 uppercase block font-bold">Date / Period</span>
              <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-400">{certificate.date}</span>
            </div>
          </div>

          {/* Verification Credentials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certificate.rollNo && (
              <div className="p-3 rounded-xl bg-cocoa-50 dark:bg-cocoa-900/50 border border-cocoa-200 dark:border-cocoa-800">
                <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-0.5 font-bold">Roll Number</span>
                <span className="text-xs font-mono font-bold text-cocoa-950 dark:text-white flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-chocolate-accent dark:text-amber-400" />
                  {certificate.rollNo}
                </span>
              </div>
            )}

            {certificate.credentialId && (
              <div className="p-3 rounded-xl bg-cocoa-50 dark:bg-cocoa-900/50 border border-cocoa-200 dark:border-cocoa-800">
                <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-0.5 font-bold">Credential ID</span>
                <span className="text-xs font-mono font-bold text-cocoa-950 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  {certificate.credentialId}
                </span>
              </div>
            )}

            {certificate.serialNo && (
              <div className="p-3 rounded-xl bg-cocoa-50 dark:bg-cocoa-900/50 border border-cocoa-200 dark:border-cocoa-800">
                <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-0.5 font-bold">Serial Number</span>
                <span className="text-xs font-mono font-bold text-cocoa-950 dark:text-white">
                  {certificate.serialNo}
                </span>
              </div>
            )}

            {certificate.score && (
              <div className="p-3 rounded-xl bg-cocoa-50 dark:bg-cocoa-900/50 border border-cocoa-200 dark:border-cocoa-800">
                <span className="text-[10px] font-mono text-cocoa-600 dark:text-cocoa-400 block mb-0.5 font-bold">Consolidated Score / Result</span>
                <span className="text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-400">
                  {certificate.score}
                </span>
              </div>
            )}
          </div>

          {/* Document Preview */}
          {certificate.pdfPath && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-cocoa-900 dark:text-cocoa-200 uppercase tracking-wider flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-amber-500" />
                  <span>Official Document Verification Preview</span>
                </h4>
                <a
                  href={`/${certificate.pdfPath}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  Open Full Screen
                </a>
              </div>
              <div className="bg-cocoa-100 dark:bg-cocoa-900/50 rounded-2xl border border-cocoa-200 dark:border-cocoa-800 overflow-hidden h-[360px] flex items-center justify-center">
                {isImage ? (
                  <img
                    src={`/${certificate.pdfPath}`}
                    alt={certificate.title}
                    className="max-h-full max-w-full object-contain p-2"
                  />
                ) : (
                  <iframe
                    src={`/${certificate.pdfPath}#toolbar=0`}
                    title={certificate.title}
                    className="w-full h-full border-0"
                  />
                )}
              </div>
            </div>
          )}

          {/* Highlight Text */}
          {certificate.highlightText && (
            <div className="p-4 rounded-xl bg-cocoa-100 dark:bg-cocoa-900/80 border border-cocoa-300 dark:border-cocoa-700 text-xs text-cocoa-950 dark:text-cocoa-200 font-medium">
              <span className="font-bold text-cocoa-950 dark:text-white block mb-1">Recognition Highlight:</span>
              <span>{certificate.highlightText}</span>
            </div>
          )}

          {/* Subjects / Modules Covered */}
          {certificate.subjects && certificate.subjects.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-cocoa-900 dark:text-cocoa-200 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-chocolate-accent dark:text-amber-400" />
                <span>Modules &amp; Subjects Covered</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {certificate.subjects.map((sub, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-cocoa-50 dark:bg-cocoa-900/60 border border-cocoa-200 dark:border-cocoa-800 text-xs text-cocoa-900 dark:text-cocoa-200 font-medium flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-cocoa-200 dark:border-cocoa-800 bg-white/95 dark:bg-cocoa-950/95 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cocoa-800 hover:bg-cocoa-700 text-white font-bold text-xs transition-colors shadow-md"
          >
            Close Vault Record
          </button>
        </div>
      </div>
    </div>
  );
};
