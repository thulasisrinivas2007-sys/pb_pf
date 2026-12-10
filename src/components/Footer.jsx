import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { personalData, navLinks } from '../data/portfolioData.js';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="relative bg-[#060A16] border-t border-[#8B5CF6]/20 pt-16 pb-12 overflow-hidden">
      {/* Subtle bottom lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-[#8B5CF6]/5 rounded-t-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B5CF6]/20 via-[#151C2E] to-[#38BDF8]/20 border border-[#8B5CF6]/40">
                <span className="font-display font-bold text-lg text-white">
                  {personalData.initials}
                </span>
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-tight">
                {personalData.name}
              </span>
            </div>

            <p className="font-display italic text-sm text-[#d0bcff]">
              "{personalData.tagline}"
            </p>

            <p className="font-mono text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              Designed with Curiosity. Built with Purpose. Second-Year CSE (AI & ML) at REVA University, Bengaluru.
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Navigation Shortcuts
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs text-[#94A3B8] hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Top Button */}
          <div className="md:col-span-3 space-y-4 flex flex-col items-start md:items-end">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Connect Directly
            </span>

            <div className="flex items-center gap-2">
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-white hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-white hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalData.contact.email}`}
                className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-white hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#151C2E] hover:bg-white/10 border border-white/10 text-xs font-mono text-[#dee1f7] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} {personalData.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-center">
            <span>Engineered with React & Tailwind CSS</span>
            <span className="w-1 h-1 rounded-full bg-[#8B5CF6]" />
            <span>Cybernetic Bento Design</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
