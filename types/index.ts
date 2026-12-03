export type ExperienceLevel = 'internship' | 'entry' | 'mid' | 'senior';

export type WorkMode = 'remote' | 'onsite' | 'hybrid';

export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship';

export type ApplicationStatus =
  | 'saved'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  photoUrl?: string;
  experienceLevel: ExperienceLevel;
  targetRoles: string[];
  preferredTechnologies: string[];
  preferredLocation?: string;
  remotePreference: WorkMode;
  careerGoals?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Resume {
  id: string;
  userId: string;
  fileName: string;
  fileSizeBytes: number;
  uploadedAt: string;
  /** Extracted plain text; never logged or exposed to other users. */
  content?: string;
}

export interface ResumeScoreCategory {
  category: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface ResumeAnalysis {
  id: string;
  resumeId: string;
  userId: string;
  overallScore: number;
  categories: ResumeScoreCategory[];
  extractedSkills: string[];
  experience: { title: string; company: string; period: string }[];
  projects: { name: string; description: string }[];
  education: { degree: string; institution: string; period: string }[];
  missingInformation: string[];
  recommendations: string[];
  analyzedAt: string;
  /** Marks demo data produced without a real AI call. */
  isDemo: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogoText: string;
  location: string;
  workMode: WorkMode;
  experienceLevel: ExperienceLevel;
  jobType: JobType;
  requiredSkills: string[];
  preferredSkills: string[];
  description: string;
  responsibilities: string[];
  postedAt: string;
  applicationUrl: string;
  sourceName: string;
  sourceUrl: string;
  category: string;
}

export interface JobMatch {
  jobId: string;
  userId: string;
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  matchedProjects: string[];
  experienceAligned: boolean;
  explanation: string;
  computedAt: string;
}

export interface MarketInsight {
  id: string;
  category: string;
  skill: string;
  demandCount: number;
  periodStart: string;
  periodEnd: string;
}

export interface TailorPackSection {
  kind:
    | 'summary'
    | 'experience-bullets'
    | 'project-descriptions'
    | 'cover-letter'
    | 'outreach-message';
  content: string;
  generatedAt: string;
}

export interface TailorPack {
  id: string;
  userId: string;
  jobId: string;
  sections: TailorPackSection[];
  createdAt: string;
}

export interface Application {
  id: string;
  userId: string;
  jobId?: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  appliedAt: string;
  jobUrl?: string;
  notes?: string;
  interviewAt?: string;
  createdAt: string;
  updatedAt: string;
}
