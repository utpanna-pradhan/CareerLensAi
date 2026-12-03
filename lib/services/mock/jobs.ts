import type { Job, JobMatch } from '@/types';
import type { JobFilters } from '../types';

/**
 * Demo dataset used until a real job provider is connected. Every record is
 * fictional and every UI surface must label it as demo data.
 *
 * TODO(integration): replace with a real job API provider implementing
 * JobService. Keep the shape identical so the UI does not change.
 */
export const DEMO_JOBS: Job[] = [
  {
    id: 'job-001',
    title: 'Frontend Developer',
    company: 'Northwind Labs',
    companyLogoText: 'NL',
    location: 'Berlin, Germany',
    workMode: 'hybrid',
    experienceLevel: 'entry',
    jobType: 'full-time',
    requiredSkills: ['React', 'TypeScript', 'CSS', 'Git'],
    preferredSkills: ['Next.js', 'Tailwind CSS', 'Testing Library'],
    description:
      'Northwind Labs is looking for a frontend developer to join a product team building customer-facing dashboards. You will work closely with designers and senior engineers, ship features weekly, and grow into full-stack responsibilities over time.',
    responsibilities: [
      'Build and maintain React components used across the product',
      'Translate Figma designs into accessible, responsive interfaces',
      'Write unit tests for new features',
      'Participate in code reviews and team stand-ups',
    ],
    postedAt: '2026-11-28',
    applicationUrl: 'https://example.com/careers/job-001',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'frontend',
  },
  {
    id: 'job-002',
    title: 'Junior Full-Stack Developer',
    company: 'Acme Cloud',
    companyLogoText: 'AC',
    location: 'Remote (Europe)',
    workMode: 'remote',
    experienceLevel: 'entry',
    jobType: 'full-time',
    requiredSkills: ['Node.js', 'React', 'PostgreSQL', 'Git'],
    preferredSkills: ['Docker', 'GraphQL', 'AWS'],
    description:
      'Acme Cloud builds infrastructure tooling for small teams. As a junior full-stack developer you will ship endpoints and UI side by side, with strong mentoring from senior engineers.',
    responsibilities: [
      'Implement REST API endpoints in Node.js',
      'Build admin interfaces in React',
      'Help maintain PostgreSQL schemas and migrations',
      'Write documentation for internal tools',
    ],
    postedAt: '2026-11-27',
    applicationUrl: 'https://example.com/careers/job-002',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'fullstack',
  },
  {
    id: 'job-003',
    title: 'Frontend Engineer (React + Next.js)',
    company: 'Helio Studio',
    companyLogoText: 'HS',
    location: 'Amsterdam, Netherlands',
    workMode: 'onsite',
    experienceLevel: 'mid',
    jobType: 'full-time',
    requiredSkills: ['Next.js', 'React', 'TypeScript', 'GraphQL'],
    preferredSkills: ['Storybook', 'Performance Optimization', 'Vercel'],
    description:
      'Helio Studio crafts web experiences for consumer brands. We need a mid-level engineer who cares about performance budgets, accessibility and clean component architecture.',
    responsibilities: [
      'Own the frontend of client projects end to end',
      'Improve Core Web Vitals across the portfolio',
      'Set up component libraries in Storybook',
      'Collaborate with clients in workshops and reviews',
    ],
    postedAt: '2026-11-25',
    applicationUrl: 'https://example.com/careers/job-003',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'frontend',
  },
  {
    id: 'job-004',
    title: 'Web Developer Intern',
    company: 'Bright Path Analytics',
    companyLogoText: 'BP',
    location: 'Lisbon, Portugal',
    workMode: 'hybrid',
    experienceLevel: 'internship',
    jobType: 'internship',
    requiredSkills: ['HTML', 'CSS', 'JavaScript'],
    preferredSkills: ['React', 'Figma'],
    description:
      'A six-month paid internship for developers early in their journey. You will pair with an engineer daily and contribute to the customer portal built in React.',
    responsibilities: [
      'Fix UI bugs and small feature tickets with support',
      'Learn Git workflow and code review culture',
      'Shadow design and analytics sessions',
    ],
    postedAt: '2026-11-24',
    applicationUrl: 'https://example.com/careers/job-004',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'frontend',
  },
  {
    id: 'job-005',
    title: 'Full-Stack Developer (TypeScript)',
    company: 'Vertex Commerce',
    companyLogoText: 'VC',
    location: 'Remote (Worldwide)',
    workMode: 'remote',
    experienceLevel: 'mid',
    jobType: 'full-time',
    requiredSkills: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'],
    preferredSkills: ['Stripe', 'Redis', 'Playwright'],
    description:
      'Vertex Commerce runs an online storefront platform serving thousands of merchants. You will build checkout flows and seller dashboards in a fully TypeScript stack.',
    responsibilities: [
      'Develop features across Next.js frontend and Node.js backend',
      'Own payment and subscription flows',
      'Improve test coverage with Playwright end-to-end suites',
    ],
    postedAt: '2026-11-22',
    applicationUrl: 'https://example.com/careers/job-005',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'fullstack',
  },
  {
    id: 'job-006',
    title: 'Associate Software Engineer',
    company: 'Quantiv',
    companyLogoText: 'QT',
    location: 'Warsaw, Poland',
    workMode: 'onsite',
    experienceLevel: 'entry',
    jobType: 'full-time',
    requiredSkills: ['JavaScript', 'Git', 'SQL'],
    preferredSkills: ['React', 'Python', 'CI/CD'],
    description:
      'Quantiv builds data tooling for finance teams. The associate engineer role is a structured 12-month program with rotation across frontend, backend and data teams.',
    responsibilities: [
      'Rotate across three product teams',
      'Contribute to the shared component library',
      'Complete a capstone project with a senior mentor',
    ],
    postedAt: '2026-11-20',
    applicationUrl: 'https://example.com/careers/job-006',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'fullstack',
  },
  {
    id: 'job-007',
    title: 'UI Engineer — Design Systems',
    company: 'Frame & Co',
    companyLogoText: 'FC',
    location: 'Remote (Europe)',
    workMode: 'remote',
    experienceLevel: 'mid',
    jobType: 'contract',
    requiredSkills: ['React', 'TypeScript', 'CSS', 'Storybook'],
    preferredSkills: ['Accessibility (WCAG)', 'Figma', 'Radix UI'],
    description:
      'Frame & Co maintains an open-source design system used by 40+ product teams. This contract role focuses on component APIs, theming and documentation.',
    responsibilities: [
      'Design and build new accessible components',
      'Write usage documentation and examples',
      'Triage design-system issues from product teams',
    ],
    postedAt: '2026-11-18',
    applicationUrl: 'https://example.com/careers/job-007',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'frontend',
  },
  {
    id: 'job-008',
    title: 'Junior Backend Developer (Node.js)',
    company: 'Loopwork',
    companyLogoText: 'LW',
    location: 'Barcelona, Spain',
    workMode: 'hybrid',
    experienceLevel: 'entry',
    jobType: 'full-time',
    requiredSkills: ['Node.js', 'SQL', 'Git'],
    preferredSkills: ['TypeScript', 'Docker', 'REST APIs'],
    description:
      'Loopwork builds scheduling software for clinics. As a junior backend developer you will work on API endpoints, database queries and background jobs under close mentorship.',
    responsibilities: [
      'Implement and test REST endpoints',
      'Optimize SQL queries with senior guidance',
      'Maintain background job processors',
    ],
    postedAt: '2026-11-16',
    applicationUrl: 'https://example.com/careers/job-008',
    sourceName: 'Demo Job Board',
    sourceUrl: 'https://example.com',
    category: 'backend',
  },
];

export function filterDemoJobs(filters: JobFilters): {
  jobs: Job[];
  total: number;
} {
  let jobs = [...DEMO_JOBS];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    jobs = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q)
    );
  }
  if (filters.workMode) {
    jobs = jobs.filter((job) => job.workMode === filters.workMode);
  }
  if (filters.experienceLevel) {
    jobs = jobs.filter(
      (job) => job.experienceLevel === filters.experienceLevel
    );
  }
  if (filters.jobType) {
    jobs = jobs.filter((job) => job.jobType === filters.jobType);
  }
  if (filters.technologies?.length) {
    jobs = jobs.filter((job) =>
      filters.technologies!.some((tech) =>
        [...job.requiredSkills, ...job.preferredSkills].some((skill) =>
          skill.toLowerCase().includes(tech.toLowerCase())
        )
      )
    );
  }

  if (filters.sort === 'match') {
    // Match sorting is applied by the match layer, not here.
    jobs.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  } else {
    jobs.sort((a, b) => b.postedAt.localeCompare(a.postedAt));
  }

  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 6;
  const total = jobs.length;
  const start = (page - 1) * pageSize;

  return { jobs: jobs.slice(start, start + pageSize), total };
}

export function getDemoJob(id: string): Job | null {
  return DEMO_JOBS.find((job) => job.id === id) ?? null;
}

/**
 * Deterministic, explainable scoring. Never use an LLM to invent this number.
 *
 * TODO(integration): once user resumes are stored, score against the real
 * extracted skills instead of the demo profile below.
 */
export const DEMO_USER_SKILLS = [
  'React',
  'TypeScript',
  'CSS',
  'HTML',
  'JavaScript',
  'Git',
  'Node.js',
];

export function computeDemoMatch(job: Job, userId: string): JobMatch {
  const required = job.requiredSkills.map((s) => s.toLowerCase());
  const preferred = job.preferredSkills.map((s) => s.toLowerCase());
  const userSkills = DEMO_USER_SKILLS.map((s) => s.toLowerCase());

  const matchedSkills = [...job.requiredSkills, ...job.preferredSkills].filter(
    (skill) => userSkills.includes(skill.toLowerCase())
  );
  const missingSkills = [...job.requiredSkills, ...job.preferredSkills].filter(
    (skill) => !userSkills.includes(skill.toLowerCase())
  );

  const requiredMatched = required.filter((s) => userSkills.includes(s)).length;
  const preferredMatched = preferred.filter((s) => userSkills.includes(s))
    .length;

  const requiredScore =
    required.length > 0 ? (requiredMatched / required.length) * 70 : 70;
  const preferredScore =
    preferred.length > 0 ? (preferredMatched / preferred.length) * 20 : 10;
  const experienceBonus = job.experienceLevel === 'mid' ? 5 : 10;

  const score = Math.round(
    Math.min(100, requiredScore + preferredScore + experienceBonus)
  );

  const matchedProjects = matchedSkills.includes('react')
    ? ['Portfolio dashboard (React + TypeScript)']
    : [];

  return {
    jobId: job.id,
    userId,
    score,
    matchedSkills,
    missingSkills,
    matchedProjects,
    experienceAligned: job.experienceLevel !== 'senior',
    explanation: `You match ${requiredMatched} of ${required.length} required skills and ${preferredMatched} of ${preferred.length} preferred skills. ${
      missingSkills.length > 0
        ? `Building "${missingSkills[0]}" would raise this score the most.`
        : 'You cover every listed skill.'
    }`,
    computedAt: new Date().toISOString(),
  };
}
