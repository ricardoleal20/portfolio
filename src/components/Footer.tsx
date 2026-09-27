import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenContactModal?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-bg py-8 border-t border-stroke/40">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        {/* Copyright */}
        <div className="text-xs text-muted/80 font-mono text-center sm:text-left">
          © {new Date().getFullYear()} Ricardo M. Leal Lopez · Technical Leader & Software Architect
        </div>

        {/* Social Links & Back to top */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ricardoleal20"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-text-primary transition-colors flex items-center gap-1.5"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/ricardoleal20"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-text-primary transition-colors flex items-center gap-1.5"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4 text-[#89AACC]" />
            <span>LinkedIn</span>
          </a>

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg border border-stroke bg-surface hover:bg-stroke flex items-center justify-center text-muted hover:text-text-primary transition-all ml-1"
            title="Back to top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
