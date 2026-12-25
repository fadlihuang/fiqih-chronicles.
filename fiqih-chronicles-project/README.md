# Fiqih Chronicles

Personal portfolio for **Tubagus Nurfiqih Fadli (Fiqih)**.

A bilingual-ready interactive portfolio concept: prehistoric exploration, Taekwondo discipline, books, creativity, and technology.

## Stack

- Next.js 14 / React / TypeScript
- Tailwind CSS
- Framer Motion dependency (available for future motion components)
- Supabase for moderated guestbook submissions
- GitHub + Vercel deployment

## Requirements

- Node.js 20+
- npm
- Supabase project (needed for guestbook submissions)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The site can run without Supabase, but guestbook submissions will return a setup message until the environment variables and database table are configured.

## Supabase setup

1. Create a project at https://supabase.com.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. In Project Settings → API, copy the Project URL and service role key.
5. Add values to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

6. Restart the dev server.

**Security:** `SUPABASE_SERVICE_ROLE_KEY` is privileged. Never expose it in client components, commit it to GitHub, or name it with the `NEXT_PUBLIC_` prefix. The API inserts submissions as `pending`. Public listing and admin moderation UI are not yet implemented; do not expose pending submissions.

## GitHub

```bash
git init
git add .
git commit -m "Initial Fiqih Chronicles portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fiqih-chronicles.git
git push -u origin main
```

## Vercel deployment

1. Import the GitHub repository in https://vercel.com/new.
2. Select Next.js as the framework.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` under Project Settings → Environment Variables.
4. Deploy.
5. Add a custom domain in Project Settings → Domains, then follow the DNS instructions from your domain registrar.

## Before publishing

- Replace `example.com` in `src/app/layout.tsx` with your real domain.
- Replace placeholder contact details in `src/app/contact/page.tsx`.
- Add real project descriptions, screenshots, repository links, and measurable outcomes.
- Add a proper bilingual translation system; the current UI contains English-first copy with Indonesian-ready content direction, not a completed language switch.
- Add an authenticated admin moderation dashboard before operating the community at scale.
- Add rate limiting / CAPTCHA and spam monitoring to the guestbook endpoint before public launch.
- Add real profile photo and licensed visual assets.

## Current implementation scope

Implemented: responsive portfolio pages, navigation, starter content, guestbook submission API, database schema with pending moderation status.

Not yet implemented: full Indonesian/English locale routing and translated copy, public approved-message feed, admin login/dashboard, project CMS, blog CMS, CAPTCHA/rate limiting, analytics, and final production assets.
