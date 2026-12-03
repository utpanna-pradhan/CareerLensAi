'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Briefcase,
  FileText,
  KanbanSquare,
  LayoutDashboard,
  Settings,
  Sparkles,
  Target,
  UserRound,
  Wand2,
  X,
} from 'lucide-react';
import { Logo } from './logo';
import { cn } from '@/lib/utils';

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/dashboard/insights', label: 'Market Insights', icon: BarChart3 },
    ],
  },
  {
    label: 'Search',
    items: [
      { href: '/dashboard/jobs', label: 'Discover Jobs', icon: Briefcase },
      { href: '/dashboard/matches', label: 'My Matches', icon: Target },
    ],
  },
  {
    label: 'Prepare',
    items: [
      { href: '/dashboard/resume', label: 'CV Analyzer', icon: FileText },
      { href: '/dashboard/tailor', label: 'Tailor Pack', icon: Wand2 },
    ],
  },
  {
    label: 'Manage',
    items: [
      {
        href: '/dashboard/applications',
        label: 'Applications',
        icon: KanbanSquare,
      },
      { href: '/dashboard/profile', label: 'Profile', icon: UserRound },
      { href: '/dashboard/settings', label: 'Settings', icon: Settings },
    ],
  },
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-6 px-3 py-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.label}>
          <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-widest text-white/35">
            {section.label}
          </p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== '/dashboard' &&
                  pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                      active
                        ? 'bg-sidebar-hover font-medium text-white'
                        : 'text-sidebar-foreground hover:bg-sidebar-hover hover:text-white'
                    )}
                  >
                    <item.icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        active ? 'text-sidebar-active' : 'text-white/50'
                      )}
                      aria-hidden
                    />
                    {item.label}
                    {active && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-sidebar-active" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DashboardSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/5 bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-white/5 px-5">
          <Link href="/" aria-label="CareerLens AI home">
            <Logo tone="dark" />
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto">
          <NavLinks />
        </div>
        <div className="border-t border-white/5 p-4">
          <p className="flex items-center gap-2 text-xs text-white/40">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Demo mode — sample data
          </p>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-sidebar shadow-xl animate-fade-up">
            <div className="flex h-16 items-center justify-between border-b border-white/5 px-5">
              <Logo tone="dark" />
              <button
                aria-label="Close navigation"
                onClick={onClose}
                className="rounded-lg p-2 text-white/60 hover:bg-sidebar-hover hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavLinks onNavigate={onClose} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
