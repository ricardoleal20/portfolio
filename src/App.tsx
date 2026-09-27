/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutHome } from './components/AboutHome';
import { WorkExperience } from './components/WorkExperience';
import { ResearchPapers } from './components/ResearchPapers';
import { OpenSource } from './components/OpenSource';
import { Stats } from './components/Stats';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Intersection tracking for navbar
  useEffect(() => {
    const sectionIds = ['home', 'experience', 'research', 'opensource', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-bg text-text-primary selection:bg-[#4E85BF]/30 selection:text-white font-body">
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Full-width Responsive Header / Navbar */}
      <Navbar
        activeSection={activeSection}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* 1. Home (Hero & About) */}
        <Hero />

        <AboutHome />

        {/* 2. Profesional (Work Experience & Timeline) */}
        <WorkExperience />

        {/* 3. Research & Papers */}
        <ResearchPapers />

        {/* 4. Open Source Projects */}
        <OpenSource />

        {/* Career Stats */}
        <Stats />
      </main>

      {/* Footer & Contact */}
      <Footer onOpenContactModal={() => setIsContactOpen(true)} />

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
