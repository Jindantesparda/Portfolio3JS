export interface Project {
  title: string;
  description: string;
  date?: string;
  link?: string;
  tech?: string[];
  type: 'programming' | 'cg';
  videoId?: string; // For CG projects
  imageUrl?: string; // For thumbnails
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Skill {
  name: string;
  category: 'tech' | 'art' | 'soft';
}