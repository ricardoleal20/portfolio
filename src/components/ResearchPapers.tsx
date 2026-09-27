import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  ExternalLink,
  Github,
  Globe,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { PublishedPaper } from '../types/portfolio';

export const PUBLISHED_PAPERS: PublishedPaper[] = [
  {
    id: 'stochastic-diffusion-adaptive-optimization',
    title: 'Stochastic Diffusion Adaptive Optimization, a novel metaheuristic approach',
    authors: ['Ricardo M. Leal Lopez'],
    journal: 'Discover Analytics',
    year: '2026',
    doi: '10.1007/s44257-025-00054-1',
    doiUrl: 'https://doi.org/10.1007/s44257-025-00054-1',
    projectWebsiteUrl: 'https://sdao.papers.ricardoleal20.dev',
    codeRepoUrl: 'https://github.com/ricardoleal20/SDAO',
    field: 'Metaheuristics & Stochastic Optimization',
    summary:
      'Presents a novel metaheuristic optimization algorithm inspired by stochastic diffusion dynamics and adaptive parameter regulation. The method establishes rigorous balance between global exploration and local exploitation, demonstrating competitive convergence speed and robustness across high-dimensional benchmark optimization functions.',
    tags: ['Metaheuristic', 'Stochastic Optimization', 'Applied Math', 'Algorithm Design', 'Computational Benchmark'],
    bibtex: `@article{leal2026stochastic,
  author    = {Leal Lopez, Ricardo M.},
  title     = {Stochastic Diffusion Adaptive Optimization, a novel metaheuristic approach},
  journal   = {Discover Analytics},
  year      = {2026},
  volume    = {3},
  number    = {1},
  doi       = {10.1007/s44257-025-00054-1},
  publisher = {Springer Nature}
}`,
  },
];

export const ResearchPapers: React.FC = () => {
  const [copiedBibId, setCopiedBibId] = useState<string | null>(null);
  // Default expanded so user sees full paper initially, with toggle to collapse
  const [expandedIds, setExpandedIds] = useState<string[]>([PUBLISHED_PAPERS[0].id]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  const handleCopyBibtex = (paper: PublishedPaper, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(paper.bibtex);
    setCopiedBibId(paper.id);
    setTimeout(() => setCopiedBibId(null), 2000);
  };

  return (
    <section id="research" className="bg-bg py-20 md:py-28 border-b border-stroke/40">
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#89AACC]" />
            <span className="text-xs text-[#89AACC] uppercase tracking-[0.3em] font-mono font-medium">
              Publications & Scientific Inquiries
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight font-light">
            Research & <span className="font-display italic text-[#89AACC]">papers</span>
          </h2>

          <p className="text-sm sm:text-base text-muted max-w-2xl mt-3 font-light leading-relaxed">
            Peer-reviewed scientific publications, algorithm design, and ongoing investigations across computational
            physics, optimization theory, and materials modeling.
          </p>
        </motion.div>

        {/* Current Research Focus Line */}
        <div className="mb-10 p-6 sm:p-7 rounded-2xl bg-surface/50 border border-stroke/70 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 text-xs font-mono text-[#89AACC] uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-[#89AACC]" />
            <span>Active Research Focus</span>
          </div>
          <p className="text-sm sm:text-base text-text-primary font-light leading-relaxed">
            Currently conducting independent scientific research in <span className="font-medium text-white">computational physics</span>,
            atomistic <span className="font-medium text-white">molecular dynamics</span>, and <span className="font-medium text-white">stochastic metaheuristic optimization</span>,
            investigating non-equilibrium phase boundaries, interatomic potentials, and large-scale mathematical programming formulations.
          </p>
        </div>

        {/* Published Papers List */}
        <div className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
            Published Scientific Papers
          </div>

          {PUBLISHED_PAPERS.map((paper) => {
            const isExpanded = expandedIds.includes(paper.id);
            return (
              <div
                key={paper.id}
                className={`group rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-surface border-white/20 shadow-2xl shadow-black/50'
                    : 'bg-surface/50 border-stroke/70 hover:bg-surface/80 hover:border-white/10'
                }`}
              >
                {/* Header Row (Clickable card top) */}
                <div
                  onClick={() => toggleExpand(paper.id)}
                  className="p-6 sm:p-8 cursor-pointer select-none flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleExpand(paper.id);
                    }
                  }}
                >
                  <div className="space-y-2">
                    {/* Journal, Year, Field */}
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#89AACC]">
                      <BookOpen className="w-4 h-4" />
                      <span className="font-semibold text-white">{paper.journal}</span>
                      <span className="text-muted" aria-hidden="true">·</span>
                      <span className="text-muted">{paper.year}</span>
                      <span className="text-muted" aria-hidden="true">·</span>
                      <span className="text-muted">{paper.field}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl md:text-3xl text-text-primary tracking-tight font-light leading-snug">
                      {paper.title}
                    </h3>

                    {/* Author */}
                    <div className="text-xs text-muted font-mono">
                      Author: <span className="text-text-primary/90">{paper.authors.join(', ')}</span>
                    </div>
                  </div>

                  {/* Toggle Button (Icon only without literal text) */}
                  <div className="flex items-center sm:justify-end shrink-0 pt-2 sm:pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(paper.id);
                      }}
                      className={`w-10 h-10 rounded-full border border-stroke bg-surface flex items-center justify-center text-muted transition-all duration-300 hover:border-white/30 hover:text-white ${
                        isExpanded ? 'rotate-180 text-white bg-stroke/60 border-white/20' : ''
                      }`}
                      aria-label={isExpanded ? 'Retract paper details' : 'Expand paper details'}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Expanded Details Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="paper-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 sm:px-8 sm:pb-9 pt-1 border-t border-stroke/60 space-y-6">
                        {/* Summary & Contribution */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-muted">
                            Paper Summary & Contribution:
                          </h4>
                          <p className="text-sm sm:text-base text-muted/95 font-light leading-relaxed">
                            {paper.summary}
                          </p>
                        </div>

                        {/* Action Links Bar */}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          {paper.projectWebsiteUrl && (
                            <a
                              href={paper.projectWebsiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl text-xs font-mono px-4 py-2.5 bg-text-primary text-bg hover:bg-white transition-all font-medium shadow-md hover:scale-105"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              <span>Project Website & Summary</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {paper.codeRepoUrl && (
                            <a
                              href={paper.codeRepoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl text-xs font-mono px-4 py-2.5 bg-surface border border-stroke text-text-primary hover:text-white hover:border-white/30 transition-all hover:scale-105"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code Repository</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                            </a>
                          )}

                          <a
                            href={paper.doiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface border border-stroke text-xs font-mono text-muted hover:text-text-primary hover:border-[#89AACC]/60 transition-colors"
                          >
                            <span>DOI: {paper.doi}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#89AACC]" />
                          </a>

                          {/* Copy BibTeX Button (Clean, without raw block) */}
                          <button
                            type="button"
                            onClick={(e) => handleCopyBibtex(paper, e)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-stroke text-xs font-mono text-muted hover:text-text-primary hover:border-[#89AACC]/60 transition-all hover:scale-105"
                          >
                            {copiedBibId === paper.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400 font-medium">BibTeX Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#89AACC]" />
                                <span>Copy BibTeX</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-stroke/50">
                          {paper.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-mono text-muted bg-black/40 border border-white/5 px-2.5 py-1 rounded-md"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
