# TukkaTrivia — Lahore Trivia & Social Entertainment Website

Built from the TukkaTrivia PRD using **Next.js (App Router + TypeScript)**, **Tailwind CSS v4**, and a clean data layer ready for **Supabase (Postgres, Auth & Storage)** and **Vercel**.

## Quick Start (Local Demo Mode)

The website runs immediately out of the box with no external services required — sample events, venues, registrations, inquiries, and leaderboard rankings are stored locally in `data/db.json` (git-ignored) and clearly labeled **Demo**.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit:
- Public site: `http://localhost:3000`
- Admin dashboard (not linked in public nav): `http://localhost:3000/admin`
  - Demo email: `admin@tukkatrivia.pk` (or `staff@tukkatrivia.pk` for Staff role)
  - Demo password: `tukka-admin-demo` (override via `ADMIN_DEMO_PASSWORD` in `.env.local`)

## What's Included

- **Homepage** (`/`): All 8 PRD sections with varied asymmetrical layouts (dark editorial hero, marquee strip, filterable upcoming events, numbered how-it-works rows, dark category bento, community leaderboard snapshot, yellow cafe partnership teaser, private events teaser).
- **Events Listing** (`/events`): Search, Lahore area filter, category filter, date-range filter, PKT times, PKR prices, availability badges (`spots left`, `Almost full`, `Sold out`), empty state.
- **Event Detail & Registration** (`/events/[slug]`): SEO metadata, JSON-LD `Event` structured data, embedded map, FAQs, cancellation policy, validated registration form (Pakistani phone validation, individual/team toggle, honeypot spam protection, rate limiting, manual WhatsApp confirmation screen — no fake payment UI).
- **Cafe Partnership** (`/partner`): High-converting B2B page with benefits, who-does-what breakdown, formats, FAQs, inquiry form. Testimonials are intentionally hidden until real partner quotes exist.
- **Private Events** (`/private-events`): Corporate, university, birthday, and brand activation booking page with custom quote form.
- **Community & Leaderboard** (`/community`): Monthly rankings & top-3 podium clearly labeled **Demo Content** until real data launches.
- **About, Contact, Privacy & Terms** (`/about`, `/contact`, `/privacy`, `/terms`): Conversational Lahore-first brand story (no fake team section), direct WhatsApp/email/social links, transparent privacy & cancellation terms.
- **Admin Dashboard** (`/admin`): Protected tabs for Overview stats, Events CRUD, Registrations (status updates, notes, WhatsApp click-to-chat, CSV export), Cafe Partnership inquiry pipeline, Private Event inquiry pipeline, Venues management, and Leaderboard score editor.

## Connecting Supabase (Production)

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor. This creates all tables, enums, indexes, Row-Level Security (RLS) policies, and the `event-images` Storage bucket.
2. Add your project credentials to `.env.local` (and Vercel project environment variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Replace placeholder contact details (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_TIKTOK_URL`).
4. Replace `ADMIN_SESSION_SECRET` and wire admin authentication to Supabase Auth `profiles.role` (`admin` / `staff`) before public launch.
5. Upgrade `next` to the latest patched 15.x release before production deployment (`npm install next@latest react@latest react-dom@latest`).

## Before Launch Checklist

- [ ] Replace all **Demo** events, venues, and leaderboard scores with real launch nights
- [ ] Replace SVG editorial posters in `public/images/` with real Lahore event photography as shoots happen
- [ ] Confirm official WhatsApp Business number, Instagram, and TikTok handles
- [ ] Decide whether pending registrations should hold seats (`HOLD_PENDING_SPOTS=true|false`)
- [ ] Review Privacy Policy & Terms with your team
- [ ] Add optional analytics (Plausible / GA4 / Meta Pixel)
