import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Github,
  Globe,
  Cpu,
  CheckCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { OpenSourceProject } from '../types/portfolio';

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    id: 'chopflow',
    name: 'ChopFlow',
    tagline: 'High-Performance Distributed Task Queue & Orchestration Engine in Rust',
    description:
      'An open-source distributed task queue engineered from scratch in Rust with durable SQLite WAL state, pull-based worker dispatch, gRPC/HTTP APIs, multi-language SDKs, and native MCP agent execution.',
    tags: ['Rust', 'Distributed Systems', 'gRPC', 'SQLite WAL', 'Python', 'Java', 'MCP', 'Tauri'],
    githubUrl: 'https://github.com/ricardoleal20/chopflow',
    websiteUrl: 'https://chopflow.ricardoleal20.dev',
    features: [
      'Durable task state, pull-based worker dispatch, leases, acknowledgments, retries, dead-lettering, priorities, scheduling, and resource-aware routing.',
      'Explicit failure and recovery semantics using persistent SQLite WAL storage and broker reconciliation to recover in-flight workloads after process crashes without dropping tasks.',
      'Multi-language SDKs around a zero-cost Rust core, exposing gRPC and HTTP APIs alongside native Rust, Python, and Java clients.',
      'Production-oriented observability with real-time throughput/latency metrics, embedded React web dashboard, and desktop Tauri interface.',
      'Native Model Context Protocol (MCP) server integration, allowing AI agents to enqueue, inspect, and trigger distributed workflows.',
    ],
    architectureDetails: [
      'Rust core engine with Tokio async runtime & zero-copy serialization',
      'SQLite in Write-Ahead Logging (WAL) mode for local ACID durability and low latency',
      'Broker-side heartbeat lease reconciliation preventing duplicate execution and silent stalls',
    ],
    metrics: [
      { label: 'Core Language', value: 'Rust' },
      { label: 'Protocols', value: 'gRPC / HTTP' },
      { label: 'AI Integration', value: 'MCP Native' },
    ],
  },
  {
    id: 'research-core',
    name: 'Research Core',
    tagline: 'Local-First AI Research Workspace & Literature Triage for macOS',
    description:
      'A local-first scientific workspace that integrates academic literature management, AI-assisted paper triage, and research notes via the Model Context Protocol (MCP) while preserving total user data privacy.',
    tags: ['TypeScript', 'Model Context Protocol (MCP)', 'LLMs', 'Zotero', 'arXiv', 'Local-First'],
    githubUrl: 'https://github.com/ricardoleal20/research-core',
    features: [
      'Local-first research environment for macOS that keeps all PDFs, annotations, and vector indices strictly stored on local disk.',
      'Full Model Context Protocol (MCP) server integration connecting local tools with Zotero, arXiv, Semantic Scholar, and local file systems.',
      'Agent-assisted workflows for rapid paper triage, automated literature review synthesis, reference organization, and actionable experiment tracking.',
      'High-speed full-text search, citation cross-referencing, and private LLM prompt augmentations.',
    ],
    architectureDetails: [
      'TypeScript architecture with clean separation between UI and local filesystem tools',
      'MCP stdio protocol for secure bidirectional tool invocation with desktop AI agents',
      'Local vector and SQLite cache for zero-cloud latency and complete privacy',
    ],
    metrics: [
      { label: 'Stack', value: 'TypeScript' },
      { label: 'Ecosystem', value: 'MCP / Zotero' },
      { label: 'Data Model', value: 'Local-First' },
    ],
  },
];

export const OpenSource: React.FC = () => {
  // Retracted projects state (empty by default so initial view is rich, but collapsible on demand)
  const [retractedProjectIds, setRetractedProjectIds] = useState<string[]>([]);

  const toggleRetract = (id: string) => {
    setRetractedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  return (
    <section id="opensource" className="bg-bg py-20 md:py-28 border-b border-stroke/40">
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
              Open Source Systems & Tooling
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight font-light">
            Open <span className="font-display italic text-[#89AACC]">source</span>
          </h2>

          <p className="text-sm sm:text-base text-muted max-w-2xl mt-3 font-light leading-relaxed">
            Open source distributed infrastructure, task orchestration engines, and developer-first AI tooling
            designed, architected, and actively maintained by Ricardo Leal.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="space-y-8">
          {OPEN_SOURCE_PROJECTS.map((project) => {
            const isRetracted = retractedProjectIds.includes(project.id);
            return (
              <div
                key={project.id}
                className="rounded-3xl bg-surface border border-stroke p-6 sm:p-8 md:p-9 shadow-2xl space-y-6 transition-all duration-300 hover:border-white/20"
              >
                {/* Header Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stroke pb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-3xl sm:text-4xl font-display italic text-text-primary">
                        {project.name}
                      </h3>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Active
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#89AACC] font-light mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Actions & Retract Toggle */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl text-xs font-mono px-4 py-2.5 bg-surface border border-stroke hover:border-white/40 text-text-primary transition-all hover:scale-105"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                      <ExternalLink className="w-3 h-3 text-muted" />
                    </a>

                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl text-xs font-mono px-4 py-2.5 bg-text-primary text-bg hover:bg-white transition-all hover:scale-105 font-medium"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Project Website</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {/* Retract / Expand Button (Icon-only) */}
                    <button
                      type="button"
                      onClick={() => toggleRetract(project.id)}
                      className={`w-10 h-10 rounded-full border border-stroke bg-surface flex items-center justify-center text-muted transition-all duration-300 hover:border-white/30 hover:text-white ${
                        !isRetracted ? 'rotate-180 text-white bg-stroke/60 border-white/20' : ''
                      }`}
                      aria-label={isRetracted ? 'Expand details' : 'Retract details'}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Primary Description (Always visible) */}
                <p className="text-sm sm:text-base text-muted/95 leading-relaxed font-light">
                  {project.description}
                </p>

                {/* Expandable Details */}
                <AnimatePresence>
                  {!isRetracted && (
                    <motion.div
                      key="project-details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden space-y-6 pt-2"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Key Features Bullet List */}
                        <div className="lg:col-span-8 space-y-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary flex items-center gap-2">
                            <Cpu className="w-3.5 h-3.5 text-[#89AACC]" />
                            <span>Architectural Highlights & Capabilities</span>
                          </h4>
                          <ul className="space-y-2.5">
                            {project.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-muted font-light leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Architectural Invariants Card */}
                        <div className="lg:col-span-4 p-5 rounded-2xl bg-black/40 border border-stroke space-y-5">
                          <div className="space-y-3">
                            <span className="text-[11px] font-mono text-[#89AACC] uppercase tracking-wider block">
                              Core Engineering Invariants
                            </span>
                            <div className="space-y-2.5 text-xs text-muted font-light">
                              {project.architectureDetails.map((detail, idx) => (
                                <div key={idx} className="flex items-start gap-2">
                                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                                  <span>{detail}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Micro Metrics */}
                          <div className="pt-3 border-t border-white/5 grid grid-cols-3 gap-2 text-center">
                            {project.metrics.map((m, i) => (
                              <div key={i} className="p-2 rounded-lg bg-surface/50">
                                <div className="text-xs sm:text-sm font-mono font-medium text-text-primary">
                                  {m.value}
                                </div>
                                <div className="text-[10px] text-muted font-mono uppercase mt-0.5">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Tags / Stack */}
                      <div className="pt-4 border-t border-stroke flex flex-wrap gap-2">
                        {project.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-mono text-muted bg-surface/80 border border-white/5 px-3 py-1 rounded-lg"
                          >
                            #{t}
                          </span>
                        ))}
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
