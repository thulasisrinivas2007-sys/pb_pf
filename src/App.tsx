/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Goals from './components/Goals.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = [
      'home',
      'about',
      'skills',
      'projects',
      'education',
      'certifications',
      'goals',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#080D1C] text-[#dee1f7] font-sans antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
      {/* Top Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main>
        {/* Home / Hero Section */}
        <Hero />

        {/* 01 / About Me */}
        <About />

        {/* 02 / Technical Skills */}
        <Skills />

        {/* 03 / Selected Projects */}
        <Projects />

        {/* 04 / Education */}
        <Education />

        {/* 05 / Certifications */}
        <Certifications />

        {/* 06 / Goals & What's Next */}
        <Goals />

        {/* 07 / Get In Touch */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
