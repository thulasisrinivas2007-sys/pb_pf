import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, Award, CheckCircle, Sparkles } from 'lucide-react';
import { educationData } from '../data/portfolioData.js';

export default function Education() {
  return (
    <section id="education" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
            <span>04 / EDUCATION</span>
            <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            My Engineering Journey.
          </h2>
          <p className="font-mono text-sm text-[#94A3B8] max-w-xl">
            Academic foundations, specialized AI/ML coursework, and structured technical rigor.
          </p>
        </div>

        {/* Education Timeline & Main Bento Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Institution Showcase Cards */}
          <div className="lg:col-span-8 space-y-6">
            <div className="cyber-glass rounded-2xl p-6 sm:p-8 border border-[#8B5CF6]/30 shadow-xl relative overflow-hidden group">
              
              {/* Header Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#d0bcff]">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {educationData.institution}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] mt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{educationData.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#151C2E] border border-white/10 text-xs font-mono text-[#dee1f7]">
                  <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>{educationData.currentStatus}</span>
                </div>
              </div>

              {/* Degree & Specialization Details */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                    Degree Program
                  </div>
                  <div className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                    {educationData.degree} in {educationData.branch}
                  </div>
                  <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-md bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-xs font-mono text-[#d0bcff]">
                    <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Specialization: {educationData.specialization}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed pt-2">
                  {educationData.description}
                </p>
              </div>

              {/* Core Coursework Grid */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-white">
                  <BookOpen className="w-4 h-4 text-[#38BDF8]" />
                  <span>RELEVANT ACADEMIC COURSEWORK</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {educationData.keyCoursework.map((course, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#080D1C]/60 border border-white/5 text-xs text-[#dee1f7]"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span className="font-mono">{course}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Secondary Schooling Card: St Antony Girls School */}
            {educationData.schoolEducation && (
              <div className="cyber-glass rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-colors shadow-xl relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#38BDF8]/20 to-[#8B5CF6]/20 border border-[#38BDF8]/40 flex items-center justify-center text-[#38BDF8]">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {educationData.schoolEducation.institution}
                      </h3>
                      <div className="font-mono text-xs text-[#38BDF8] mt-0.5">
                        {educationData.schoolEducation.level}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#151C2E] border border-white/10 text-xs font-mono text-[#dee1f7]">
                    <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>{educationData.schoolEducation.period}</span>
                  </div>
                </div>

                <p className="text-sm text-[#94A3B8] leading-relaxed mt-5">
                  {educationData.schoolEducation.description}
                </p>
              </div>
            )}
          </div>

          {/* Academic Milestones Side Strip */}
          <div className="lg:col-span-4 space-y-4">
            <div className="cyber-glass rounded-2xl p-6 border border-white/10 shadow-lg space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                <Award className="w-4 h-4" />
                <span>PROGRAM HIGHLIGHTS</span>
              </div>

              <div className="space-y-3">
                {educationData.academicHighlights.map((item, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#151C2E]/60 border border-white/5 space-y-1"
                  >
                    <div className="font-mono text-xs text-[#38BDF8]">
                      {item.title}
                    </div>
                    <div className="font-display font-medium text-sm text-white">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Verification Stamp */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span>Status: Enrolled & Active</span>
                <span className="text-[#10B981]">Verified Academic</span>
              </div>
            </div>

            {/* Academic Achievement Card */}
            {educationData.achievements && educationData.achievements.length > 0 && (
              <div className="cyber-glass rounded-2xl p-6 border border-[#38BDF8]/25 shadow-lg space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <Sparkles className="w-4 h-4" />
                  <span>ACHIEVEMENT</span>
                </div>
                {educationData.achievements.map((ach, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#151C2E]/60 border border-white/5 space-y-1">
                    <div className="font-display font-semibold text-sm text-white">
                      {ach.title}
                    </div>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* University Environment Note */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#151C2E]/80 to-[#080D1C] border border-[#8B5CF6]/20 text-xs text-[#94A3B8] leading-relaxed">
              <span className="text-white font-medium block mb-1">
                About REVA University:
              </span>
              Established tech university located in Bengaluru, providing research-driven computational labs, advanced computing centers, and student innovation hubs.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
