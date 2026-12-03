import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  FileText,
  KanbanSquare,
  ScanSearch,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const STEPS = [
  {
    icon: FileText,
    title: 'Upload your CV',
    description:
      'Drop in a PDF and let the analyzer extract your skills, experience and projects.',
  },
  {
    icon: ScanSearch,
    title: 'Get your score',
    description:
      'Receive a clear score with category-by-category feedback and concrete fixes.',
  },
  {
    icon: Target,
    title: 'See your matches',
    description:
      'Every job is scored against your profile with an explanation you can verify.',
  },
  {
    icon: KanbanSquare,
    title: 'Track applications',
    description:
      'Move each role through saved, applied, interview and offer stages.',
  },
];

const FEATURES = [
  {
    icon: FileText,
    title: 'CV Analyzer',
    description:
      'Structured feedback on formatting, skills relevance and impact — not vague vibes.',
  },
  {
    icon: Target,
    title: 'Explainable matching',
    description:
      'Match scores computed from real skill overlap, so you always know why a job scored what it did.',
  },
  {
    icon: BarChart3,
    title: 'Market insights',
    description:
      'See which skills are actually demanded for the roles you want, before you spend weeks learning the wrong thing.',
  },
  {
    icon: Sparkles,
    title: 'Tailor Pack',
    description:
      'Generate a tailored CV summary, cover letter and outreach message per job — grounded in your real history.',
  },
  {
    icon: KanbanSquare,
    title: 'Application tracker',
    description:
      'A Kanban board for your entire search, from saved roles to signed offers.',
  },
  {
    icon: Bot,
    title: 'Privacy first',
    description:
      'Your CV data belongs to you. Delete it any time, and it is never shown to anyone else.',
  },
];

const FAQS = [
  {
    question: 'Is the match score invented by an AI?',
    answer:
      'No. Match scores are computed deterministically from the overlap between your extracted skills and the skills listed in each job posting. The score always comes with a breakdown of which skills matched and which are missing, so you can verify it yourself.',
  },
  {
    question: 'Does CareerLens AI apply to jobs for me?',
    answer:
      'No. CareerLens AI prepares you to apply — analysis, matching, tailored materials and tracking — but you always review and submit applications yourself. Nothing is sent on your behalf.',
  },
  {
    question: 'What happens to my CV data?',
    answer:
      'Your CV is stored only in your own account, is never visible to other users, and can be permanently deleted from your settings at any time. Generated content is never sent anywhere without your action.',
  },
  {
    question: 'Is CareerLens AI useful for freshers and students?',
    answer:
      'Yes — it is designed for early-career job seekers. The analyzer rewards clarity over buzzwords, the insights focus on entry-level and junior roles, and the tailor pack works from projects and internships, not just full-time experience.',
  },
  {
    question: 'Are the job listings real?',
    answer:
      'The current version ships with clearly labeled demo listings so you can explore the full workflow. Live job feeds are being integrated, and every demo surface is marked as sample data.',
  },
  {
    question: 'Do I have to verify AI-generated content?',
    answer:
      'Yes, always. The Tailor Pack drafts content grounded in your own resume, but you are responsible for reading every line before you use it. Never submit anything you have not verified.',
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(243_75%_59%/0.08),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <Badge variant="secondary" className="mb-6 gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
              Built for early-career job seekers
            </Badge>
            <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
              Your next opportunity starts with{' '}
              <span className="text-primary">clarity.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              CareerLens AI analyzes your CV, scores how well you match real job
              openings, shows you which skills the market actually demands, and
              helps you tailor every application — so you spend effort where it
              counts.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/dashboard/resume">
                  Analyze Your CV
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard/jobs">Explore Jobs</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Free to start · No credit card required · Your data stays yours
            </p>
          </div>

          {/* Dashboard preview */}
          <div className="mx-auto mt-16 max-w-4xl animate-fade-up">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lift">
              <div className="flex items-center gap-1.5 border-b border-border bg-muted/60 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="ml-3 text-xs text-muted-foreground">
                  CareerLens AI — Dashboard
                </span>
              </div>
              <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
                {[
                  { label: 'CV Score', value: '72 / 100', trend: '+8 this week' },
                  { label: 'Matching jobs', value: '12', trend: '3 new today' },
                  { label: 'Applications', value: '4', trend: '1 interview' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-border bg-background p-4"
                  >
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-success">
                      <CheckCircle2 className="h-3 w-3" aria-hidden />
                      {stat.trend}
                    </p>
                  </div>
                ))}
                <div className="rounded-lg border border-border bg-background p-4 sm:col-span-3">
                  <p className="text-xs font-medium text-muted-foreground">
                    Top skill gaps for your target role
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {[
                      { skill: 'Testing (Jest)', pct: 40 },
                      { skill: 'Next.js', pct: 60 },
                      { skill: 'GraphQL', pct: 30 },
                    ].map((row) => (
                      <div key={row.skill} className="flex items-center gap-3">
                        <span className="w-28 shrink-0 text-xs">{row.skill}</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary/70"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Product preview with sample data.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-muted-foreground">
              Four steps from an unpolished CV to a managed, targeted job search.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Card key={step.title} className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
                      <step.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-3xl font-semibold text-muted-foreground/25">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <CardTitle className="mt-2 text-base">{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-b border-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything a focused job search needs
            </h2>
            <p className="mt-4 text-muted-foreground">
              One workspace instead of a folder of PDFs and a messy spreadsheet.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="transition-shadow hover:shadow-lift">
                <CardHeader>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
                    <feature.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <CardTitle className="mt-2 text-base">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Made for freshers and junior developers
            </h2>
            <p className="mt-4 text-muted-foreground">
              Most career tools are built for people with ten years of
              experience. CareerLens AI is built for the other end of the
              ladder — where the hardest part is knowing what actually matters.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Feedback calibrated for CVs with internships and projects instead of long work history',
                'Skill-gap insights for entry and junior roles, so you learn what employers actually list',
                'Tailored application copy grounded in your projects — never invented experience',
                'A clear pipeline so you always know what to do next in your search',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <Button className="mt-8" asChild>
              <Link href="/signup">Create your free account</Link>
            </Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Example insight</CardTitle>
              <CardDescription>
                What the market data tells a junior frontend developer
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'React demanded in', pct: 92 },
                { label: 'TypeScript demanded in', pct: 84 },
                { label: 'Testing skills demanded in', pct: 22 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span>{row.label}</span>
                    <span className="font-medium">{row.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-chart-2"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
              <p className="rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                Sample data for illustration. Live market analytics arrive with
                the job feed integration.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-border py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-border bg-sidebar px-6 py-16 text-center shadow-lift sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Stop guessing. Start targeting.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sidebar-foreground">
              Upload your CV once and see exactly where you stand — score,
              matches, skill gaps and a plan to close them.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/signup">Get started free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/dashboard">See the dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
