# KhelDuniya

**A World of Free Games** - a CrazyGames-style free browser games portal
(functional clone, original brand and original games only).

Players tap a game and play instantly in the browser. No download, no
install, account optional. Developers will publish HTML5 games, reach
players and earn from advertising (Phase 2).

Full plan: [docs/KhelDuniya-Complete-Documentation-v3.md](docs/KhelDuniya-Complete-Documentation-v3.md)

## Status: Phase 1, Milestone 1

Built and verified:

- `apps/web` - Next.js (App Router) + TypeScript + Tailwind player website.
  Homepage (featured, playable now, trending, new, popular, category rails,
  dense game grid), `/games` with filter/sort, category and tag pages,
  game pages with a lazy sandboxed iframe player (Play button, fullscreen,
  mute control, interactive rating stars, favorite toggle, share, report,
  related games), search with autocomplete, favorites and recently played
  (localStorage), legal pages, cookie consent, reserved house-ad slots,
  SEO metadata + Open Graph + JSON-LD + sitemap.xml + robots.txt.
  Production build passes (83 static pages) and a runtime smoke check
  returned HTTP 200 for the homepage, a playable game page, a game build
  file, the sitemap and the analytics stub endpoint.
- Seed catalogue of 16 games with full metadata, including the owner's
  Triple Tile, Parking Jam, Wool Connect, Sweet Pop, Bubble Shooter and
  Water Color Sort. Cover art is gradient + SVG generated in code.
- 4 original playable HTML5 mini-games shipped in the repo:
  Neon Snake, Memory Match, Bubble Pop and Reaction Tap
  (`apps/web/public/games/<slug>/index.html`).
  Catalogue entries without a web build yet show an honest
  "Coming Soon" state in the player instead of a broken iframe.
- First-party analytics helper posting to a Next.js stub route
  (`/api/events`) until the Laravel API is live.

Written as code, NOT yet executed:

- `apps/api` - Laravel API skeleton: `/api/v1` routes, models, migrations
  for the core tables, controllers, Filament admin resource stubs and a
  catalogue seeder. PHP was not available in the build environment, so
  this has not been run, migrated or tested. See `apps/api/README.md`
  for the first-run steps.

Not done yet (next milestones):

1. Accounts (email + Google) with cloud favorites and progress.
2. Real web builds for the owner's 6 games + admin ZIP upload pipeline
   with validation, preview and QA approval (Filament).
3. Laravel API live (PostgreSQL + Redis) and the web app reading from it.
4. Developer portal, test-launch workflow, KhelDuniya SDK, ads
   (banner / midgame / rewarded) and revenue share with payouts.
5. Domain, hosting, analytics accounts and ad partner approval
   (owner buys the domain: khelduniya.gg recommended).

## Run the website

```bash
git clone https://github.com/sabirmunna771-coder/Khelduniya.git
cd Khelduniya/apps/web
npm install
npm run dev
```

Open http://localhost:3000

Production check:

```bash
npm run build
npm run start
```

Optional environment variables (`apps/web/.env.local`):

```bash
NEXT_PUBLIC_SITE_URL=https://khelduniya.gg
NEXT_PUBLIC_ANALYTICS_URL=/api/events
```

## Repository layout

```
apps/web    Next.js player website (verified build)
apps/api    Laravel API + Filament admin skeleton (not yet executed)
docs/       Complete documentation v3 (source of truth)
```

Brand name, tagline and colours live in one place:
`apps/web/src/lib/brand.ts`. The site logo is a clean SVG recreation of
the selected tile-globe mark (`apps/web/public/logo.svg`); the PNG logo
masters stay on the owner's machine and are not in this repo because the
snapshot push is UTF-8 only.

## Rules

- Original or properly licensed games only. Never copy another portal's
  branding, assets, text or games.
- No emojis anywhere in UI or code; SVG icons only.
- Ads at natural breaks only, never during active gameplay.
