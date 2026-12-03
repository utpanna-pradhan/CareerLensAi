import { MarketingFooter, MarketingNav } from '@/components/layout/marketing';

export const metadata = { title: 'Terms of Service' };

const SECTIONS = [
  {
    title: '1. Acceptance of terms',
    body: [
      'By creating an account or using CareerLens AI, you agree to these terms. If you do not agree, do not use the service.',
    ],
  },
  {
    title: '2. The service',
    body: [
      'CareerLens AI provides CV analysis, job matching, market insights, application material drafting and application tracking.',
      'The service currently operates in demo mode with clearly labeled sample data. Features connected to live data sources will be marked accordingly.',
    ],
  },
  {
    title: '3. Your responsibilities',
    body: [
      'You are responsible for the accuracy of the CV and profile information you provide.',
      'All AI-generated content is a draft based on your own inputs. You must review every generated summary, bullet point, cover letter and message before submitting it anywhere. CareerLens AI never fabricates work history, and you must not present generated drafts as verified fact without checking them.',
      'You are responsible for your own applications; CareerLens AI does not submit applications on your behalf.',
    ],
  },
  {
    title: '4. Acceptable use',
    body: [
      'Do not upload CVs or content you do not have the right to use.',
      'Do not attempt to access other users’ data, automate abuse of the service, or use it to build a competing dataset.',
    ],
  },
  {
    title: '5. No guarantee of employment',
    body: [
      'Match scores, recommendations and insights are decision-support tools, not guarantees of job outcomes. Job market data may be incomplete or delayed.',
    ],
  },
  {
    title: '6. Termination and changes',
    body: [
      'You may delete your account at any time. We may suspend accounts that violate these terms.',
      'These terms may be updated; material changes will be communicated through the service.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <MarketingNav />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight">Terms of Service</h1>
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
