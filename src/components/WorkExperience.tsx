import { claims, modena, valiot } from '../projects';
import type { ProjectOpener } from '../types/portfolio';
import { Icon } from './Shared';

const experience = [
  {
    period: 'Apr 2025 – Present',
    company: 'Chubb',
    role: 'Senior Software Engineer, Team Lead',
    description:
      'I lead backend development for North American claims ingestion. I work with product owners on rollout risks and guide the team as we move from Kafka-based processing to Temporal workflows.',
    project: claims,
  },
  {
    period: 'Jun 2021 – Apr 2025',
    company: 'Valiot',
    role: 'Software Lead, ValueChainOS',
    description:
      'I started as a software engineer, moved into architecture and led four backend engineers from October 2024. Standardizing shared packages cut development effort on recurring backend tasks by 50%.',
    project: valiot,
  },
  {
    period: 'Feb 2020 – Jun 2021',
    company: 'UANL',
    role: 'Research Assistant, Computational Physics',
    description:
      'I ran molecular dynamics simulations on a computing cluster using Python and LAMMPS. Today I use that experience to build and test my own simulation engine.',
    project: modena,
  },
];

export function WorkExperience({ onProject }: ProjectOpener) {
  return (
    <section className="section experience" id="experience" aria-labelledby="exp-title">
      <h2 id="exp-title">Experience</h2>
      {experience.map(({ period, company, role, description, project }) => (
        <article className="job" key={company}>
          <div className="dates">{period}</div>
          <div>
            <h3>{company}</h3>
            <p className="job-title">{role}</p>
          </div>
          <p>{description}</p>
          <button
            type="button"
            className="job-more icon-btn"
            aria-label={`Read about ${project.title}`}
            aria-haspopup="dialog"
            data-project={project.id}
            onClick={() => onProject(project)}
          >
            <Icon name="plus" />
          </button>
        </article>
      ))}
    </section>
  );
}
