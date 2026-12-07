# MALIK OS

Personal discipline, 180-day study challenge, prayer tracker, habit tracker, and analytics web application built with Next.js (App Router), TypeScript, Tailwind CSS, Recharts, Three.js / React Three Fiber, and Supabase.

## Features

- **Arabic-First RTL & English LTR:** Defaults to Arabic (`ar`, `dir="rtl"`) with instant switching to English (`en`, `dir="ltr"`) stored in a cookie.
- **180-Day Study Challenge (`2026-12-08` to `2027-06-05`):** Dynamic daily study targets (`5h` in Days 1–60, `7h` in Days 61–120, `10h` in Days 121–180), focus timer (Stopwatch, 50m Pomodoro, Manual), and session logging.
- **Five Daily Prayers Engine:** Fetches daily prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha) via AlAdhan API with country/city/calculation-method presets, `Africa/Cairo` default for Egypt, countdown to next prayer, date selector for reviewing/correcting past days, and manual-only completion tracking.
- **Habit Tracker & Analytics:** Daily habit check-ins with streak calculations, last-7-days bar chart, 28-day activity heatmap, and 3D telemetry core.

## Local Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your values:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
   - Local prototype auth variables (for local development only): `DEV_AUTH_ENABLED`, `DEV_AUTH_USERNAME`, `DEV_AUTH_PASSWORD`, `DEV_SESSION_SECRET`
3. Run database migrations from `database/schema.sql` in your Supabase SQL Editor.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Run checks before deploying:
   ```bash
   npm run lint
   npm run build
   ```

## Security & Authentication Notes

- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client components or `NEXT_PUBLIC_*` variables.
- Local prototype login credentials are intended strictly for local development; configure real Supabase Auth for production deployments.
