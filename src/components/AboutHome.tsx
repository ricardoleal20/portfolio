import React from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Cat,
  Shield,
  Workflow,
  Compass,
  Zap,
} from 'lucide-react';
import gatoImg from '../assets/images/gato.jpeg';

export const AboutHome: React.FC = () => {
  return (
    <section className="bg-bg py-16 md:py-24 border-b border-stroke/40">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Leadership & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#89AACC]" />
              <span className="text-xs text-[#89AACC] uppercase tracking-[0.3em] font-mono font-medium">
                Who I Am & How I Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-tight font-light leading-snug">
              Software Architect & Technical Leader with a{' '}
              <span className="font-display italic text-[#89AACC]">computational physicist</span> mind.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted font-light leading-relaxed">
              <p>
                I approach software architecture with the first-principles discipline of a physicist and the rigorous
                formulations of an applied mathematician. With over 6 years of software engineering leadership, my work
                centers on designing distributed systems, mission-critical event orchestration, and data-intensive pipelines.
              </p>
              <p>
                As an engineering lead, I believe in <span className="text-text-primary font-medium">owning systems end-to-end</span>:
                from technical discovery and whiteboard architecture to high-test-coverage implementations, containerized CI/CD,
                and production observability. I take pride in mentoring engineers, standardizing backend patterns to cut development
                fatigue, and choosing robust paradigms—such as Temporal workflow state and Rust task orchestration—over fragile patches.
              </p>
            </div>

            {/* Quick Core Identity Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="flex items-start gap-2.5 text-xs text-muted">
                <Workflow className="w-4 h-4 text-[#89AACC] mt-0.5 shrink-0" />
                <span>Modernizing distributed orchestration (Temporal, Kafka, gRPC).</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-muted">
                <Cpu className="w-4 h-4 text-[#89AACC] mt-0.5 shrink-0" />
                <span>Optimization & Operations Research (MILP, heuristics, genetic).</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-muted">
                <Layers className="w-4 h-4 text-[#89AACC] mt-0.5 shrink-0" />
                <span>Multi-language engineering: Python, Rust, TypeScript, C++, Go.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-muted">
                <Cat className="w-4 h-4 text-[#89AACC] mt-0.5 shrink-0" />
                <span>Devoted cat lover with a Siamese cat keeping me company.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Siamese Cat & Scientific Workbench (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[600px] max-w-full rounded-2xl bg-surface border border-stroke p-4 sm:p-5 shadow-xl overflow-hidden group">
              {/* Photo */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black/60 mb-3.5 border border-white/5">
                <img
                  src={gatoImg}
                  alt="Ricardo's Siamese cat Gato"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#89AACC] bg-black/60 px-2 py-0.5 rounded backdrop-blur-md">
                    Home Workstation Companion
                  </span>
                  <div className="text-base sm:text-lg font-display italic text-white mt-1">
                    Gato · The Siamese Co-Pilot
                  </div>
                </div>
              </div>

              {/* Bio quote */}
              <div className="space-y-1.5 p-1">
                <div className="text-xs font-mono text-muted uppercase tracking-wider">
                  Beyond Architecture & Code
                </div>
                <p className="text-xs sm:text-sm text-muted font-light leading-relaxed">
                  When I'm not architecting distributed task queues or writing papers on stochastic optimization,
                  I enjoy running Molecular Dynamics simulations of nanostructures, exploring applied math puzzles,
                  and relaxing with Gato.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
