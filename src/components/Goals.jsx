import React from 'react';
import { Target, Compass, Sparkles, ArrowRight, Brain, Code2, Server, Flame, Trophy, Terminal } from 'lucide-react';
import { goalsData } from '../data/portfolioData.js';

export default function Goals() {
  const getGoalIcon = (index) => {
    const icons = [Brain, Code2, Terminal, Server, Sparkles, Trophy, Flame];
    return icons[index % icons.length];
  };

  return (
    <section id="goals" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/4 right-1/3 w-[550px] h-[550px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
            <span>06 / WHAT'S NEXT</span>
            <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Always Learning. Always Building.
          </h2>
          <p className="font-mono text-sm text-[#94A3B8] max-w-xl">
            Strategic learning horizons, competitive milestones, and engineering growth targets.
          </p>
        </div>

        {/* Roadmap Timeline / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goalsData.map((goal, index) => {
            const Icon = getGoalIcon(index);
            const isFirst = index === 0;
            return (
              <div
                key={goal.id}
                className={`cyber-glass rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 ${
                  isFirst
                    ? 'border-[#8B5CF6]/40 bg-gradient-to-br from-[#151C2E] via-[#0E1322] to-[#151C2E] md:col-span-2 lg:col-span-1 shadow-lg shadow-[#8B5CF6]/10'
                    : 'border-white/10 hover:border-[#38BDF8]/40'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Top Category & Status */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#151C2E] border border-white/10 font-mono text-[10px] text-[#38BDF8] uppercase tracking-wider">
                      {goal.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#10B981] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      {goal.status}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3 pt-1">
                    <div className="w-9 h-9 rounded-lg bg-[#080D1C] border border-white/10 flex items-center justify-center text-[#8B5CF6] group-hover:text-[#38BDF8] transition-colors shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-[#d0bcff] transition-colors leading-snug">
                      {goal.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {goal.description}
                  </p>

                </div>

                {/* Progress / Step indicator */}
                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>MILESTONE 0{index + 1}</span>
                  <span className="group-hover:translate-x-1 transition-transform text-[#38BDF8] flex items-center gap-1">
                    <span>Target</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Hackathon & Collaboration Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#151C2E]/90 via-[#080D1C] to-[#151C2E]/90 border border-[#8B5CF6]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display font-bold text-lg sm:text-xl text-white">
              Planning a Hackathon or Open-Source Project?
            </h4>
            <p className="text-sm text-[#94A3B8]">
              I am open to teaming up for collegiate hackathons, student projects, and developer initiatives.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-display font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:opacity-90 shadow-md shadow-[#8B5CF6]/20 transition-opacity shrink-0"
          >
            <span>Let's Team Up</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
