import React from 'react';
import { BookOpen, Lightbulb, Wrench, GraduationCap, MapPin, Sparkles, User, ExternalLink } from 'lucide-react';
import { personalData } from '../data/portfolioData.js';
import ResumeActions from './ResumeActions.jsx';

export default function About() {
  const valueIcons = {
    'val-1': BookOpen,
    'val-2': Lightbulb,
    'val-3': Wrench
  };

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
            <span>01 / ABOUT ME</span>
            <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Curiosity Drives My Code.
          </h2>
          <p className="font-mono text-sm text-[#94A3B8] max-w-xl">
            {personalData.supportingTagline}
          </p>
        </div>

        {/* Bento Grid: Bio Narrative & Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="cyber-glass rounded-2xl p-6 relative group overflow-hidden border border-[#8B5CF6]/30 shadow-xl">
              
              {/* Corner tech crosshairs */}
              <div className="absolute top-3 left-3 font-mono text-[9px] text-[#94A3B8]/60">
                LOC: 13.1147° N, 77.6346° E
              </div>
              <div className="absolute top-3 right-3 font-mono text-[9px] text-[#38BDF8]">
                ID: RS-REVA
              </div>

              {/* Student Identity & Credentials (No Image/Placeholder) */}
              <div className="mt-4 p-5 rounded-xl bg-gradient-to-br from-[#151C2E] to-[#0E1322] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{personalData.name}</h3>
                    <p className="text-xs sm:text-sm text-[#38BDF8] font-mono mt-0.5">B.Tech CSE (AI & ML)</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[11px] font-mono text-[#10B981] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    <span>Active Student</span>
                  </div>
                </div>

                <p className="text-xs text-[#94A3B8] leading-relaxed pt-1">
                  {personalData.title}
                </p>
              </div>

              {/* Academic Coordinates Strip */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#8B5CF6]" />
                    Institution:
                  </span>
                  <span className="text-white font-medium">REVA University</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#38BDF8]" />
                    Location:
                  </span>
                  <span className="text-white font-medium">{personalData.contact.location}</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Specialization:
                  </span>
                  <span className="text-white font-medium">Artificial Intelligence & ML</span>
                </div>
              </div>

              {/* View & Download Resume Actions */}
              <div className="mt-5">
                <ResumeActions variant="compact" />
              </div>

            </div>
          </div>

          {/* Right Column: Narrative Prose */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            <div className="cyber-glass rounded-2xl p-6 sm:p-8 border border-white/10 shadow-lg space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#8B5CF6]">
                <User className="w-4 h-4" />
                <span>STUDENT PROFILE & STATEMENT</span>
              </div>

              <div className="space-y-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                {personalData.aboutStory.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "text-white font-medium text-lg sm:text-xl" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tagline footer quote */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-xs text-[#38BDF8]">
                  Brand Personality: Innovative · Curious · Ambitious
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">
                  B.Tech CSE (AI & ML)
                </span>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {personalData.academicMetrics.map((metric, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#151C2E]/60 border border-white/5 hover:border-[#8B5CF6]/30 transition-colors">
                  <div className="font-display font-bold text-xl sm:text-2xl text-white">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[#38BDF8] font-mono mt-0.5">
                    {metric.label}
                  </div>
                  <div className="text-[11px] text-[#94A3B8] mt-1">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Three Personal Value Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Guiding Engineering Principles
            </h3>
            <span className="font-mono text-xs text-[#94A3B8]">
              Core Values
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personalData.personalValues.map((val) => {
              const IconComponent = valueIcons[val.id] || Sparkles;
              return (
                <div
                  key={val.id}
                  className="cyber-glass rounded-2xl p-6 border border-[#8B5CF6]/20 cyber-glass-hover relative group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/10 border border-[#8B5CF6]/30 text-[#d0bcff] group-hover:text-white transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#94A3B8]/60 group-hover:text-[#38BDF8] transition-colors">
                        {val.number}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display font-semibold text-lg text-white group-hover:text-[#d0bcff] transition-colors">
                        {val.title}
                      </h4>
                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#38BDF8]">
                    <span>PRINCIPLE APPLIED</span>
                    <span>ACTIVE FOCUS</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
