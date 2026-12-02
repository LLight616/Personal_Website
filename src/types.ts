export interface SocialLinkItem {
  id: string;
  label: string;
  subtitle: string;
  handle: string;
  url: string;
  platform: 'github' | 'instagram-org' | 'instagram-personal' | 'linkedin';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  timeframe: string;
  summary: string;
  specs: { label: string; value: string }[];
  imageUrl?: string;
  imageAlt?: string;
  externalLabel: string;
  externalUrl?: string;
  socialLinkId?: string;
}

export interface ResumeEntry {
  id: string;
  title: string;
  meta: string;
  summary: string;
}

export interface ResumeEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlights: string;
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  phone: string;
  linkedinUrl: string;
  summary: string;
  experience: ResumeEntry[];
  education: ResumeEducationItem[];
  awards: string[];
}
