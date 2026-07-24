export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  summary: string;
  keyAchievements: string[];
  techStack: string[];
  location?: string;
  impactMetric?: string;
}

export interface CompetencyGroup {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: 'Expert' | 'Advanced' | 'Proficient';
    description?: string;
  }[];
}

export interface PerformanceMetric {
  title: string;
  value: string;
  label: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}
