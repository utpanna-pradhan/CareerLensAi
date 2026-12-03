import { MarketingFooter, MarketingNav } from '@/components/layout/marketing';

export const metadata = { title: 'Privacy Policy' };

const SECTIONS = [
  {
    title: '1. What we collect',
    body: [
      'Account information: your name, email address and password (stored only as a secure hash by our authentication provider).',
      'Profile information: your experience level, target roles, preferred technologies, location preference and career goals — all voluntarily provided by you.',
      'CV content: the PDF you upload and the structured information extracted from it (skills, experience, projects, education).',
      'Application data: the jobs you save, the applications you track and the notes you write.',
    ],
  },
  {
    title: '2. How your data is used',
    body: [
      'Your CV is analyzed to produce your score, skill extraction and recommendations.',
      'Your profile and extracted skills are used to compute job match scores and skill-gap insights.',
      'Generated content in the Tailor Pack is produced from your own CV data and the job you select.',
      'We do not sell your personal data, and we do not use your CV content to train models shared with other users.',
    ],
  },
  {
    title: '3. Who can see your data',
    body: [
      'Only you. CVs, analyses, applications and tailor packs are scoped to your account and protected by database-level security rules, not just interface checks.',
      'Aggregate market insights are computed from anonymized, combined data and never expose individual CVs.',
    ],
  },
  {
    title: '4. AI processing',
    body: [
      'CV analysis and content generation are performed by an external AI provider processing your text on our behalf. CV text is never included in application logs.',
      'Generated content is a draft. You are responsible for reviewing it before use.',
    ],
  },
  {
    title: '5. Data retention and deletion',
    body: [
      'You can permanently delete your CV, its analyses and all generated content from your account settings at any time. Deleting your account removes your profile, CV data, applications and tailor packs.',
      'Deletion is irreversible and completed within 30 days across all systems including backups.',
    ],
  },
  {
    title: '6. Contact',
    body: [
      'For privacy questions or data requests, contact privacy@careerkensai.example (placeholder address pending production setup).',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <MarketingNav />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: November 2026
        </p>
        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <ul className="mt-3 space-y-2.5">
                {section.body.map((paragraph) => (
                  <li
                    key={paragraph}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
