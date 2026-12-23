
export interface PortfolioData {
  name: string;
  contact: {
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  summary: string;
  skills: {
    programming: string[];
    frontend: string[];
    testing: string[];
    databases: string[];
    backend: string[];
    coreConcepts: string[];
  };
  experience: Experience[];
  projects: Project[];
  education: Education[];
}

export interface Experience {
  company: string;
  location?: string;
  role: string;
  duration: string;
  description: string[];
}

export interface Project {
  name: string;
  github?: string;
  description: string[];
  technologies: string[];
  image?: string;
  slug: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  score: string;
}
