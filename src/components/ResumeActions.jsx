import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { personalData } from '../data/portfolioData.js';

export default function ResumeActions({ variant = 'banner' }) {
  const resumeUrl = personalData.resume?.url || '/Rakshitha_S_Resume.pdf';
  const resumeFileName = personalData.resume?.fileName || 'Rakshitha_S_Resume.pdf';

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-white bg-gradient-to-r from-[#8B5CF6] to-[#6d3bd7] hover:opacity-95 border border-violet-400/30 shadow-md shadow-[#8B5CF6]/20 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Resume</span>
        </a>
        <a
          href={resumeUrl}
          download={resumeFileName}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-[#38BDF8] bg-[#080D1C]/80 hover:bg-[#151C2E] border border-[#38BDF8]/35 hover:border-[#38BDF8] transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Resume</span>
        </a>
      </div>
    );
  }

  return (
    <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-[#151C2E] via-[#0E1322] to-[#151C2E] border border-[#8B5CF6]/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
      <div className="flex items-center gap-4 text-center sm:text-left">
        <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#d0bcff] shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-display font-semibold text-white text-base sm:text-lg">
            Curriculum Vitae / Resume
          </h4>
          <p className="text-xs text-[#94A3B8] font-mono mt-0.5">
            {resumeFileName}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-white bg-gradient-to-r from-[#8B5CF6] to-[#6d3bd7] hover:opacity-90 border border-violet-400/30 shadow-md shadow-[#8B5CF6]/20 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Resume</span>
        </a>

        <a
          href={resumeUrl}
          download={resumeFileName}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-[#38BDF8] bg-[#080D1C]/80 hover:bg-[#151C2E] border border-[#38BDF8]/35 hover:border-[#38BDF8] transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  );
}
