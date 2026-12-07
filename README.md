# Event Gurus

One-page site for Event Gurus Australia (eventgurus.com.au), the parent of
Get Loose, Easy Boat Hire and Party Hero. Next.js (App Router), TypeScript,
Tailwind CSS, hosted on Vercel. Same setup as the CodeHeads site.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing

- Brand cards (names, descriptions, links, logos): `src/lib/brands.ts`
- Brand logos: `public/brands/`
- Home page copy: `src/app/page.tsx`
- Colours: `src/app/globals.css`
- Event Gurus logo artwork goes in `Artwork/` (gitignored, like CodeHeads)

## Deploy

Push to GitHub and import the repo in Vercel, then add eventgurus.com.au
under the Vercel project's Domains.
