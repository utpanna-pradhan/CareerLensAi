import { ScanSearch } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({
  className,
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft">
        <ScanSearch className="h-4.5 w-4.5" aria-hidden />
      </span>
      <span
        className={cn(
          'text-base font-semibold tracking-tight',
          tone === 'light' ? 'text-foreground' : 'text-white'
        )}
      >
        CareerLens<span className="text-primary"> AI</span>
      </span>
    </span>
  );
}
