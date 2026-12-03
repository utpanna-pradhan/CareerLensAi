'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import { ChevronRight, Menu } from 'lucide-react';
import { DashboardSidebar } from './dashboard-sidebar';
import { Logo } from './logo';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  resume: 'CV Analyzer',
  jobs: 'Discover Jobs',
  matches: 'My Matches',
  insights: 'Market Insights',
  tailor: 'Tailor Pack',
  applications: 'Applications',
  profile: 'Profile',
  settings: 'Settings',
};

function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm">
        {segments.map((segment, index) => {
          const href = '/' + segments.slice(0, index + 1).join('/');
          const isLast = index === segments.length - 1;
          const label = TITLES[segment] ?? segment;
          return (
            <Fragment key={href}>
              {index > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 text-muted-foreground"
                  aria-hidden
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-foreground">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {label}
                </Link>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export function DashboardHeader() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card/80 px-4 backdrop-blur sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Link href="/dashboard" className="lg:hidden" aria-label="CareerLens AI home">
          <Logo />
        </Link>
        <Breadcrumbs />
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-xs font-medium text-warning sm:inline-block">
            Demo data
          </span>
        </div>
      </header>
      <DashboardSidebar
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
    </>
  );
}
