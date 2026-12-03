import type {
  ApplicationService,
  AuthService,
  InsightService,
  JobService,
  ResumeService,
  TailorService,
} from './types';
import {
  mockApplicationService,
  mockAuthService,
  mockInsightService,
  mockJobService,
  mockResumeService,
  mockTailorService,
} from './mock';

/**
 * Single place where implementations are wired. To integrate a real backend,
 * implement the interfaces in lib/services/types.ts and swap the exports here.
 * No component or page needs to change.
 *
 * TODO(integration): replace each mock with its production implementation.
 */
export const authService: AuthService = mockAuthService;
export const resumeService: ResumeService = mockResumeService;
export const jobService: JobService = mockJobService;
export const insightService: InsightService = mockInsightService;
export const tailorService: TailorService = mockTailorService;
export const applicationService: ApplicationService = mockApplicationService;
