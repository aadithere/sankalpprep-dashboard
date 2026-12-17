# SankalpPrep Dashboard

Desktop web dashboard for **SankalpPrep**, a NEET & JEE 2027 study platform.
Built with React 19, Vite, Tailwind CSS v4, GSAP, Lenis, React Bits components and Supabase.

## Pages

| Route | Screen |
| --- | --- |
| `/study` | Live tests, high-yield paper, daily practice problems, today's plan |
| `/progress` | Latest mock card, stat tiles, score line chart, mastery ring |
| `/explore` | Search, filters, question sets, mock tests |
| `/doubts` | Doubt threads and mentor chat (new messages save to Supabase) |
| `/profile` | Student profile, ID card, account details |
| `/test-history` | Test tabs, subject score bars, activity heatmap, test table |
| `/review` | Question review with options, feedback and worked solution |

Every route shows a skeleton placeholder while it loads.

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5180
npm run build
```

## Environment

Copy `.env.example` to `.env` and set:

```
VITE_SUPABASE_URL=https://tfsimdrtvknxplfpvary.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable anon key>
```

Without these values the app runs on local mock data. With them, students, practice sets, mock tests,
subject scores, doubts, messages and study activity load from Supabase.

## Database

Schema and demo seed live in:

- `supabase/migrations/20261217000001_schema.sql`
- `supabase/migrations/20261217000002_seed.sql`

Tables: `students`, `dpp_sets`, `practice_sets`, `mock_tests`, `mock_subject_scores`, `doubts`,
`doubt_messages`, `study_activity`. Row level security allows public read and public insert on
`doubts` and `doubt_messages`.

## Deploy on Vercel

The repo includes `vercel.json` for SPA rewrites. Import the repo in Vercel, add the two
`VITE_*` environment variables, and deploy. Build command: `npm run build`. Output: `dist`.
