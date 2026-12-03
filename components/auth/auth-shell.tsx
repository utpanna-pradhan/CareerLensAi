import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/layout/logo';

const HIGHLIGHTS = [
  'CV score with category-level feedback',
  'Explainable job match scores',
  'Skill gaps based on real market demand',
  'Every application in one pipeline',
];

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Form side */}
      <div className="flex flex-col px-4 py-8 sm:px-10">
        <Link href="/" aria-label="CareerLens AI home" className="w-fit">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          By continuing you agree to our{' '}
          <Link href="/terms" className="underline hover:text-foreground">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="underline hover:text-foreground">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {/* Highlight side */}
      <div className="relative hidden overflow-hidden bg-sidebar lg:block">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_20%,hsl(243_75%_59%/0.25),transparent)]"
        />
        <div className="relative flex h-full flex-col justify-center px-14">
          <p className="text-sm font-medium uppercase tracking-widest text-sidebar-active">
            CareerLens AI
          </p>
          <h2 className="mt-4 max-w-md text-3xl font-semibold leading-snug text-white">
            Clarity at every step of your job search.
          </h2>
          <ul className="mt-10 space-y-4">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-sidebar-active"
                  aria-hidden
                />
                <span className="text-sm text-sidebar-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-md rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/60">
            Demo mode: the app currently runs on clearly labeled sample data so
            you can explore the full workflow.
          </p>
        </div>
      </div>
    </div>
  );
}
