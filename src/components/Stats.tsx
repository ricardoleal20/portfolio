import React from 'react';
import { motion } from 'motion/react';

export const Stats: React.FC = () => {
  const stats = [
    {
      value: '6+',
      label: 'Years of Technical Leadership',
      detail: 'Designing distributed backend systems, cloud platforms, and AI-enabled workflows.',
    },
    {
      value: '50%',
      label: 'Development Effort Reduced',
      detail: 'Through internal package generalization and reusable backend architecture patterns.',
    },
    {
      value: 'Multi-GB',
      label: 'Data Ingestion Workloads',
      detail: 'Orchestrated via Temporal state machines, Kafka streams, and high-performance APIs.',
    },
    {
      value: '1',
      label: 'Published Paper (Springer)',
      detail: 'Stochastic Diffusion Adaptive Optimization, Discover Analytics (2026).',
    },
  ];

  return (
    <section className="bg-bg py-16 md:py-24 border-b border-stroke/40">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col border-l border-stroke pl-6 py-2"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl font-display text-text-primary tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="text-sm font-medium text-text-primary mt-2">
                {item.label}
              </span>
              <p className="text-xs text-muted mt-1 leading-relaxed font-light">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
