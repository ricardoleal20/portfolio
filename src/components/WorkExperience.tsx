import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  GraduationCap,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';
import { WorkRole, EducationItem } from '../types/portfolio';

export const WORK_ROLES: WorkRole[] = [
  {
    id: 'chubb-sr-engineer',
    company: 'Chubb',
    role: 'Sr. Software Engineer — Team Lead',
    period: 'April 2025 – Present',
    location: 'Monterrey, Nuevo León',
    type: 'Full-time · Enterprise Insurance Systems',
    architecturalImpact:
      'Lead the transition of North American Claims Ingestion from monolithic Kafka queues to Temporal workflow execution with explicit state, automatic retries, and AI-enabled document triage.',
    highlights: [
      'Lead the architecture and end-to-end development of new backend services within North American Claims Ingestion, from technical discovery and system design through production rollout.',
      'Own the modernization of legacy claims-processing systems, redesigning and refactoring existing tooling to improve performance, maintainability, and scalability rather than incrementally patching legacy code.',
      'Drive architectural decisions for distributed ingestion and orchestration workflows, migrating Kafka-based processing patterns toward Temporal-based execution models with explicit workflow state, retries, and failure recovery.',
      'Provide technical direction for new initiatives by defining engineering standards, architecture templates, and development patterns used by other engineers across the team.',
      'Design and introduce AI-enabled engineering capabilities, including Model Context Protocol (MCP) integrations, AI-assisted development workflows, and automated claims analysis.',
      'Partner with Product Owners and engineering stakeholders to translate complex business requirements into technical designs, identify implementation risks, and define delivery strategies.',
      'Modernize CI/CD pipelines and automated validation tooling, reducing release failure rates and operational overhead.',
    ],
    technologies: [
      'Temporal',
      'Python',
      'Kafka',
      'Distributed Systems',
      'MCP (Model Context Protocol)',
      'Docker',
      'CI/CD',
      'Enterprise Architecture',
    ],
  },
  {
    id: 'valiot-software-lead',
    company: 'Valiot',
    role: 'Software Lead — Module Owner',
    period: 'October 2024 – April 2025',
    location: 'Remote',
    type: 'Full-time · Supply Chain SaaS Platform',
    architecturalImpact:
      'Directed engineering roadmap and core architectural vision for ValueChainOS platform, mentoring 4 backend engineers and cutting development effort by 50% through package standardization.',
    highlights: [
      'Led a team of 4 backend engineers, defining the technical roadmap and architectural direction of the ValueChainOS platform for data-intensive enterprise workflows.',
      'Served as the primary technical liaison between clients, Product Managers, and Product Owners, translating complex industrial planning needs into scalable backend architectures.',
      'Designed and oversaw high-performance APIs and distributed pipelines handling multi-GB data workloads under strict reliability and correctness constraints.',
      'Architected and implemented optimization systems (constraint-based, heuristic, genetic, and linear models) enabling clients to execute large-scale planning with lower error rates and higher throughput.',
      'Owned CI/CD strategy and implementation, including PR validation pipelines, automated Docker-based deployments, Kubernetes releases, and package versioning automation.',
      'Drove MVP development for new institutional tools, establishing technical foundations before delegating implementation, defining tasks and mentoring through thorough code reviews.',
      'Standardized internal backend packages and development patterns, reducing development effort by 50% and improving cross-team maintainability.',
    ],
    technologies: [
      'Team Leadership',
      'Python',
      'TypeScript',
      'Optimization (OR/MILP/Genetic)',
      'Kubernetes',
      'Docker',
      'CI/CD Automation',
      'Distributed Pipelines',
    ],
  },
  {
    id: 'valiot-architect',
    company: 'Valiot',
    role: 'Sr. Software Engineer — Software Architect',
    period: 'September 2022 – October 2024',
    location: 'Remote',
    type: 'Full-time · Architecture & Mathematical Problem Solving',
    architecturalImpact:
      'Engineered distributed task queue systems in Python and built mathematical solvers (linear, heuristic, genetic) for constraints-based industrial scheduling problems.',
    highlights: [
      'Led backend development of the ValueChainOS product team using Python and TypeScript, creating and optimizing APIs for data retrieval while mitigating data complexity issues.',
      'Developed interfaces and tools to solve mathematical problems, including constraints-based problems using heuristic, genetic, and linear algorithms.',
      'Streamlined product implementation by generalizing internal packages, reducing cross-team development workload by at least 50%.',
      'Built and maintained containerized CI/CD deployment pipelines ensuring high availability and reliability across production environments.',
      'Took ownership of product development for Python distributed task queue systems, handling all team internal task operations.',
      'Designed scalable system architectures for API-heavy enterprise applications.',
    ],
    technologies: [
      'Python',
      'TypeScript',
      'Distributed Task Queues',
      'Operations Research',
      'API Design',
      'Docker',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    id: 'valiot-software-engineer',
    company: 'Valiot',
    role: 'Software Engineer',
    period: 'June 2021 – September 2022',
    location: 'Remote',
    type: 'Full-time · Data Reliability & Backend Engineering',
    architecturalImpact:
      'Established data validation, automated preprocessing pipelines, and high test coverage (>90%) to eliminate data transmission failures between services.',
    highlights: [
      'Developed mechanisms for monitoring and evaluating diverse client datasets, detecting invalid parameters and client-reported errors to provide automated corrective recommendations.',
      'Designed and executed tailored data cleaning techniques and preprocessing approaches for industrial clients.',
      'Maintained test coverage of at least 90% across backend modules with thorough unit and integration testing.',
      'Built Python bridging tools between backend, frontend, and client services to resolve critical data transmission failures.',
    ],
    technologies: [
      'Python',
      'Data Cleaning',
      'Unit Testing (Pytest)',
      'API Integration',
      'PostgreSQL',
      'FastAPI',
    ],
  },
  {
    id: 'uanl-research-assistant',
    company: 'Facultad de Ciencias Físico Matemáticas, UANL',
    role: 'Research Assistant — Computational Physics',
    period: 'February 2020 – June 2021',
    location: 'Nuevo León, México',
    type: 'Academic Research · High-Performance Computing (HPC)',
    architecturalImpact:
      'Developed Molecular Dynamics simulations for novel nanostructures using LAMMPS and Python on high-performance computing clusters.',
    highlights: [
      'Developed simulations of various materials to analyze atomic behavior and phase reactions using Molecular Dynamics techniques programmed in Python and LAMMPS.',
      'Improved simulation execution time and convergence using optimization techniques such as gradient descent and line search methods.',
      'Programmed custom Python workflows for nanostructure generation, manipulation, and predictive state changes.',
      'Utilized HPC (High-Performance Computing) clusters with parallel job scheduling to maximize computational efficiency.',
    ],
    technologies: [
      'Python',
      'LAMMPS',
      'Molecular Dynamics',
      'HPC Clusters',
      'Optimization Techniques',
      'Scientific Computing',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MSc. Computational Science and Applied Mathematics',
    institution: 'Universidad Internacional de la Rioja (UNIR)',
    period: 'October 2023 – March 2025',
    location: 'México',
    details:
      'Specialization in API development, CI/CD techniques, and software patterns for industrial solutions.',
  },
  {
    degree: 'BSc. Physics',
    institution: 'Universidad Autónoma de Nuevo León (UANL)',
    period: 'August 2017 – December 2021',
    location: 'México',
    details:
      'Specialization in Computational Physics, focusing on materials science, molecular dynamics, and data analysis.',
  },
];

export const WorkExperience: React.FC = () => {
  // Store set of open role IDs; current position open by default
  const [openRoleIds, setOpenRoleIds] = useState<string[]>([WORK_ROLES[0].id]);

  const toggleRole = (id: string) => {
    setOpenRoleIds((prev) =>
      prev.includes(id) ? prev.filter((rId) => rId !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="bg-bg py-20 md:py-28 border-b border-stroke/40">
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#89AACC]" />
            <span className="text-xs text-[#89AACC] uppercase tracking-[0.3em] font-mono font-medium">
              Career Trajectory & Track Record
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight font-light">
            Profesional <span className="font-display italic text-[#89AACC]">timeline</span>
          </h2>

          <p className="text-sm sm:text-base text-muted max-w-2xl mt-3 font-light leading-relaxed">
            Leading engineering teams, defining architecture standards, modernizing distributed systems, and
            delivering enterprise platforms with measurable reliability.
          </p>
        </motion.div>

        {/* In-Place Expandable Work Roles Timeline */}
        <div className="space-y-5">
          {WORK_ROLES.map((role, idx) => {
            const isOpen = openRoleIds.includes(role.id);
            return (
              <div
                key={role.id}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-surface border-white/20 shadow-2xl shadow-black/50'
                    : 'bg-surface/40 border-stroke/70 hover:bg-surface/70 hover:border-white/10'
                }`}
              >
                {/* Header (Clickable in place) */}
                <button
                  type="button"
                  onClick={() => toggleRole(role.id)}
                  className="w-full p-6 sm:p-7 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none focus-visible:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-surface border border-stroke flex items-center justify-center text-[#89AACC] shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#89AACC]">
                        <span className="font-semibold text-white">{role.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.type}</span>
                        <span aria-hidden="true" className="hidden sm:inline">·</span>
                        <span className="text-muted hidden sm:inline">{role.location}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-medium text-text-primary">
                        {role.role}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-14 sm:pl-0">
                    <div className="flex items-center gap-1.5 text-xs text-muted font-mono">
                      <Calendar className="w-3.5 h-3.5 text-[#89AACC]" />
                      <span>{role.period}</span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full border border-stroke bg-surface flex items-center justify-center text-muted transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white border-white/30' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Inline Expanded Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-7 sm:px-8 sm:pb-8 pt-2 border-t border-stroke/60 space-y-6">
                        {/* Architectural Impact Callout */}
                        {role.architecturalImpact && (
                          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs sm:text-sm text-text-primary/95 leading-relaxed font-light">
                            <span className="text-[#89AACC] font-medium font-mono uppercase tracking-wide mr-2">
                              Architectural Impact:
                            </span>
                            {role.architecturalImpact}
                          </div>
                        )}

                        {/* Responsibilities & Achievements */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-muted">
                            Key Responsibilities & Deliverables:
                          </h4>
                          <ul className="space-y-2.5">
                            {role.highlights.map((item, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-3 text-xs sm:text-sm text-muted font-light leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#89AACC] mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack */}
                        <div className="pt-3 border-t border-stroke/50 space-y-2">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
                            Technologies, Tools & Standards:
                          </span>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {role.technologies.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-xs font-mono text-text-primary bg-stroke/40 border border-white/5 px-3 py-1 rounded-lg"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Education & Certifications Subsection */}
        <div className="mt-20 pt-16 border-t border-stroke/50">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-5 h-5 text-[#89AACC]" />
            <h3 className="text-xl sm:text-2xl font-light text-text-primary">
              Education & <span className="font-display italic text-[#89AACC]">certifications</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface/40 border border-stroke/70 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#89AACC]">
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
                <h4 className="text-base sm:text-lg font-medium text-text-primary">
                  {edu.degree}
                </h4>
                <div className="text-xs text-muted/80 font-medium">
                  {edu.institution}
                </div>
                <p className="text-xs text-muted font-light pt-1 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          {/* Diplomas */}
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 text-xs font-mono px-4 py-2.5 rounded-xl bg-surface/60 border border-stroke text-text-primary">
              <Award className="w-4 h-4 text-[#89AACC]" />
              <span>Certified Scrum Developer (PSD I)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono px-4 py-2.5 rounded-xl bg-surface/60 border border-stroke text-text-primary">
              <Award className="w-4 h-4 text-[#89AACC]" />
              <span>Data Science Diploma</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
