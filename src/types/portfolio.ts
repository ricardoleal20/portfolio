export interface WorkRole {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  technologies: string[];
  architecturalImpact?: string;
}

export interface PublishedPaper {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: string;
  doi: string;
  doiUrl: string;
  codeRepoUrl?: string;
  projectWebsiteUrl?: string;
  summary: string;
  field: string;
  tags: string[];
  bibtex: string;
}

export interface OpenSourceProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  githubUrl: string;
  websiteUrl?: string;
  features: string[];
  architectureDetails: string[];
  metrics: { label: string; value: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}
