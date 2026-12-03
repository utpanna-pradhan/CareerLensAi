import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z.string().min(2, 'Enter your name'),
    email: z.string().email('Enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
export type SignupInput = z.infer<typeof signupSchema>;

export const profileSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email address'),
  experienceLevel: z.enum(['internship', 'entry', 'mid', 'senior']),
  targetRoles: z.array(z.string().min(1)).min(1, 'Add at least one role'),
  preferredTechnologies: z.array(z.string().min(1)),
  preferredLocation: z.string().optional(),
  remotePreference: z.enum(['remote', 'onsite', 'hybrid']),
  careerGoals: z.string().max(500).optional(),
});
export type ProfileInput = z.infer<typeof profileSchema>;

export const applicationSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  position: z.string().min(1, 'Position is required'),
  status: z.enum(['saved', 'applied', 'interview', 'offer', 'rejected']),
  appliedAt: z.string().min(1, 'Date is required'),
  jobUrl: z.string().url('Enter a valid URL').optional().or(z.literal('')),
  notes: z.string().max(2000).optional(),
  interviewAt: z.string().optional(),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

/** Upload constraints enforced both in the UI and again on the server. */
export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

export const resumeUploadSchema = z.object({
  fileName: z.string(),
  fileSizeBytes: z
    .number()
    .int()
    .positive()
    .max(
      MAX_RESUME_SIZE_BYTES,
      'File is too large. Maximum size is 5 MB.'
    ),
  mimeType: z.literal('application/pdf', {
    errorMap: () => ({ message: 'Only PDF files are accepted.' }),
  }),
});
export type ResumeUploadInput = z.infer<typeof resumeUploadSchema>;
