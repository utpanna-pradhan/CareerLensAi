import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  KanbanSquare,
  Sparkles,
  Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { DEMO_APPLICATIONS, DEMO_RESUME_ANALYSIS } from '@/lib/services/mock/data';
import { DEMO_JOBS } from '@/lib/services/mock/jobs';
import { computeDemoMatch } from '@/lib/services/mock/jobs';

export const metadata = { title: 'Dashboard' };

const PROFILE_COMPLETION = 65;

const SKILL_GAPS = ['Testing (Jest)', 'Next.js', 'GraphQL', 'Docker'];

const LEARNING_STEPS = [
  {
    title: 'Add automated tests to a project',
    reason: 'Testing appears in 22% of junior frontend postings but not your CV.',
  },
  {
    title: 'Build one Next.js app with App Router',
    reason: 'Next.js is the most requested framework after plain React.',
  },
  {
    title: 'Rewrite your experience bullets with results',
    reason: 'Your analyzer score lost the most points on experience impact.',
  },
];

export default function DashboardPage() {
  const analysis = DEMO_RESUME_ANALYSIS;
  const applications = DEMO_APPLICATIONS;

  const topMatches = DEMO_JOBS.map((job) => ({
    job,
    match: computeDemoMatch(job, 'demo-user-001'),
  }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 3);

  const stats = [
    {
      label: 'Latest CV score',
      value: `${analysis.overallScore}/100`,
      icon: FileText,
      href: '/dashboard/resume',
      hint: 'Analyzed from your last upload',
    },
    {
      label: 'Matching jobs',
      value: String(
        DEMO_JOBS.filter((job) => computeDemoMatch(job, 'demo-user-001').score >= 60)
          .length
      ),
      icon: Target,
      href: '/dashboard/matches',
      hint: 'Match score of 60 or higher',
    },
    {
      label: 'Saved jobs',
      value: '1',
      icon: Briefcase,
      href: '/dashboard/jobs',
      hint: 'In your job list',
    },
    {
      label: 'Applications submitted',
      value: String(
        applications.filter((a) => a.status !== 'saved').length
      ),
      icon: KanbanSquare,
      href: '/dashboard/applications',
      hint: 'Across all stages',
    },
  ];

  const recentActivity = [...applications]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, Alex
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here is where your job search stands today.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/resume">
            <Sparkles className="mr-2 h-4 w-4" aria-hidden />
            Analyze a CV
          </Link>
        </Button>
      </div>

      <p className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
        Demo mode — all figures on this page come from clearly labeled sample
        data, not your account.
      </p>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="group">
            <Card className="h-full transition-shadow group-hover:shadow-lift">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <stat.icon
                    className="h-4 w-4 text-muted-foreground"
                    aria-hidden
                  />
                </div>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile completion */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profile completion</CardTitle>
            <CardDescription>
              A complete profile improves match quality.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-semibold">{PROFILE_COMPLETION}%</span>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/profile">
                  Complete profile
                  <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                </Link>
              </Button>
            </div>
            <Progress value={PROFILE_COMPLETION} className="mt-3" />
            <p className="mt-3 text-xs text-muted-foreground">
              Missing: profile photo and preferred location details.
            </p>
          </CardContent>
        </Card>

        {/* Top missing skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top missing skills</CardTitle>
            <CardDescription>
              Demanded by your target roles, absent from your CV.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {SKILL_GAPS.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>

        {/* Learning steps */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recommended next steps</CardTitle>
            <CardDescription>Based on your gaps and CV score.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {LEARNING_STEPS.map((step) => (
              <div key={step.title} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.reason}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent matches */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base">Recent job matches</CardTitle>
              <CardDescription>Your highest-scoring demo roles.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/matches">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {topMatches.map(({ job, match }) => (
              <Link
                key={job.id}
                href={`/dashboard/jobs/${job.id}`}
                className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-accent/50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{job.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className="ml-4 shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  {match.score}% match
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base">Recent application activity</CardTitle>
              <CardDescription>Latest updates in your pipeline.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/applications">View tracker</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{app.position}</p>
                  <p className="text-xs text-muted-foreground">{app.company}</p>
                </div>
                <Badge
                  variant={
                    app.status === 'rejected'
                      ? 'destructive'
                      : app.status === 'offer'
                        ? 'default'
                        : 'secondary'
                  }
                  className="capitalize"
                >
                  {app.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
