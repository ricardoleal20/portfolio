export interface Project {
  id: string;
  title: string;
  org: string;
  type: string;
  summary: string;
  intro: string;
  parts: [heading: string, description: string][];
  stack: string;
  github?: string;
  website?: string;
  link?: [label: string, url: string];
}

export interface ProjectOpener {
  onProject: (project: Project) => void;
}
