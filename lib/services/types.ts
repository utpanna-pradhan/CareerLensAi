import type {
  Application,
  ApplicationStatus,
  Job,
  JobMatch,
  MarketInsight,
  Resume,
  ResumeAnalysis,
  TailorPack,
  TailorPackSection,
  User,
} from '@/types';

/**
 * Service contracts are the integration boundaries: the UI only ever talks to
 * these interfaces. Swapping a mock for the Firebase / Gemini / job-API
 * implementation later means implementing the same interface — no component
 * changes required.
 */

export interface AuthService {
  getCurrentUser(): Promise<User | null>;
  signIn(email: string, password: string): Promise<User>;
  signUp(name: string, email: string, password: string): Promise<User>;
  signOut(): Promise<void>;
}

export interface ResumeService {
  uploadResume(file: File, userId: string): Promise<Resume>;
  getLatestAnalysis(userId: string): Promise<ResumeAnalysis | null>;
  analyzeResume(resumeId: string, userId: string): Promise<ResumeAnalysis>;
}

export interface JobService {
  listJobs(filters: JobFilters): Promise<{ jobs: Job[]; total: number }>;
  getJob(id: string): Promise<Job | null>;
  getMatch(jobId: string, userId: string): Promise<JobMatch>;
}

export interface JobFilters {
  query?: string;
  technologies?: string[];
  workMode?: Job['workMode'];
  experienceLevel?: Job['experienceLevel'];
  jobType?: Job['jobType'];
  location?: string;
  sort?: 'newest' | 'match';
  page?: number;
  pageSize?: number;
}

export interface InsightService {
  getInsights(filters: {
    periodStart: string;
    periodEnd: string;
    category?: string;
  }): Promise<MarketInsight[]>;
}

export interface TailorService {
  generateSection(
    jobId: string,
    userId: string,
    kind: TailorPackSection['kind'],
    existing?: TailorPack
  ): Promise<TailorPackSection>;
  saveTailorPack(pack: TailorPack): Promise<TailorPack>;
}

export interface ApplicationService {
  listApplications(userId: string): Promise<Application[]>;
  createApplication(
    userId: string,
    input: Omit<Application, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
  ): Promise<Application>;
  updateApplication(
    applicationId: string,
    userId: string,
    patch: Partial<Omit<Application, 'id' | 'userId'>>
  ): Promise<Application>;
  deleteApplication(applicationId: string, userId: string): Promise<void>;
}
