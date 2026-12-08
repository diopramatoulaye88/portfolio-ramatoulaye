export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

export interface SkillData {
  subject: string;
  A: number; // Proficiency level (0-100)
  fullMark: number;
}

export enum NavSection {
  HOME = 'home',
  ABOUT = 'about',
  RESUME = 'resume',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  CONTACT = 'contact'
}
