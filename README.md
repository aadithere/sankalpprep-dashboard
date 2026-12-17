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

One-click import: <https://vercel.com/new/clone?repository-url=https://github.com/aadithere/sankalpprep-dashboard>

## Supabase

- Project: `sankalpprep` (ref `tfsimdrtvknxplfpvary`, region `ap-south-1`)
- URL: `https://tfsimdrtvknxplfpvary.supabase.co`
- Client key: set `VITE_SUPABASE_ANON_KEY` from Project Settings → API keys (publishable key)

## Promo videos

Ready-to-post videos in `promo/` (silent, no audio track):

| File | Size | Length | Use |
| --- | --- | --- | --- |
| `sankalpprep-promo-portrait.mp4` | 1080×1920 | 18.8 s | Instagram Reels, YouTube Shorts |
| `sankalpprep-promo-landscape.mp4` | 1920×1080 | 18.8 s | YouTube, X, LinkedIn |
| `sankalpprep-promo-square.mp4` | 1080×1080 | 13.8 s | Feed teaser |

Poster frames: `promo/poster-portrait.jpg`, `promo/poster-landscape.jpg`, `promo/poster-square.jpg`.

Rebuild them from the real dashboard screenshots in `promo/raw/`:

```bash
python promo/make_promo.py   # needs Python 3, Pillow and ffmpeg
```
