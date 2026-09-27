import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Profesional' },
    { id: 'research', label: 'Research & Papers' },
    { id: 'opensource', label: 'Open Source' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-bg/90 backdrop-blur-md border-b border-stroke/70 py-3.5 shadow-lg shadow-black/30'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Left: Brand Identity Logo (Monogram) */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center group"
            aria-label="Ricardo Leal Homepage"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-surface border border-stroke flex items-center justify-center font-display italic text-base text-text-primary group-hover:border-[#89AACC]/60 transition-colors">
              RL
            </div>
          </button>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-surface/80 border border-stroke/80 backdrop-blur-md shadow-sm"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-stroke text-white shadow-sm'
                      : 'text-muted hover:text-text-primary hover:bg-stroke/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Social quick links & Contact action */}
          <div className="hidden md:flex items-center gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/ricardoleal20"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl border border-stroke bg-surface/70 hover:bg-stroke flex items-center justify-center text-muted hover:text-text-primary transition-all duration-200 hover:scale-105"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/ricardoleal20"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl border border-stroke bg-surface/70 hover:bg-stroke flex items-center justify-center text-muted hover:text-text-primary transition-all duration-200 hover:scale-105"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 text-[#89AACC]" />
            </a>

            {/* Direct Contact Button */}
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-stroke bg-surface/70 hover:bg-stroke text-xs font-medium text-text-primary hover:text-white transition-all duration-200"
            >
              <Mail className="w-3.5 h-3.5 text-[#89AACC]" />
              <span>Contact</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-surface border border-stroke flex items-center justify-center text-text-primary hover:border-white/30 transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Darkened Backdrop Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Mobile Floating Card Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-4 right-4 z-50 md:hidden rounded-3xl border border-stroke/80 bg-surface/95 backdrop-blur-2xl p-6 shadow-2xl shadow-black/90 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-stroke pb-3">
              <span className="text-[11px] font-mono text-[#89AACC] uppercase tracking-widest">
                Navigation Menu
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full border border-stroke flex items-center justify-center text-muted hover:text-white"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-2xl text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-stroke/70 text-white font-semibold'
                        : 'text-muted hover:text-text-primary hover:bg-stroke/30'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-muted font-mono">→</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-stroke space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://github.com/ricardoleal20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stroke bg-black/40 text-xs font-medium text-text-primary hover:bg-stroke/50"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://linkedin.com/in/ricardoleal20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-stroke bg-black/40 text-xs font-medium text-text-primary hover:bg-stroke/50"
                >
                  <Linkedin className="w-4 h-4 text-[#89AACC]" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-text-primary text-bg font-medium text-xs hover:bg-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Note / Email</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
