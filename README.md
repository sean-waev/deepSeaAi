# deepsea.ai 🌊

A template front-end for **deepsea.ai**, a consulting job board, built with **Next.js (App Router)**, **TypeScript**, and **Material UI**. Design inspiration drawn from [jobs.managementconsulted.com](https://jobs.managementconsulted.com/).

> This is a UI template — all jobs and companies are mock/placeholder data. There is no backend.

## Features / Pages

| Page | Route | Highlights |
| --- | --- | --- |
| **Home / Landing** | `/` | Auto-rotating image carousel hero with a search bar (keywords, location, category), stats, category browser, featured jobs, CTA |
| **Jobs list** | `/jobs` | Sidebar filters by category, location, keyword search, and clickable tag chips; live result count |
| **Job detail** | `/jobs/[id]` | Full role description, responsibilities, requirements, sticky apply panel, related roles |
| **About** | `/about` | Mission, values, stats, and team sections |
| **Footer** | (global) | Instagram / YouTube / Facebook links + sitemap, shown on every page |
| **404** | (fallback) | Friendly "lost at sea" not-found page |

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router, static generation)
- [TypeScript](https://www.typescriptlang.org/)
- [Material UI v5](https://mui.com/) with `@mui/icons-material` and the App Router cache provider
- [Emotion](https://emotion.sh/) for styling
- Managed with **Yarn**

## Getting started

### Prerequisites

- Node.js 18.18+ (Node 20+ recommended)
- Yarn (Classic 1.x or via Corepack)

### Install

```bash
yarn install
```

### Run the dev server

```bash
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
yarn build   # create an optimized production build
yarn start   # serve the production build (run after yarn build)
yarn lint    # run ESLint
```

> Note: The home/landing carousel uses remote images from Unsplash, and fonts are fetched from Google Fonts at build time, so an internet connection is needed for the first build/run.

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout: theme provider, navbar, footer
│   ├── page.tsx            # Home / landing page
│   ├── not-found.tsx       # 404 page
│   ├── jobs/
│   │   ├── page.tsx        # Jobs list (wraps JobsExplorer in Suspense)
│   │   └── [id]/page.tsx   # Individual job listing
│   └── about/page.tsx      # About
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx          # Includes Instagram / YouTube / Facebook links
│   ├── HeroCarousel.tsx    # Auto-rotating landing carousel
│   ├── SearchBar.tsx       # Keyword / location / category search
│   ├── JobsExplorer.tsx    # Filterable jobs list (client)
│   └── JobCard.tsx
├── data/
│   ├── jobs.ts             # Mock jobs, categories, locations, tags
│   └── carousel.ts         # Landing carousel slide data
└── theme/
    └── theme.ts            # MUI "deep sea" theme (navy + teal)
```

## Customizing

- **Jobs & filters:** edit `src/data/jobs.ts` (the `JOBS` array plus `CATEGORIES`, `LOCATIONS`, `TAGS`).
- **Landing carousel:** edit `src/data/carousel.ts`.
- **Branding / colors:** edit the palette in `src/theme/theme.ts`.
- **Social links:** update the `SOCIALS` array in `src/components/Footer.tsx`.
