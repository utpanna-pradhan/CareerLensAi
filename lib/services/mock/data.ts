import type {
  Application,
  MarketInsight,
  ResumeAnalysis,
  TailorPack,
  TailorPackSection,
} from '@/types';

const DAY_MS = 24 * 60 * 60 * 1000;
const daysAgo = (n: number) => new Date(Date.now() - n * DAY_MS).toISOString();

/**
 * Demo user used until Firebase Auth is connected.
 * TODO(integration): replace with the authenticated Firebase user.
 */
export const DEMO_USER = {
  id: 'demo-user-001',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  experienceLevel: 'entry' as const,
  targetRoles: ['Frontend Developer', 'Junior Full-Stack Developer'],
  preferredTechnologies: ['React', 'TypeScript', 'Next.js'],
  preferredLocation: 'Berlin, Germany',
  remotePreference: 'hybrid' as const,
  careerGoals:
    'Land a junior frontend role at a product company and grow into full-stack work within two years.',
};

export const DEMO_RESUME_ANALYSIS: ResumeAnalysis = {
  id: 'analysis-demo-001',
  resumeId: 'resume-demo-001',
  userId: DEMO_USER.id,
  overallScore: 72,
  categories: [
    {
      category: 'Structure & formatting',
      score: 18,
      maxScore: 20,
      comment: 'Clear sections and consistent layout.',
    },
    {
      category: 'Skills relevance',
      score: 16,
      maxScore: 25,
      comment: 'Strong frontend skills; add testing and tooling keywords.',
    },
    {
      category: 'Experience impact',
      score: 12,
      maxScore: 25,
      comment: 'Bullets describe duties, not measurable outcomes.',
    },
    {
      category: 'Projects',
      score: 14,
      maxScore: 15,
      comment: 'Two well-described projects with clear tech stacks.',
    },
    {
      category: 'Education & links',
      score: 12,
      maxScore: 15,
      comment: 'Add a LinkedIn or GitHub link.',
    },
  ],
  extractedSkills: [
    'React',
    'TypeScript',
    'CSS',
    'HTML',
    'JavaScript',
    'Git',
    'Node.js',
    'Figma',
  ],
  experience: [
    {
      title: 'Web Development Intern',
      company: 'Stadtwerke Digital',
      period: '2025-06 → 2025-12',
    },
  ],
  projects: [
    {
      name: 'Portfolio Dashboard',
      description:
        'React + TypeScript app tracking personal finances with charts.',
    },
    {
      name: 'Recipe Finder',
      description: 'Next.js app using a public recipe API with search filters.',
    },
  ],
  education: [
    {
      degree: 'B.Sc. Media Informatics',
      institution: 'Hochschule für Technik',
      period: '2022 → 2026 (expected)',
    },
  ],
  missingInformation: [
    'No GitHub or portfolio link',
    'No measurable results in experience bullets',
    'No testing or CI keywords',
  ],
  recommendations: [
    'Rewrite experience bullets to start with an action verb and end with a result ("Reduced page load time by 30% by...").',
    'Add a GitHub link and pin your two best repositories.',
    'Mention automated testing, even from personal projects — it is a top keyword for junior roles.',
    'Move the skills section above experience so recruiters see your stack in the first 6 seconds.',
  ],
  analyzedAt: daysAgo(2),
  isDemo: true,
};

export const DEMO_APPLICATIONS: Application[] = [
  {
    id: 'app-001',
    userId: DEMO_USER.id,
    jobId: 'job-001',
    company: 'Northwind Labs',
    position: 'Frontend Developer',
    status: 'applied',
    appliedAt: daysAgo(3),
    jobUrl: 'https://example.com/careers/job-001',
    notes: 'Referred by a former intern. Follow up next week.',
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
  },
  {
    id: 'app-002',
    userId: DEMO_USER.id,
    company: 'Bright Path Analytics',
    position: 'Web Developer Intern',
    status: 'interview',
    appliedAt: daysAgo(12),
    interviewAt: new Date(Date.now() + 3 * DAY_MS).toISOString(),
    notes: 'Technical interview — review React hooks basics.',
    createdAt: daysAgo(13),
    updatedAt: daysAgo(5),
  },
  {
    id: 'app-003',
    userId: DEMO_USER.id,
    jobId: 'job-002',
    company: 'Acme Cloud',
    position: 'Junior Full-Stack Developer',
    status: 'saved',
    appliedAt: daysAgo(1),
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: 'app-004',
    userId: DEMO_USER.id,
    company: 'Loopwork',
    position: 'Junior Backend Developer',
    status: 'rejected',
    appliedAt: daysAgo(30),
    notes: 'They wanted stronger SQL. Worth reapplying in 6 months.',
    createdAt: daysAgo(31),
    updatedAt: daysAgo(8),
  },
];

/** Aggregated demo market data. TODO(integration): compute from real job feeds. */
export const DEMO_SKILL_DEMAND: { skill: string; count: number }[] = [
  { skill: 'React', count: 92 },
  { skill: 'TypeScript', count: 84 },
  { skill: 'Node.js', count: 71 },
  { skill: 'CSS', count: 66 },
  { skill: 'Git', count: 63 },
  { skill: 'SQL', count: 58 },
  { skill: 'Next.js', count: 52 },
  { skill: 'JavaScript', count: 49 },
  { skill: 'REST APIs', count: 41 },
  { skill: 'Docker', count: 33 },
  { skill: 'PostgreSQL', count: 30 },
  { skill: 'GraphQL', count: 24 },
  { skill: 'Testing (Jest)', count: 22 },
  { skill: 'Tailwind CSS', count: 21 },
  { skill: 'Python', count: 19 },
  { skill: 'AWS', count: 17 },
  { skill: 'CI/CD', count: 14 },
  { skill: 'Accessibility', count: 12 },
  { skill: 'AI tools (LLM APIs)', count: 9 },
  { skill: 'Storybook', count: 7 },
];

export const DEMO_INSIGHTS: MarketInsight[] = DEMO_SKILL_DEMAND.flatMap(
  (entry) => [
    'frontend',
    'fullstack',
    'backend',
  ].map((category) => ({
    id: `${entry.skill}-${category}`.toLowerCase().replace(/\s+/g, '-'),
    category,
    skill: entry.skill,
    demandCount: Math.max(
      1,
      Math.round(entry.count * (category === 'frontend' ? 1 : 0.6))
    ),
    periodStart: daysAgo(90),
    periodEnd: daysAgo(0),
  }))
);

export const DEMO_TAILOR_PACK: TailorPack = {
  id: 'pack-demo-001',
  userId: DEMO_USER.id,
  jobId: 'job-001',
  createdAt: daysAgo(1),
  sections: [],
};

export function demoTailorSection(
  kind: TailorPackSection['kind']
): TailorPackSection {
  const content: Record<TailorPackSection['kind'], string> = {
    summary:
      'Frontend developer with hands-on React and TypeScript experience from two shipped personal projects and a six-month internship. I build accessible, responsive interfaces and I am looking for a junior role where I can grow into full-stack work.',
    'experience-bullets':
      '• Built and maintained internal web tools during a 6-month internship, cutting manual data entry for one team\n• Shipped a personal finance dashboard in React + TypeScript, used weekly by 20+ peers\n• Reduced initial page load of a portfolio site by 40% through code-splitting and image optimization',
    'project-descriptions':
      'Portfolio Dashboard — A React + TypeScript application that tracks personal finances with interactive charts. Implemented state management, form validation and a responsive layout.\n\nRecipe Finder — A Next.js application consuming a public recipe API, featuring debounced search, filters and skeleton loading states.',
    'cover-letter':
      'Dear Hiring Team,\n\nI am applying for the Frontend Developer role. During my internship I maintained production React components, and I have since deepened my TypeScript and testing skills through two personal projects I use and iterate on weekly.\n\nWhat draws me to your team is the focus on customer-facing dashboards — exactly the kind of product I enjoy polishing: fast, accessible and clear.\n\nI would welcome the chance to show how I can contribute from week one.\n\nBest regards,\nAlex Rivera',
    'outreach-message':
      'Hi [Name], I recently applied for the Frontend Developer role at your team. I have shipped React + TypeScript projects and completed a web development internship, and I would love to share a short demo of my work. Would you be open to a brief chat this week?',
  };
  return {
    kind,
    content: content[kind],
    generatedAt: new Date().toISOString(),
  };
}
