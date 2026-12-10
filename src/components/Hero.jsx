import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Terminal, Code2, ArrowUpRight, Cpu } from 'lucide-react';
import { personalData } from '../data/portfolioData.js';

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typewriter effect for animated headline
  useEffect(() => {
    const currentPhrase = personalData.animatedPhrases[phraseIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
        if (displayedText.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % personalData.animatedPhrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex]);

  // Interactive Neural Network Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes
    const nodeCount = Math.min(38, Math.floor(width / 25));
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1.5,
        color: Math.random() > 0.4 ? '#8B5CF6' : '#38BDF8'
      });
    }

    let mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = 1 - dist / 110;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }

        // Mouse attraction / link
        if (mouse.active) {
          const mdx = nodes[i].x - mouse.x;
          const mdy = nodes[i].y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 140) {
            const mAlpha = 1 - mdist / 140;
            ctx.strokeStyle = `rgba(56, 189, 248, ${mAlpha * 0.45})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Draw particle
        ctx.fillStyle = nodes[i].color;
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, nodes[i].radius, 0, Math.PI * 2);
        ctx.fill();

        // Update positions
        nodes[i].x += nodes[i].vx;
        nodes[i].y += nodes[i].vy;

        if (nodes[i].x < 0 || nodes[i].x > width) nodes[i].vx *= -1;
        if (nodes[i].y < 0 || nodes[i].y > height) nodes[i].vy *= -1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center cosmic-grid-bg overflow-hidden">
      {/* Interactive Background Canvas */}
      <div className="absolute inset-0 z-0 pointer-events-auto opacity-75">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Atmospheric Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151C2E]/80 border border-[#8B5CF6]/30 backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="font-mono text-xs font-medium text-[#dee1f7] tracking-wide">
                {personalData.statusBadge}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                {personalData.headline}
              </h1>
              
              {/* Animated Rotating Sub-headline */}
              <div className="h-12 sm:h-14 flex items-center">
                <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#d0bcff] via-[#8B5CF6] to-[#38BDF8]">
                  {displayedText}
                </span>
                <span className="w-0.5 h-8 ml-1 bg-[#38BDF8] animate-pulse" />
              </div>
            </div>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              {personalData.bio}
            </p>

            {/* Personal Tagline Card */}
            <div className="p-4 rounded-xl bg-[#151C2E]/60 border border-[#8B5CF6]/20 backdrop-blur-sm max-w-2xl">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <p className="font-display italic text-sm sm:text-base text-[#dee1f7]/90 font-medium">
                  "{personalData.tagline}"
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold font-display text-white rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#7c3aed] to-[#6d28d9] hover:from-[#9d71ff] hover:to-[#7c3aed] border border-violet-400/30 transition-all duration-200 shadow-lg shadow-[#8B5CF6]/25 hover:shadow-xl hover:shadow-[#8B5CF6]/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowUpRight className="w-4 h-4 text-violet-200" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold font-display text-[#38BDF8] rounded-lg bg-[#151C2E]/70 hover:bg-[#151C2E] border border-[#38BDF8]/35 hover:border-[#38BDF8] transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Let's Connect</span>
                <Mail className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-4 pt-2">
              <span className="font-mono text-xs text-[#94A3B8] tracking-wider uppercase">
                Find Me On:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-[#dee1f7] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-[#dee1f7] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalData.contact.email}`}
                  className="p-2.5 rounded-lg bg-[#151C2E] border border-white/10 text-[#dee1f7] hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                  aria-label="Direct Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Cybernetic Computational Bento Widget */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md relative">
              
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#8B5CF6]/30 via-[#38BDF8]/20 to-[#8B5CF6]/30 blur-xl opacity-75" />

              {/* Main Interactive Telemetry Card */}
              <div className="relative rounded-2xl bg-[#0E1322]/90 border border-[#8B5CF6]/30 p-5 shadow-2xl backdrop-blur-xl">
                
                {/* Header Strip */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="font-mono text-xs text-[#94A3B8] ml-2">
                      ml_pipeline.py
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#151C2E] border border-white/5 font-mono text-[11px] text-[#38BDF8]">
                    <Cpu className="w-3 h-3" />
                    <span>CUDA : READY</span>
                  </div>
                </div>

                {/* Code Window Snippet */}
                <div className="mt-4 p-3.5 rounded-lg bg-[#080D1C] border border-white/5 font-mono text-xs leading-relaxed overflow-x-auto text-left">
                  <p className="text-[#94A3B8]">
                    <span className="text-[#8B5CF6]">import</span> torch
                    <br />
                    <span className="text-[#8B5CF6]">import</span> torch.nn <span className="text-[#8B5CF6]">as</span> nn
                  </p>
                  <p className="text-white mt-1">
                    <span className="text-[#38BDF8]">class</span> <span className="text-amber-300">NeuralEngine</span>(nn.Module):
                  </p>
                  <p className="text-[#94A3B8] pl-4">
                    <span className="text-[#8B5CF6]">def</span> <span className="text-sky-300">__init__</span>(self):
                    <br />
                    &nbsp;&nbsp;super().<span className="text-sky-300">__init__</span>()
                    <br />
                    &nbsp;&nbsp;self.curiosity = <span className="text-emerald-400">float('inf')</span>
                    <br />
                    &nbsp;&nbsp;self.model = <span className="text-amber-300">nn.Sequential</span>(
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;nn.Linear(<span className="text-purple-300">128</span>, <span className="text-purple-300">256</span>),
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;nn.GELU(),
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;nn.Linear(<span className="text-purple-300">256</span>, <span className="text-purple-300">64</span>)
                    <br />
                    &nbsp;&nbsp;)
                  </p>
                  <p className="text-emerald-400 mt-2 font-mono text-[11px]">
                    # Status: Learning & Building @ REVA University
                  </p>
                </div>

                {/* Model Metrics Bento Grid */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-3 rounded-xl bg-[#151C2E]/80 border border-white/5">
                    <div className="font-mono text-[11px] text-[#94A3B8]">Specialization</div>
                    <div className="font-display font-bold text-lg text-white mt-0.5">AI & Machine Learning</div>
                    <div className="font-mono text-[10px] text-[#38BDF8] mt-1">REVA University</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#151C2E]/80 border border-white/5">
                    <div className="font-mono text-[11px] text-[#94A3B8]">Academic Level</div>
                    <div className="font-display font-bold text-lg text-white mt-0.5">2nd Year B.Tech</div>
                    <div className="font-mono text-[10px] text-emerald-400 mt-1">Actively Building</div>
                  </div>
                </div>

                {/* Live Node Telemetry Footer */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    <span className="font-mono text-[11px] text-[#dee1f7]">Interactive Node Matrix</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#94A3B8]">
                    Move cursor to link nodes
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 lg:mt-20 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll to About section"
          >
            <span>DISCOVER MORE</span>
            <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5 group-hover:border-[#38BDF8] transition-colors">
              <div className="w-1.5 h-2 rounded-full bg-[#38BDF8] animate-bounce" />
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}
