# KhelDuniya

**A World of Free Games** - a CrazyGames-style free browser games portal
(functional clone, original brand and original games only).

Players tap a game and play instantly in the browser. No download, no
install, account optional. Developers will publish HTML5 games, reach
players and earn from advertising (Phase 2).

Full plan: [docs/KhelDuniya-Complete-Documentation-v3.md](docs/KhelDuniya-Complete-Documentation-v3.md)

## Status: Milestone 3 + 3D v2 + test developers

Test developer accounts (demo mode, one-tap on `/login`; also seeded by
the Laravel `TestDeveloperSeeder`): Ali Raza `ali@khelduniya.test`,
Sara Khan `sara@khelduniya.test`, Hamza Malik `hamza@khelduniya.test`,
password `Test1234` for all three. Each has 2 published playable games
(Ali: Neon Snake, Memory Match; Sara: Bubble Pop, Reaction Tap; Hamza:
Brick Breaker, Sky Hop) and a public profile at
`/developer/<username>`. Playable Now has 36 games (full catalogue, zero coming soon). The `/developer`
page explains the upload flow step by step: games are built outside
(Unity/Godot/Construct/HTML5), exported as a web-build ZIP with
`index.html` inside (max 50 MB), uploaded via Submit Game, QA reviewed,
test launched, then published.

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
- Seed catalogue of 36 games with full metadata, including the owner's
  Triple Tile, Parking Jam, Wool Connect, Sweet Pop, Bubble Shooter and
  Water Color Sort. Cover art is AI 3D-rendered key art embedded in SVG covers, with hover preview videos.
- 36 playable HTML5 games shipped in the repo
  (`apps/web/public/games/<slug>/index.html`), including the owner's
  6 games as real standalone web builds (Milestone 3): Triple Tile
  (30 levels), Parking Jam (20 BFS solver-verified levels), Wool
  Connect (10 solver-verified levels, solid-strand bottom-up unravel,
  no spool counts), Sweet Pop (10 match-3 levels), Bubble Shooter
  (10 levels) and Water Color Sort (16 solver-verified levels), plus
  Neon Snake, Memory Match, Bubble Pop, Reaction Tap, Brick Breaker,
  Sky Hop, Block Blast, Fruit Merge, Sudoku Daily, Chess Master,
  Ludo Kingdom, City Parking 3D, Number Merge, Mine Finder,
  Word Search, Fruit Slice, Tower Stack, Penalty Kick, Checkers King, Solitaire Classic,
  Mahjong Match, Pipe Connect, Neon Racer, Mountain Drive,
  Archery Master, Basketball Hoops, Pool 8 Ball, Space Defender,
  Frog Crossing and Gem Cascade.
- First-party analytics helper posting to a Next.js stub route
  (`/api/events`) until the Laravel API is live.
- Milestone 2 web: accounts (`/login`, `/register`, `/forgot-password`,
  `/profile`) with a demo localStorage adapter (salted SHA-256 password
  hashes, never plaintext) that switches to the Laravel API automatically
  when `NEXT_PUBLIC_API_URL` is set; header account menu + mobile Profile
  tab; developer portal (`/developer`, `/developer/submit`,
  `/developer/games`, `/developer/games/[id]`) with a 4-step submission
  form, in-browser ZIP inspection (central-directory parse: file count,
  index.html at root or single top folder, blocked executables, 50 MB /
  1500-file limits), draft autosave, QA checklist, pipeline and timeline.
  Seeded demo submissions show the test-launch / in-QA / changes-requested
  stages. Demo-mode submissions and accounts live on the device only and
  are labelled as such in the UI; stats (plays/CTR/revenue) are
  placeholders until analytics and ads launch. Production build passes
  with the new routes.

Written as code, NOT yet executed:

- `apps/api` - Laravel API: `/api/v1` routes, models, migrations,
  controllers, Filament admin and a catalogue seeder. Milestone 2 adds
  Sanctum auth (register/login/logout/me/forgot-password), developer
  profiles, game submissions with ZIP upload validation/extraction
  (zip-slip protection, index.html rules), a `GameStatus` enum with
  guarded transitions, QA reviews, policies, form requests, API
  resources, and Filament QA decision actions (approve test launch /
  request changes / publish / reject). PHP was not available in the build
  environment, so this has not been run, migrated or tested. See
  `apps/api/README.md` for endpoints and first-run steps.

Not done yet (next milestones):

1. Laravel API live (PostgreSQL + Redis, mail for password resets) and
   the web app switched to it via `NEXT_PUBLIC_API_URL`; then cloud
   favorites/progress and Google sign-in.
2. Playable QA preview of uploaded builds in the developer portal;
   real-device play-testing of the 10 shipped games.
3. Test-launch traffic splitting + CTR/playtime aggregation, KhelDuniya
   SDK, ads (banner / midgame / rewarded) and revenue share with payouts
   (70/30, $50 threshold is still a proposal, not final terms).
4. Domain, hosting, analytics accounts and ad partner approval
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
# Milestone 2: set this to switch accounts/developer portal from the
# device-local demo adapter to the Laravel API (no trailing /api/v1).
# NEXT_PUBLIC_API_URL=https://api.khelduniya.gg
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
