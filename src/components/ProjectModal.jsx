import React, { useEffect } from 'react';
import { X, Github, ExternalLink, Sparkles, CheckCircle2, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#080D1C]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#0E1322] border border-[#8B5CF6]/40 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#8B5CF6]/15 rounded-full blur-[90px] pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-[#151C2E] border border-white/10 text-[#94A3B8] hover:text-white hover:border-[#38BDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h3>
        </div>

        {/* Tech Stack Chips */}
        <div className="mt-6 p-4 rounded-xl bg-[#151C2E]/60 border border-white/10 space-y-2.5">
          <span className="block font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
            Technologies &amp; Languages
          </span>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-md text-xs font-mono bg-[#080D1C]/85 border border-[#8B5CF6]/30 text-[#d0bcff]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Detailed Description */}
        <div className="mt-6 space-y-4">
          <h4 className="font-display font-semibold text-lg text-white">
            Project Overview
          </h4>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {project.fullDescription || project.description}
          </p>
        </div>

        {/* Key Engineering Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="font-display font-semibold text-base text-white">
              Key Engineering Highlights
            </h4>
            <div className="space-y-2">
              {project.highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dee1f7]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Actions */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-[#94A3B8]">
            Status: Maintained &amp; Documented
          </div>

          <div className="flex items-center gap-3">
            {project.codeUrl ? (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-display text-white bg-[#151C2E] hover:bg-[#1a2238] border border-white/15 hover:border-[#8B5CF6] transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Code</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-mono text-[#94A3B8] bg-[#151C2E]/70 border border-white/10">
                <Github className="w-4 h-4" />
                <span>Repository Link Pending</span>
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-display text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:opacity-90 shadow-md shadow-[#8B5CF6]/20 transition-all"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-mono text-[#38BDF8]/80 bg-[#151C2E]/70 border border-[#38BDF8]/20">
                <span>Demo Link Pending</span>
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
