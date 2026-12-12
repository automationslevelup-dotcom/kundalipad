# KundaliPad marketing website

Next.js 15, TypeScript, Tailwind 4, MongoDB, Zod, Resend, MDX.

## Run
```bash
npm install
cp .env.example .env.local
npm run dev                 # no database needed: entries go to .data/*.json
npm run typecheck && npm test
npx playwright install chromium && npm run test:e2e
```

## Structure
- `src/app` pages, API routes, `/admin`, sitemap, robots, OG images
- `src/components` UI; `Section` and `MockScreen` are the shared building blocks
- `src/content/site.ts` all marketing copy (EN and हिन्दी)
- `src/lib` schemas, storage, rate limit, email, auth, demo seed
- `content/blog` MDX posts (frontmatter: title, description, date)

## Data model
- `waitlist`: email (unique), name, phone?, plan, createdAt
- `contact`: name, email, message, createdAt
- `ratelimits`: _id (scope, IP hash, window), count, expiresAt (TTL)

## Environment variables
See `.env.example`. Required in production: `NEXT_PUBLIC_SITE_URL`, `MONGODB_URI`, `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_PASSWORD` (12+ characters), `RATE_LIMIT_SALT`.
Recommended: `CONTACT_TO`, `NEXT_PUBLIC_DEMO_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`, one analytics provider. For demo reset: `DEMO_MONGODB_URI`, `DEMO_MONGODB_DB`, `CRON_SECRET`.
Do not set `ALLOW_FILE_DB` on Vercel.

## Deploy to Vercel
1. Create a MongoDB Atlas cluster and a user limited to the `kundalipad_site` database. Allow network access from Vercel (Atlas integration, or an IP rule).
2. In Resend, verify your sending domain (SPF/DKIM) and create an API key.
3. Push this folder to Git and import it in Vercel (framework: Next.js).
4. Add the environment variables, then deploy. `NEXT_PUBLIC_*` values are baked in at build time.
5. Add your domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
6. Check `/api/health`, submit the waitlist and contact forms, then open `/admin`.
7. Generate secrets with `openssl rand -base64 24`.

## Demo account (needs work in the KundaliPad app)
This repo holds the marketing site, not the app. To get a safe demo:
1. Run a separate demo deployment of the app against its own database, never the production one.
2. Give that deployment a MongoDB user with the **read** role only, and disable writes in the app for the demo login.
3. Edit `src/lib/demo-seed.ts` so collections and fields match the app's real schema.
4. Give this site a *different* write user in `DEMO_MONGODB_URI`. Run `npm run seed:demo` once.
5. `vercel.json` calls `/api/cron/reset-demo` daily at 18:30 UTC (00:00 IST). Vercel sends `CRON_SECRET` automatically. Timing on the Hobby plan is approximate.

## Analytics events
`demo_click` (from), `waitlist_click` (plan), `waitlist_signup` (plan). No personal data. In Plausible, add them as goals.

## Before launch
- Confirm Starter plan inclusions, refund and terms wording, and set `NEXT_PUBLIC_SUPPORT_EMAIL`.
- Compare mock screens (`src/components/mocks.tsx`) and feature copy with the real app.
- Have a native speaker check the Hindi and a lawyer check privacy, terms and refund pages.
