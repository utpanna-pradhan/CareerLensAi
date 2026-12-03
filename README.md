# CareerLens AI

AI-powered career intelligence for job seekers: CV analysis, explainable job
matching, market insights, tailored application materials and an application
tracker.

## Tech stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS + shadcn/ui + Lucide icons
- React Hook Form + Zod
- Recharts (market insights)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in placeholder values when integrating
npm run dev
```

Open http://localhost:3000.

## Architecture

```
app/
  (marketing)/        Landing, privacy, terms (public)
  (auth)/             Login, signup
  dashboard/          Authenticated app (sidebar shell)
components/
  ui/                 shadcn/ui primitives
  layout/             Sidebar, header, marketing nav/footer
  auth/               Auth shell
lib/
  services/           Service INTERFACES (integration boundaries)
    mock/             Mock implementations + demo dataset
  validation/         Zod schemas
types/                Shared domain models
```

### Integration boundaries

The UI never imports mock data directly — it talks to service interfaces in
`lib/services/types.ts`, wired in `lib/services/index.ts`. To integrate a real
backend:

1. **Firebase Auth** — implement `AuthService`; replace the export in
   `lib/services/index.ts`.
2. **Firestore** — implement `ResumeService`, `ApplicationService`,
   `TailorService` with Firestore security rules scoping every read/write to
   `auth.uid()`.
3. **Gemini (or another LLM)** — implement the analysis logic behind
   `ResumeService.analyzeResume` and `TailorService.generateSection` in a
   **server-side** route handler. The API key lives in an env var, never in
   client code.
4. **Job provider** — implement `JobService` against a real job API.

Every integration point is marked with a `TODO(integration)` comment.

### Important invariants

- **Match scores are deterministic.** They are computed from skill overlap
  (`computeDemoMatch`), never invented by an LLM. Keep it that way when
  integrating.
- **Generated content is grounded.** The Tailor Pack must receive the user's
  real resume content and must never fabricate experience, education or skills.
- **Demo data is labeled.** Every surface showing sample data says so.
- **Server-side validation.** Upload constraints (PDF only, ≤ 5 MB) are defined
  once in `lib/validation/schemas.ts` and must be enforced in the upload route
  handler, not only in the browser.

## Security notes

- Users can only ever read/write their own CVs, analyses, applications and
  tailor packs — enforce with Firestore rules keyed on `auth.uid()`, never
  client-side checks alone.
- CV content must never be written to logs.
- All third-party secrets stay in server-side environment variables.

## Current status

Stages 1 (design system, marketing, auth screens, dashboard shell) and the
dashboard overview are built. CV Analyzer, Job Discovery, Matches, Insights,
Tailor Pack, Applications, Profile and Settings routes are part of the app
structure; the workspace currently shows demo data pending backend integration.
