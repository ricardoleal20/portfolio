import { Fragment, useEffect, useRef } from 'react';
import { selectedProjects } from '../projects';
import type { Project, ProjectOpener } from '../types/portfolio';
import { CloseDialog, dismissOnBackdrop } from './ContactModal';
import { asset, Icon } from './Shared';

function ProjectIcon({ id }: { id: string }) {
  return (
    <span className={`project-icon ${id}`}>
      <img src={asset(`assets/projects/${id}.png`)} width="256" height="256" alt="" />
    </span>
  );
}

function ProjectLink({ url, label, icon }: { url: string; label: string; icon: string }) {
  const { hostname, pathname } = new URL(url);
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <Icon name={icon} />
      <span className="sr-only">{label} </span>
      <span>
        {hostname}
        {pathname !== '/' && (
          <>
            /<wbr />
            {pathname.slice(1)}
          </>
        )}
      </span>
    </a>
  );
}

export function Projects({ onProject }: ProjectOpener) {
  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Projects I’ve built</h2>
      <div className="gallery">
        {selectedProjects.map((project) => (
          <article key={project.id} className="project">
            <div className="project-heading">
              <ProjectIcon id={project.id} />
              <h3>
                <button
                  type="button"
                  data-project={project.id}
                  aria-haspopup="dialog"
                  onClick={() => onProject(project)}
                >
                  {project.title} <Icon name="plus" />
                </button>
              </h3>
              <div className="project-meta">{project.type}</div>
            </div>
            <p>{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectDetails({ project, onClose, onContact }: ProjectDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function contact() {
    // Restore focus to the original card before opening the next dialog.
    dialog.current?.close();
    onContact();
  }

  return (
    <dialog
      ref={dialog}
      className="detail"
      id={`project-${project.id}`}
      aria-labelledby={`title-${project.id}`}
      onClose={onClose}
      onClick={dismissOnBackdrop}
    >
      <CloseDialog />
      {!project.github && (
        <div className="detail-cover">
          <img src={asset(`assets/${project.id}.svg`)} width="800" height="480" alt="" />
        </div>
      )}
      <div className="detail-content">
        <div className="detail-heading">
          {project.github && <ProjectIcon id={project.id} />}
          <div>
            <h2 id={`title-${project.id}`}>{project.title}</h2>
            <p className="project-meta">
              {!project.github && (
                <>
                  {project.org}
                  <span> / </span>
                </>
              )}
              {project.type}
            </p>
          </div>
        </div>
        {project.github && (
          <div className="project-resources">
            <ProjectLink url={project.github} label="GitHub" icon="github" />
            {project.website && <ProjectLink url={project.website} label="Website" icon="globe" />}
          </div>
        )}
        <p className="intro">{project.intro}</p>
        {project.parts.map(([heading, body]) => (
          <Fragment key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </Fragment>
        ))}
        <p className="tools">{project.stack}</p>
        {!project.github && (
          <button
            type="button"
            className="solid"
            data-contact=""
            aria-haspopup="dialog"
            onClick={contact}
          >
            <Icon name="mail" />
            Get in touch
          </button>
        )}
        {project.link && (
          <a className="detail-note" href={project.link[1]}>
            {project.link[0]}
          </a>
        )}
      </div>
    </dialog>
  );
}
