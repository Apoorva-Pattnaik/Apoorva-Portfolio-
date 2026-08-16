export type NavTab = 'hero' | 'about' | 'research' | 'projects' | 'certificates' | 'skills' | 'experience' | 'contact';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Edge AI' | 'Computer Vision' | 'Web & Mobile' | 'AI & ML';
  description: string;
  longDescription: string;
  tags: string[];
  hardware?: string[];
  conference?: string;
  keyFeatures: string[];
  impact: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  conference: string;
  location: string;
  year: string;
  status: string;
  abstract: string;
  authors: string[];
  domain: string;
  hardwareUsed: string[];
  techStack: string[];
  keyInnovations: string[];
  paperLink?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  organizationLogo?: string;
  date: string;
  credentialId?: string;
  rollNo?: string;
  serialNo?: string;
  score?: string;
  category: 'NPTEL' | 'Govt & MSME' | 'Industry Leader' | 'Internship';
  subjects?: string[];
  pdfPath?: string;
  verifyUrl?: string;
  highlightText?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    tags: string[];
  }[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Internship' | 'Industrial Training' | 'Certification';
  period: string;
  location: string;
  description: string;
  keyLearnings: string[];
  credentialId?: string;
}
