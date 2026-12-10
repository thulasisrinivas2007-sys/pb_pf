import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, Eye } from 'lucide-react';
import { projectsData } from '../data/portfolioData.js';
import ProjectModal from './ProjectModal.jsx';

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const tags = ['All', 'React', 'Full-Stack', 'AI / ML', 'Node.js', 'Supabase', 'JavaScript', 'HTML/CSS'];

  const filteredProjects = projectsData.filter((project) => {
    if (selectedTag === 'All') return true;
    if (selectedTag === 'React') return project.technologies.some((t) => t.includes('React'));
    if (selectedTag === 'Full-Stack') {
      return (
        project.category.toLowerCase().includes('full-stack') ||
        project.technologies.some((t) => t.includes('Node.js') || t.includes('Express') || t.includes('MongoDB') || t.includes('Supabase'))
      );
    }
    if (selectedTag === 'AI / ML') return project.technologies.some((t) => t.includes('AI') || t.includes('ML'));
    if (selectedTag === 'Node.js') return project.technologies.some((t) => t.includes('Node.js') || t.includes('Express'));
    if (selectedTag === 'Supabase') return project.technologies.some((t) => t.includes('Supabase'));
    if (selectedTag === 'JavaScript') return project.technologies.some((t) => t.includes('JavaScript') || t.includes('TypeScript'));
    if (selectedTag === 'HTML/CSS') return project.technologies.some((t) => t.includes('HTML') || t.includes('CSS'));
    return true;
  });

  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background radial lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
              <span>03 / SELECTED WORK</span>
              <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Projects That Turn Ideas Into Reality.
            </h2>
            <p className="text-[#94A3B8] max-w-2xl text-base leading-relaxed">
              A collection of projects through which I explore software development, user experience, programming, and practical problem-solving.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#8B5CF6] text-white shadow-sm shadow-[#8B5CF6]/30 border border-violet-400/50'
                    : 'bg-[#151C2E]/70 text-[#94A3B8] hover:text-white hover:bg-[#151C2E] border border-white/5'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => {
            const isPriority = index === 0 || index === 1;
            return (
              <div
                key={project.id}
                className="cyber-glass rounded-2xl overflow-hidden border border-[#8B5CF6]/20 hover:border-[#38BDF8]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-2xl hover:shadow-[#8B5CF6]/15 hover:-translate-y-1.5"
              >
                <div>
                  {/* Card Header & Technologies */}
                  <div className="p-6 pb-5 bg-[#151C2E]/65 border-b border-white/10 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#080D1C]/85 border border-white/10 font-mono text-[10px] text-[#38BDF8] uppercase tracking-wider">
                        {project.category}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="p-1.5 rounded-lg bg-[#080D1C]/80 hover:bg-[#8B5CF6] text-[#94A3B8] hover:text-white border border-white/10 transition-colors cursor-pointer"
                          title="View Project Details"
                          aria-label={`View details for ${project.title}`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#080D1C]/80 hover:bg-[#8B5CF6] text-[#94A3B8] hover:text-white border border-white/10 transition-colors"
                            title="GitHub Code"
                            aria-label={`View GitHub code for ${project.title}`}
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Technologies & Languages */}
                    <div className="space-y-2">
                      <span className="block font-mono text-[10px] tracking-wider text-[#94A3B8] uppercase">
                        Technologies Used
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#080D1C]/85 text-[#d0bcff] border border-[#8B5CF6]/25 group-hover:border-[#38BDF8]/40 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-2">
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-[#d0bcff] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 pb-6 pt-2 border-t border-white/5 flex items-center justify-between gap-3">
                  {project.codeUrl ? (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94A3B8] hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>View Code</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94A3B8]/60">
                      <Github className="w-3.5 h-3.5" />
                      <span>Repo Link Soon</span>
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#dee1f7] bg-[#151C2E] hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] hover:opacity-90 shadow-sm shadow-[#8B5CF6]/20 transition-opacity"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono text-[#94A3B8]/70 bg-[#151C2E]/70 border border-white/5">
                        <span>Demo Soon</span>
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* GitHub Full Archive Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#151C2E] via-[#0E1322] to-[#151C2E] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#d0bcff] shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-white text-base">
                Explore More Repositories on GitHub
              </h4>
              <p className="text-xs text-[#94A3B8] font-mono mt-0.5">
                https://github.com/thulasisrinivas2007-sys
              </p>
            </div>
          </div>

          <a
            href="https://github.com/thulasisrinivas2007-sys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono text-white bg-[#8B5CF6]/30 hover:bg-[#8B5CF6]/50 border border-[#8B5CF6]/50 transition-colors shrink-0"
          >
            <span>Open GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Project Lightbox / Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
