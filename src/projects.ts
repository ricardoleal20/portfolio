import type { Project } from './types/portfolio';

export const claims: Project = {
  id: 'claims',
  title: 'Claims ingestion',
  org: 'Chubb',
  type: 'Applied AI',
  summary:
    'I’m moving claims processing from Kafka queues to Temporal so the team can track and retry individual steps.',
  intro:
    'When a claim arrives with a stack of documents, the system has to sort them and keep track of what happens next. My team is changing how that work runs at Chubb.',
  parts: [
    [
      'Where AI helps',
      'We use AI to help triage incoming documents. My job is to fit that step into the larger claims workflow, including what to do when a service fails.',
    ],
    [
      'The architecture decision',
      'We’re moving the coordination of work from Kafka-based queues to Temporal. A workflow records which steps finished and which ones need another attempt. That gives the team a place to define recovery for each step.',
    ],
    [
      'Leading the rollout',
      'I work with product owners to identify risks, write the service patterns other engineers use and guide new services from design through deployment.',
    ],
  ],
  stack: 'Python, Temporal, Kafka, MCP',
};

const core: Project = {
  id: 'core',
  title: 'Research Core',
  org: 'Open source',
  type: 'AI agents',
  summary:
    'A Mac app that helps me decide what to read next by linking AI reviews to the papers in my Zotero library.',
  intro:
    'A literature search gives me a long list of papers. The hard part is deciding which ones deserve a careful read and remembering why I saved them.',
  parts: [
    [
      'From a library to a shortlist',
      'Research Core connects to Zotero, arXiv and Semantic Scholar through the Model Context Protocol. A review agent can work through a set of references and cite the papers behind its recommendations.',
    ],
    [
      'What stays on the Mac',
      'A local SQLite database stores references, reviews, conversations and follow-up tasks together. I can run a model locally with Ollama or connect an external provider and choose what to send.',
    ],
  ],
  stack: 'Tauri, Rust, TypeScript, SQLite, MCP, Ollama',
  github: 'https://github.com/ricardoleal20/research-core',
};

export const modena: Project = {
  id: 'modena',
  title: 'MODENA',
  org: 'Open source',
  type: 'Computational physics',
  summary:
    'A molecular dynamics engine in Rust. Its browser interface lets you watch atoms move as the simulation runs.',
  intro:
    'When I worked on molecular dynamics at UANL, I used Python and LAMMPS on a computing cluster. Building my own engine lets me study the numerical choices behind a trajectory.',
  parts: [
    [
      'Watching a simulation',
      'I can set up a simulation in Workbench and watch the atoms move in my browser. MODENA also writes coordinates and thermodynamic data to disk so I can compare runs in Python.',
    ],
    [
      'Why two languages',
      'I use Rust for the simulation itself and Python to set up experiments and compare runs. The engine is in early development, so I document which models and measurements have been checked.',
    ],
  ],
  stack: 'Rust, Python, Rayon, MPI',
  github: 'https://github.com/ricardoleal20/modena',
  website: 'https://modena.ricardoleal20.dev/',
  link: ['Validation notes', 'https://github.com/ricardoleal20/modena/blob/main/docs/VALIDATED_SCOPE.md'],
};

export const valiot: Project = {
  id: 'valiot',
  title: 'ValueChainOS',
  org: 'Valiot',
  type: 'Engineering leadership',
  summary:
    'I led four backend engineers building industrial planning software and cut development effort on shared backend work by 50%.',
  intro:
    'Manufacturers need schedules that respect real production constraints. I worked with clients and product managers to turn those constraints into software the team could deliver and maintain.',
  parts: [
    [
      'The planning problem',
      'I built solvers in Python using linear models, heuristics and genetic algorithms. The team also owned the APIs and data pipelines that connected those solvers to industrial datasets.',
    ],
    [
      'How I led the team',
      'I set the engineering roadmap for four backend engineers, built the first version of new tools and divided the work for the team. Code reviews were where we worked through architectural decisions together.',
    ],
    [
      'Where we saved time',
      'Multiple implementations needed the same backend logic. Standardizing that work in shared packages cut development effort for those recurring tasks by 50%.',
    ],
  ],
  stack: 'Python, TypeScript, mathematical optimization, Kubernetes',
};

const chopflow: Project = {
  id: 'chopflow',
  title: 'ChopFlow',
  org: 'Open source',
  type: 'Agent infrastructure',
  summary:
    'A task queue that routes AI agents’ jobs to CPU and GPU workers and retries interrupted tasks.',
  intro:
    'An agent can request a long-running job in seconds. If a worker goes offline halfway through, someone still needs to know who owns the job and whether it should run again.',
  parts: [
    [
      'Separating the agent from the worker',
      'An MCP gateway lets agents enqueue and inspect tasks. Workers ask for jobs they can handle and receive a time-limited lease for each one.',
    ],
    [
      'Planning for interruptions',
      'The broker records task state in SQLite. If a worker stops reporting in, the broker can recover the job and apply its retry policy. ChopFlow is experimental, and the APIs are still changing.',
    ],
  ],
  stack: 'Rust, Tokio, SQLite, gRPC, MCP',
  github: 'https://github.com/ricardoleal20/ChopFlow',
  website: 'https://chopflow.ricardoleal20.dev/',
};

export const selectedProjects = [modena, chopflow, core];
