import { useState } from 'react';
import type { Project } from '../types/portfolio';
import { AboutHome } from './AboutHome';
import { ProjectDetails, SelectedWork } from './OpenSource';
import { ResearchPapers } from './ResearchPapers';
import { WorkExperience } from './WorkExperience';

export function PortfolioSections({ onContact }: { onContact: () => void }) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <>
      <SelectedWork onProject={setActiveProject} />
      <WorkExperience onProject={setActiveProject} />
      <ResearchPapers />
      <AboutHome />
      {activeProject && (
        <ProjectDetails
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onContact={onContact}
        />
      )}
    </>
  );
}
