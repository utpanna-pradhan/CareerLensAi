import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: {
    default: 'CareerLens AI — Your next opportunity starts with clarity',
    template: '%s · CareerLens AI',
  },
  description:
    'AI-powered career intelligence: analyze your CV, discover matching jobs, understand the market, and track every application in one place.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
