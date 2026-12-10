import React, { useState } from 'react';
import {
  Code,
  Code2,
  Cpu,
  Terminal,
  Globe,
  Palette,
  Boxes,
  GitBranch,
  Github,
  Laptop,
  Binary,
  Network,
  Workflow,
  Sparkles,
  Brain,
  LineChart,
  Database,
  Layers,
  Server,
  DatabaseZap,
  Flame,
  Search,
  Filter
} from 'lucide-react';
import { skillsData } from '../data/portfolioData.js';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const iconMap = {
    Code,
    Code2,
    Cpu,
    Terminal,
    Globe,
    Palette,
    Boxes,
    GitBranch,
    Github,
    Laptop,
    Binary,
    Network,
    Workflow,
    Sparkles,
    Brain,
    LineChart,
    Database,
    Layers,
    Server,
    DatabaseZap,
    Flame
  };

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'languages', label: 'Programming' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'tools', label: 'Tools' },
    { id: 'interests', label: 'Areas of Interest' }
  ];

  const filteredCategories = skillsData.categories.filter((cat) => {
    if (selectedCategory !== 'all' && cat.id !== selectedCategory) return false;
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const titleMatch = cat.title.toLowerCase().includes(query);
    const skillMatch = cat.skills.some(
      (s) => s.name.toLowerCase().includes(query) || s.note.toLowerCase().includes(query)
    );
    return titleMatch || skillMatch;
  });

  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#38BDF8]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
              <span>02 / TECHNICAL EXPERTISE</span>
              <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Technologies I Work With.
            </h2>
            <p className="text-[#94A3B8] max-w-2xl text-base">
              A structured overview of core languages, frontend frameworks, developer utilities, and ongoing AI/ML explorations.
            </p>
          </div>

          {/* Interactive Search Field */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Python, React)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#151C2E]/80 border border-white/10 text-white placeholder-[#94A3B8] text-sm focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-all font-mono"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#94A3B8] hover:text-white"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6d3bd7] text-white shadow-md shadow-[#8B5CF6]/20 border border-violet-400/40'
                  : 'bg-[#151C2E]/60 text-[#94A3B8] hover:text-white hover:bg-[#151C2E] border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento Grid Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => {
            const isInterestOrExploring = category.id === 'interests' || category.id === 'backend' || category.id === 'database';
            return (
              <div
                key={category.id}
                className={`cyber-glass rounded-2xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${
                  isInterestOrExploring
                    ? 'border-[#38BDF8]/25 hover:border-[#38BDF8]/60 bg-gradient-to-b from-[#151C2E]/90 to-[#0E1322]'
                    : 'border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 bg-[#151C2E]/70'
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#d0bcff] transition-colors">
                      {category.title}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] px-2 py-0.5 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/20">
                      {category.skills.length} Items
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills List in Category */}
                  <div className="space-y-3">
                    {category.skills
                      .filter((s) => {
                        if (!searchQuery.trim()) return true;
                        const q = searchQuery.toLowerCase();
                        return (
                          s.name.toLowerCase().includes(q) || s.note.toLowerCase().includes(q)
                        );
                      })
                      .map((skill, index) => {
                        const IconComponent = iconMap[skill.icon] || Code2;
                        return (
                          <div
                            key={index}
                            className="p-3 rounded-xl bg-[#080D1C]/60 border border-white/5 hover:border-white/20 transition-all flex items-center justify-between gap-3 group/skill"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[#151C2E] border border-white/10 flex items-center justify-center text-[#8B5CF6] group-hover/skill:text-[#38BDF8] transition-colors">
                                <IconComponent className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-display font-medium text-sm text-white">
                                  {skill.name}
                                </h4>
                                <span className="font-mono text-[11px] text-[#94A3B8]">
                                  {skill.note}
                                </span>
                              </div>
                            </div>

                            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]/50 group-hover/skill:bg-[#38BDF8] transition-colors" />
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>REVA B.Tech Curriculum & Self-Study</span>
                  <span className="text-[#38BDF8]">Practical Usage</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredCategories.length === 0 && (
          <div className="cyber-glass rounded-2xl p-12 text-center max-w-lg mx-auto">
            <Filter className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
            <h4 className="font-display text-lg font-semibold text-white">No technologies found</h4>
            <p className="text-sm text-[#94A3B8] mt-1">
              Try adjusting your search query or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-medium font-display cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
