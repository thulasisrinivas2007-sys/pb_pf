import React, { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, X, FileText, ShieldCheck } from 'lucide-react';
import { certificationsData } from '../data/portfolioData.js';
import ResumeActions from './ResumeActions.jsx';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
            <span>05 / CERTIFICATIONS</span>
            <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Learning Beyond the Classroom.
          </h2>
          <p className="font-mono text-sm text-[#94A3B8] max-w-xl">
            Verified credentials in innovation, data science pipelines, and algorithmic problem-solving.
          </p>
        </div>

        {/* Certifications Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="cyber-glass rounded-2xl p-6 sm:p-7 border border-[#8B5CF6]/25 hover:border-[#38BDF8]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:shadow-[#8B5CF6]/15 hover:-translate-y-1.5"
            >
              <div className="space-y-5">
                
                {/* Header Icon & Issuer Tag */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#38BDF8] group-hover:text-white transition-colors">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-[10px] text-[#10B981]">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified Credential</span>
                  </span>
                </div>

                {/* Title & Organization */}
                <div>
                  <div className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider mb-1">
                    {cert.organization}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#d0bcff] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {cert.summary}
                </p>

                {/* Skills Learned Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skillsLearned.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#080D1C]/80 text-[#dee1f7] border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Footer with View Certificate Button */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  {cert.credentialId}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white bg-[#151C2E] hover:bg-[#8B5CF6]/30 border border-white/10 hover:border-[#8B5CF6] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>View Details</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Resume View & Download Banner */}
        <ResumeActions variant="banner" />

      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#080D1C]/85 backdrop-blur-md transition-opacity"
            onClick={() => setSelectedCert(null)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-lg rounded-2xl bg-[#0E1322] border border-[#8B5CF6]/40 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden">
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-[#151C2E] border border-white/10 text-[#94A3B8] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#d0bcff]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-xs text-[#38BDF8] block">
                  {selectedCert.organization}
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  ID: {selectedCert.credentialId}
                </span>
              </div>
            </div>

            <h3 className="font-display font-bold text-xl text-white">
              {selectedCert.title}
            </h3>

            <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">
              {selectedCert.summary}
            </p>

            <div className="mt-4 p-3.5 rounded-xl bg-[#080D1C] border border-white/5 space-y-2">
              <span className="font-mono text-xs text-white block">Competencies Covered:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skillsLearned.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#151C2E] text-[#d0bcff]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-xs text-[#10B981] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Status
              </span>

              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                >
                  <span>Verify Issuer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
