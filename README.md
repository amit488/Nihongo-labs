# Nihongo Labs

A Japanese learning workspace built with Next.js 16, React 19, TypeScript, Supabase/PostgreSQL and Razorpay.

## Features

JLPT N5/N4 grammar and vocabulary, kana/kanji lessons, reading, sentence-building practice, quizzes, flashcards with spaced repetition, progress tracking, quick revision, memberships, and an administrative dashboard.

## Local development

Use Node.js 22, Docker (for local Supabase), and npm.

```bash
npm ci
npx supabase start
npx supabase db reset --local
cp .env.local.example .env.local
# Replace placeholders with values from: npx supabase status
npm run dev
```

See [README_LOCAL.md](README_LOCAL.md) for detailed setup, database migrations, email verification and billing configuration.

## Quality checks

```bash
npm run lint
npm run test:backend
npx tsc --noEmit
npm run build
npx supabase test db --local
```

GitHub Actions runs these checks (including a fresh local database reset) on pull requests and pushes to `main`.

## Architecture

- `src/app`: Next.js pages, server actions and API routes
- `src/components/nihongo`: learner and admin interfaces
- `src/lib/nihongo/server`: trusted server-side logic and provider integrations
- `supabase/migrations`: ordered, canonical schema and security migrations
- `supabase/tests`: database access/security verification
- `tests`: application and domain regression tests
- `docs`: implementation notes and operations guidance

Some legacy snapshots are retained in `nihongo_labs_complete_source` and `nihongo_labs_database`; the root `src` and `supabase/migrations` are authoritative. Do not manually apply old snapshot SQL on top of a fully migrated database.

## Security

Never commit `.env.local` or Razorpay/Supabase server secrets. Confirm deployment proxy trust settings before enabling public abuse controls. Verify payment lifecycle changes in the Razorpay sandbox before production release.
