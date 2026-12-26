import { Fragment, useEffect, useRef } from 'react';
import { selectedProjects } from '../projects';
import type { Project, ProjectOpener } from '../types/portfolio';
import { CloseDialog, dismissOnBackdrop } from './ContactModal';
import { asset, Icon } from './Shared';

function ProjectCover({ id, detail = false }: { id: string; detail?: boolean }) {
  return (
    <div className={`${detail ? 'detail-cover' : 'cover'} ${id}`}>
      <img loading="lazy" src={asset(`assets/${id}.svg`)} width="800" height="480" alt="" />
    </div>
  );
}

export function SelectedWork({ onProject }: ProjectOpener) {
  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <div className="gallery">
        {selectedProjects.map((project) => (
          <article key={project.id} className="project">
            <ProjectCover id={project.id} />
            <div className="project-meta">
              {project.org}
              <span> / </span>
              {project.type}
            </div>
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
      <ProjectCover id={project.id} detail />
      <div className="detail-content">
        <p className="project-meta">
          {project.org}
          <span> / </span>
          {project.type}
        </p>
        <h2 id={`title-${project.id}`}>{project.title}</h2>
        <p className="intro">{project.intro}</p>
        {project.parts.map(([heading, body]) => (
          <Fragment key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </Fragment>
        ))}
        <p className="tools">{project.stack}</p>
        <div className="detail-links">
          {project.url ? (
            <a className="solid" href={project.url}>
              <Icon name="github" /> View code
            </a>
          ) : (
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
          {project.link && <a href={project.link[1]}>{project.link[0]}</a>}
        </div>
      </div>
    </dialog>
  );
}
