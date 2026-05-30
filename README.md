# Vidya — College Discovery Platform

A production-grade MVP for discovering, exploring, and comparing Indian colleges. Built as a submission for the AI Software Engineer Internship demo task (Track B — College Discovery Platform).

## Live demo

> Add your Vercel URL here after deploying.

## Features implemented

Three of the six available features were picked and built deeply rather than shallowly across all six:

1. **College Listing + Search** — searchable, filterable, paginated catalogue
2. **College Detail Page** — overview, courses, placements, reviews
3. **Compare Colleges** — side-by-side comparison of 2–3 colleges with best-value highlighting

## Tech stack

- **Next.js 14** (App Router) — frontend framework + API routes
- **React 18** with **TypeScript** — strict typing throughout
- **TailwindCSS** — utility-first styling
- **Node.js API routes** — backend layer serving the dataset

No external database in this MVP — data is served from a typed in-memory dataset through API routes, which makes the architecture identical to one backed by Postgres: the UI never touches the data directly. Swapping the dataset for Prisma + Postgres later is a localized change in `src/lib/colleges.ts` only.

## Local setup

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Accept the default Next.js settings — no environment variables are required.
4. Hit Deploy.

## Project structure

```
src/
├── app/
│   ├── api/
│   │   ├── colleges/route.ts            # GET /api/colleges — list, filter, sort, paginate
│   │   ├── colleges/[id]/route.ts       # GET /api/colleges/:id — single college
│   │   └── compare/route.ts             # POST /api/compare — multi-college comparison
│   ├── colleges/[id]/page.tsx           # Detail page
│   ├── compare/page.tsx                 # Comparison page
│   ├── page.tsx                         # Home / listing page
│   ├── layout.tsx                       # Root layout (Navbar, CompareTray, footer)
│   └── globals.css                      # Tailwind + custom styles
├── components/
│   ├── Navbar.tsx
│   ├── CollegeCard.tsx
│   ├── FilterPanel.tsx
│   ├── CompareContext.tsx               # Compare state, localStorage-persisted
│   └── CompareTray.tsx                  # Floating selection tray
├── lib/
│   ├── colleges.ts                      # Dataset + filter/sort/find helpers
│   └── format.ts                        # INR + LPA formatting
└── types/
    └── college.ts                       # Shared TypeScript types
```

## Architecture decisions

### Why API routes instead of hardcoding data in components
The brief specifically calls out that data should come from APIs, not be hardcoded in the frontend. All three pages fetch from `/api/colleges`, `/api/colleges/[id]`, and `/api/compare`. The UI never imports the dataset directly. Swapping in a real database later is a one-file change.

### Why an in-memory dataset instead of Postgres + Prisma
For an MVP under a tight deadline, the goal is to demonstrate API architecture, validation, filtering, and frontend integration — not to spend most of the time on database plumbing that adds no visible value. The API layer is structured exactly as it would be against a real database, so the migration path is short.

### Why React Context (not Redux/Zustand) for compare state
The compared-colleges list is the only piece of cross-page state. A 50-line React Context with `localStorage` persistence is the right tool. A state library would be over-engineering.

### Why localStorage persistence for the compare list
Users expect their selection to survive page navigation and refresh. Server-side persistence would require auth and a database; localStorage is the right call for an unauthenticated MVP.

### Why debounced search
Hitting the API on every keystroke is wasteful. A 250ms debounce keeps the input responsive while not flooding the server.

### Why ignoring stale responses with a request counter
If the user types fast, multiple in-flight requests can resolve out of order. Tagging each request with a counter and dropping stale results prevents UI flicker and incorrect final state.

### Reliability
- **404s** when a college id is unknown
- **Empty state** when filters return no results, with a one-click reset
- **Error state** for network failures
- **Skeleton loaders** during initial load
- **Disabled state** on the compare button once 3 colleges are selected
- **Input clamping** on the API: pageSize is bounded `[1, 50]`, page is clamped to `[1, totalPages]`

## What's intentionally not built

- Authentication / saved items
- Predictor tool
- Q&A discussion
- A real database

These were skipped to allocate the time budget toward making the three chosen features genuinely strong rather than building six features at half quality.

## Data note

The college dataset (~18 institutions) is illustrative — designed to be realistic enough for evaluation but is not pulled from a live source. It includes the institutions a real Indian student would actually be comparing: IITs, IIMs, BITS, Bennett, Amity, Ashoka, Jindal, VIT, SRM, Manipal, Christ, Symbiosis, NMIMS, DU, LPU, Loyola, Shiv Nadar.
