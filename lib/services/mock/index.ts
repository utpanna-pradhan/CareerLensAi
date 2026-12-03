import type { Resume, ResumeAnalysis, User } from '@/types';
import { resumeUploadSchema } from '@/lib/validation/schemas';
import type {
  ApplicationService,
  AuthService,
  InsightService,
  JobService,
  ResumeService,
  TailorService,
} from '../types';
import {
  computeDemoMatch,
  filterDemoJobs,
  getDemoJob,
} from './jobs';
import {
  DEMO_APPLICATIONS,
  DEMO_INSIGHTS,
  DEMO_RESUME_ANALYSIS,
  DEMO_USER,
  demoTailorSection,
} from './data';
import type { Application, MarketInsight, TailorPackSection } from '@/types';
import type { ApplicationInput } from '@/lib/validation/schemas';

/**
 * Mock implementations. Everything here is clearly labeled demo data and is
 * designed to be swapped out at the integration boundary (lib/services/index.ts)
 * without touching any UI code.
 *
 * TODO(integration): implement each service against Firebase/Firestore,
 * Gemini and your chosen job API, then export the real implementations here.
 */

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockAuthService: AuthService = {
  // TODO(integration): replace with Firebase Auth.
  async getCurrentUser() {
    await delay(200);
    return { ...DEMO_USER, createdAt: '', updatedAt: '' } as User;
  },
  async signIn(email) {
    await delay(600);
    return { ...DEMO_USER, email, createdAt: '', updatedAt: '' } as User;
  },
  async signUp(name, email) {
    await delay(600);
    return { ...DEMO_USER, name, email, createdAt: '', updatedAt: '' } as User;
  },
  async signOut() {
    await delay(200);
  },
};

export const mockResumeService: ResumeService = {
  // Server-side validation must be re-implemented in the real upload route.
  async uploadResume(file: File, userId: string): Promise<Resume> {
    await delay(900);
    const parsed = resumeUploadSchema.safeParse({
      fileName: file.name,
      fileSizeBytes: file.size,
      mimeType: file.type,
    });
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0].message);
    }
    return {
      id: `resume-${Date.now()}`,
      userId,
      fileName: file.name,
      fileSizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
    };
  },
  async getLatestAnalysis(userId: string): Promise<ResumeAnalysis | null> {
    await delay(300);
    if (userId !== DEMO_USER.id) return null;
    return DEMO_RESUME_ANALYSIS;
  },
  // TODO(integration): parse PDF server-side and analyze with Gemini.
  async analyzeResume(resumeId: string, userId: string): Promise<ResumeAnalysis> {
    await delay(1800);
    return {
      ...DEMO_RESUME_ANALYSIS,
      id: `analysis-${Date.now()}`,
      resumeId,
      userId,
      isDemo: true,
      analyzedAt: new Date().toISOString(),
    };
  },
};

export const mockJobService: JobService = {
  async listJobs(filters) {
    await delay(400);
    return filterDemoJobs(filters);
  },
  async getJob(id) {
    await delay(200);
    return getDemoJob(id);
  },
  async getMatch(jobId, userId) {
    await delay(400);
    const job = getDemoJob(jobId);
    if (!job) throw new Error('Job not found');
    return computeDemoMatch(job, userId);
  },
};

export const mockInsightService: InsightService = {
  async getInsights({ category }): Promise<MarketInsight[]> {
    await delay(400);
    return category
      ? DEMO_INSIGHTS.filter((i) => i.category === category)
      : DEMO_INSIGHTS;
  },
};

export const mockTailorService: TailorService = {
  // TODO(integration): generate with Gemini, grounded in the user's resume.
  // The LLM must receive the real resume content and may not invent history.
  async generateSection(
    _jobId: string,
    _userId: string,
    kind: TailorPackSection['kind']
  ): Promise<TailorPackSection> {
    await delay(1200);
    return demoTailorSection(kind);
  },
  async saveTailorPack(pack) {
    await delay(200);
    return pack;
  },
};

export const mockApplicationService: ApplicationService = {
  async listApplications(userId: string): Promise<Application[]> {
    await delay(300);
    return DEMO_APPLICATIONS.filter((a) => a.userId === userId);
  },
  async createApplication(
    userId: string,
    input: ApplicationInput
  ): Promise<Application> {
    await delay(300);
    const now = new Date().toISOString();
    return {
      ...input,
      id: `app-${Date.now()}`,
      userId,
      createdAt: now,
      updatedAt: now,
    } as Application;
  },
  async updateApplication(
    applicationId: string,
    _userId: string,
    patch: Partial<Application>
  ): Promise<Application> {
    await delay(300);
    const existing = DEMO_APPLICATIONS.find((a) => a.id === applicationId);
    if (!existing) throw new Error('Application not found');
    return { ...existing, ...patch, updatedAt: new Date().toISOString() };
  },
  async deleteApplication(applicationId: string, _userId: string): Promise<void> {
    await delay(300);
    const index = DEMO_APPLICATIONS.findIndex((a) => a.id === applicationId);
    if (index === -1) throw new Error('Application not found');
    DEMO_APPLICATIONS.splice(index, 1);
  },
};
