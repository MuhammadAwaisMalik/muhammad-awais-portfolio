export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "phone" | "whatsapp";
}

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  experienceYears: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  introduction: string[];
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  status: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
}

export interface ApproachStep {
  id: string;
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  contributions: string[];
  features: string[];
  challenges: string[];
  architecture: string[];
  featured: boolean;
  visualTone: "navy" | "teal" | "slate" | "ember" | "forest" | "midnight" | "sand";
}
