# KhelDuniya — Complete Documentation v3

**Project:** A CrazyGames-style free browser games portal (functional clone, original brand)
**Prepared:** 21 December 2026
**Status:** Name + logo SELECTED by owner on 21 Dec 2026 (Option 3: KhelDuniya, replacing the earlier KhelDuniya pick the same day; may be changed later if needed), stack decided, ready for Phase 1 build approval

> Important: We clone the *model and functionality* of CrazyGames — instant browser games, categories, search, game pages, developer uploads, ads. We do **not** copy their name, logo, design assets, game files, thumbnails, or text. All branding and content on KhelDuniya must be original or properly licensed.

---

## 1. Name and Logo

### 1.1 Selected name: **KhelDuniya** (owner pick, 21 Dec 2026)

- **Meaning:** "Khel" = game/play, "Duniya" = world. KhelDuniya = **"the world of games"** — exactly what a big free-games portal promises.
- **Tagline:** **A World of Free Games.**
- **Positioning line:** "Free games, no download. Poori duniya ke games, ek hi jagah."
- **Why it works:** instantly understood by Pakistani/Indian players, premium globe identity, room to grow into many categories and languages, works for website + future app.
- **Alternatives considered and set aside:** KheloSab, TapDost, PlayJadoo (PlayJadoo was picked first on 21 Dec 2026, then replaced by KhelDuniya the same day; owner may revisit later — branding is kept in config/design tokens so a rename stays cheap).
- **Known clash:** a small football YouTube/Facebook channel already uses "Khel Duniya". Different field (sports videos vs browser games), but claim handles early and keep logo/identity clearly distinct.
- **Domain check (21 Dec 2026, RDAP):** `khelduniya.com` is **already registered** — do not plan on it. No registration record found (likely available, confirm at registrar) for: `khelduniya.gg` (**recommended** — .gg is the gaming extension), `playkhelduniya.com`, `khelduniya.pk`, `khelduniya.io`, `khelduniya.co`, `khelduniya.net`, `khelduniya.online`, `khelduniya.fun`. `.games` check was inconclusive. RDAP is not a purchase guarantee — confirm price/availability at checkout, and consider buying `.gg` + `playkhelduniya.com` together to protect the brand.
- **Social handles:** claim matching handles (YouTube, TikTok, Instagram, X, Facebook) right after buying the domain; if exact handle is taken by the football channel, use `khelduniya.gg` / `playkhelduniya` style handles consistently.
- **Trademark:** quick search is not legal clearance; check IPO Pakistan + USPTO/EUIPO before heavy ad spend.

### 1.2 Logo (v1 selected)

- **Mark:** Rounded squircle in violet-to-cyan gradient, glossy globe made of colorful game tiles, bold white play triangle in the center, thin gold orbit ring.
- **Wordmark:** "Khel" in white + "Duniya" in cyan, bold rounded geometric sans-serif.
- **Background:** Deep navy `#061633` (site background colour).
- **Files:**
  - `brand/KhelDuniya-Logo-v1.png` — horizontal lockup for website header
  - `brand/KhelDuniya-Icon-v1.png` — 1024×1024 icon only (favicon/app icon base)
- **Before final lock:** recreate the mark as clean vector (SVG) so it stays sharp at 16px favicon size; PNG v1 is the approved direction, not the production master.

### 1.3 Brand colours

| Role | Colour | Hex |
|---|---|---|
| Background (dark navy) | Deep Navy | `#061633` |
| Surface / cards | Navy Surface | `#0B2149` |
| Primary brand | Violet | `#6D28D9` → gradient to Cyan `#06B6D4` |
| Primary action (Play buttons) | Duniya Cyan | `#06B6D4` → gradient to `#22C3EE` |
| Accent 1 | Gold (orbit ring) | `#FFB81C` |
| Accent 2 | Coral | `#FF5A4E` |
| Accent 3 | Lime | `#7ED321` |
| Text primary | White | `#FFFFFF` |
| Text secondary | Soft Blue-Grey | `#A8B8D8` |

Typography: **Nunito** or **Baloo 2** for headings/logo feel (rounded, friendly), **Inter** for body/UI text. No emojis anywhere in UI — use SVG icons only (owner rule). Keep brand name, logo and colours in a single config/design-token file so a future rename is a small change, not a rebuild.

---

## 2. What We Are Building

KhelDuniya is a **distribution + monetization platform**, not a game studio:

- **Players** open the site, tap a game thumbnail, and play instantly in the browser. No download, no install, account optional.
- **Developers** (starting with our own games) upload HTML5 games; KhelDuniya gives them players, hosting, analytics and ad revenue share.
- **KhelDuniya earns** from advertising around and inside games (banners, midgame ads, rewarded ads), later premium/no-ads and in-game purchases for selected games.

Growth loop: SEO pages bring players → playtime/CTR data ranks the best games higher → better games keep players longer → ad revenue attracts more developers → more games bring more SEO pages. Traffic is the moat; code is the easy part.

---

## 3. Recommended Stack (Final Decision)

Chosen to match the owner's existing skills (Laravel, React, Next.js, React Native) and to launch fast without painting us into a corner.

| Layer | Technology | Why |
|---|---|---|
| Player website | **Next.js (App Router) + TypeScript** | Server-rendered pages = Google can index every game/category page. SEO is the business. |
| UI | **Tailwind CSS + shadcn/ui**, Framer Motion for micro-animations | Fast premium UI, consistent components. |
| Backend API | **Laravel (PHP 8.3+)**, REST API | Owner knows Laravel; queues, policies, mail, scheduling built in. |
| Admin / QA panel | **Laravel Filament** | Game approval, categories, featured slots, reports — built in days, not weeks. |
| Database | **PostgreSQL 16** | Reliable, JSONB for flexible game metadata, full-text search for MVP. |
| Cache / queues | **Redis** | Homepage ranking cache, upload processing, analytics aggregation jobs. |
| Game hosting | **Cloudflare R2 + Cloudflare CDN**, served from `games.khelduniya.com` | Cheap storage, zero egress fees, games isolated on a separate subdomain for security. |
| Media (thumbnails, covers, videos) | Cloudflare R2 + image resizing (Cloudflare Images or imgproxy) | Fast thumbnails = higher CTR. |
| Search | PostgreSQL full-text (MVP) → **Typesense** (later) | Autocomplete + typo tolerance when catalogue grows. |
| Auth | Laravel Fortify/Sanctum + Google login (Socialite); **guest play always allowed** | Account only for favorites, progress, developer portal. |
| Analytics | GA4 + our own event table (plays, playtime, CTR) → PostHog/ClickHouse later | Ranking needs first-party data. |
| Error tracking | Sentry | Know about broken games before players complain. |
| Email | Resend or Amazon SES | Verification, developer notifications. |
| Ads (phase 2) | Google AdSense / H5 Games Ads first; Google Ad Manager + partners later | Start simple, upgrade when traffic justifies it. |
| Hosting | Next.js on **Vercel** (or VPS), Laravel + Postgres + Redis on **Hetzner VPS** with Docker; Cloudflare DNS/WAF in front | Low cost, scales by upgrading one VPS. |
| CI/CD | GitHub + GitHub Actions | Auto test + deploy on merge. |
| Future app | React Native (Expo) shell reusing the same API + game catalogue | Same brand, same backend. |
| Future multiplayer | Laravel Reverb or a small Socket.IO service | Only when a multiplayer game needs it. Not in MVP. |

**What we deliberately do NOT use in MVP:** microservices, Kubernetes, custom ad server, real-time chat, crypto/rewards. All can be added later without rewriting.

---

## 4. Requirements Checklist

### 4.1 Accounts and services to create
- [ ] Domain registrar account + domain (see 1.4)
- [ ] Cloudflare account (DNS, CDN, R2 storage, WAF)
- [ ] Vercel account (frontend) and/or Hetzner account (backend VPS)
- [ ] GitHub repo (private) — monorepo: `apps/web` (Next.js), `apps/api` (Laravel), `packages/sdk`
- [ ] Google Analytics 4 + Google Search Console
- [ ] Sentry project
- [ ] Resend/SES for transactional email
- [ ] Google AdSense account (apply after site has real content + traffic; approval is not guaranteed)
- [ ] Social accounts with matching handle

### 4.2 Content required before launch
- [ ] Minimum **12–20 playable games** (see Section 9 for supply plan)
- [ ] Per game: HTML5 build (ZIP with `index.html`), title, slug, short + long description, how-to-play/controls, category + tags, thumbnail (800×800), cover (1920×1080), portrait cover (800×1200), 15–20s preview video, age rating, mobile/desktop support flags, orientation
- [ ] Legal pages: Privacy Policy, Terms of Service, Cookie Policy, DMCA/Copyright takedown page, Contact, About
- [ ] Developer terms (when developer portal opens): revenue share, payout threshold, content rules

### 4.3 People/roles (can be one person + AI at start)
- Owner/product: decisions, game supply, QA approval
- Developer: Next.js + Laravel (owner + Antigravity/Muse)
- QA: manual play-test of every submitted game before publish (non-negotiable)
- Later: community/moderation, SEO content writer

### 4.4 Testing devices
- Android phone (mid-range), iPhone if available, Windows laptop Chrome/Edge, one low-end device or throttled network test — games must load fast on slow connections.

---

## 5. Product Scope by Phase

### Phase 1 — MVP (launchable portal) — target 4–6 weeks
Player side:
- Homepage: hero/featured game, Trending, New, Popular, category rails, dense game-card grid (thumbnail, title, rating, plays)
- Category pages (`/games/puzzle`, `/games/racing`, …) and tag pages, all SEO-rendered
- Game page (`/game/triple-tile`): iframe player with Play button, fullscreen, mute, description, controls, rating stars, like/favorite, related games, share buttons
- Search with autocomplete
- Recently played (localStorage for guests, account-synced later)
- Guest play, optional account (email + Google), favorites
- Mobile-first responsive design + PWA install prompt
- Basic ads slots reserved in layout (can stay empty/house ads until AdSense approves)

Admin side (Filament):
- Add/edit games manually: upload ZIP → auto-validate → preview → publish
- Categories/tags CRUD, featured/trending pinning
- Reports queue (broken game / copyright), user management
- Dashboard: plays, playtime, CTR per game

### Phase 2 — Developer platform + monetization — target +4–6 weeks
- Developer registration + portal: submit game (ZIP + covers + video + description), track status (pending → QA → test launch → live), analytics, earnings
- QA workflow with checklist + rejection reasons
- **Test Launch:** new games shown to limited audience 7–14 days, ads off, measure CTR/playtime/retention; pass → full launch
- **KhelDuniya SDK** (small JS file developers include): `gameplayStart`, `gameplayStop`, midgame ad, rewarded ad, cloud save, user info
- Ads live: banners, midgame (max ~1 per 3 minutes), rewarded (watch ad → booster/life)
- Revenue share + payouts (proposed 70% developer / 30% KhelDuniya, monthly, $50 threshold — final decision before portal opens; payout method must work from Pakistan: PayPal/Wise/bank — verify)
- Ratings/reviews with moderation, comments (moderated), leaderboards for SDK games

### Phase 3 — Growth
- Personalized recommendations ("Because you played…"), daily games/streaks, achievements
- Multiplayer invite links for supported games
- Urdu + other language versions (i18n routes)
- Premium no-ads subscription, in-game purchases for selected games
- React Native app sharing the same catalogue/API
- Direct advertiser deals, sponsorships

---

## 6. Pages and Routes

```
/                          Homepage
/games                     All games (filter/sort)
/games/[category]          Category page (SEO)
/tag/[tag]                 Tag page (SEO)
/game/[slug]               Game page + player (SEO, main money page)
/search?q=                 Search results
/new  /trending  /popular  Curated lists (SEO)
/favorites                 Logged-in favorites
/recent                    Recently played
/login  /register  /profile
/developers                Developer landing (why publish, revenue share)
/developer/*               Developer portal (dashboard, submit, analytics, earnings)
/admin/*                   Filament admin + QA
/about /contact /privacy /terms /cookies /dmca
/blog or /guides           SEO guides ("Best puzzle games online", how-to-play posts)
```

Subdomains: `games.khelduniya.com` (game files), `api.khelduniya.com` (Laravel API), `cdn.khelduniya.com` (media, optional).

---

## 7. Core Systems Design

### 7.1 Game hosting and player
- Each game is a static HTML5 build stored in R2 under `games/{slug}/{version}/`, served via CDN from `games.khelduniya.com`.
- Player page embeds it in a **sandboxed iframe** (`sandbox="allow-scripts allow-same-origin allow-pointer-lock"` tuned per need) — game code can never touch the main site's cookies/session.
- Play flow: thumbnail + big Play button → click loads iframe (lazy, keeps page fast + measurable CTR) → fullscreen/mute controls in our chrome around the game.
- Versioning: new upload = new version folder; rollback = point slug back to old version. Never overwrite live files.

### 7.2 Upload pipeline (admin + developer)
1. Upload ZIP (max initial size target ≤ 50 MB, aim ≤ 20 MB for mobile).
2. Server validates: `index.html` exists, file count/size limits, no path traversal (zip-slip), no executable server files, relative paths only.
3. Extract to staging, virus-scan, generate preview URL (signed, expiring).
4. QA plays the preview on desktop + mobile against checklist (loads < 5s, controls work, no external ads/links, no copyrighted assets, PEGI-12-safe content).
5. Approve → publish to CDN, purge cache, add to sitemap. Reject → reason sent to developer.

### 7.3 Ranking algorithm
Homepage/category order is computed daily (and cached in Redis):

```
score = (thumbnail CTR × 0.30) + (avg playtime, normalized × 0.35)
      + (D1 retention × 0.20) + (rating × 0.10) + (freshness boost × 0.05)
```

New games get a freshness boost so they can prove themselves; pinned/featured slots are manual overrides by admin. This mirrors how big portals surface winners without editors picking everything.

### 7.4 Analytics events (first-party)
`page_view`, `game_card_impression`, `game_card_click`, `play_start`, `gameplay_start`, `gameplay_stop` (with duration), `fullscreen`, `favorite`, `rating`, `ad_impression`, `ad_rewarded_complete`, `share`, `search`. Store raw events in Postgres (partitioned by month); aggregate nightly into `game_daily_stats`. Move to ClickHouse only when volume hurts.

### 7.5 SEO (the growth engine)
- Every game/category/tag page server-rendered with unique title, meta description, Open Graph image (game cover), canonical URL, JSON-LD (`VideoGame` + `BreadcrumbList`).
- XML sitemaps split by type, auto-updated on publish; robots.txt; internal linking (related games, category rails, footer category links).
- Guide content targeting searches like "play puzzle games online free", "triple tile game online" — honest, useful pages, no keyword stuffing.
- Performance budget: LCP < 2.5s on mid-range Android, thumbnails WebP/AVIF, lazy-load below fold, game iframe loads only after Play click.
- Search Console monitored weekly; fix indexing errors fast.

### 7.6 Ads rules (protect player experience)
- No ads during active gameplay. Banners around player, midgame only at natural breaks (level end/game over, max ~1 per 3 min), rewarded always optional.
- Reserve fixed-size ad slots in layout to avoid page jump (CLS).
- House ads (promote our own games/app) fill unsold slots.

### 7.7 Security, privacy, safety
- HTTPS everywhere, Cloudflare WAF + rate limiting, secure headers (CSP on main site; games isolated on their subdomain).
- Passwords hashed (bcrypt/argon2 via Laravel), email verification, 2FA for admin/developer payout accounts.
- GDPR/CCPA cookie consent; collect minimum data; guest play needs no account.
- Child safety: no chat in MVP, moderated comments later, age ratings per game, report button on every game page.
- DMCA takedown process + repeat-infringer policy; only licensed/original games. **Never scrape or re-host CrazyGames/Poki games.**

---

## 8. Database Schema (core tables)

```
users            id, name, email, password, avatar, role (player/developer/admin), email_verified_at
developers       id, user_id, studio_name, payout_method, payout_details_encrypted, status
games            id, developer_id, title, slug, description, instructions, category_id,
                 status (draft/qa/test/live/rejected/disabled), orientation, supports_mobile,
                 supports_desktop, age_rating, version, build_path, size_mb,
                 rating_avg, rating_count, plays_count, featured, published_at
game_media       id, game_id, type (thumb/cover/portrait/video/screenshot), path, width, height
categories       id, name, slug, icon, sort_order, seo_title, seo_description
tags             id, name, slug
game_tag         game_id, tag_id
favorites        user_id, game_id
ratings          user_id, game_id, stars, review_text, status (moderation)
play_events      id, game_id, user_id nullable, session_id, event_type, duration_sec,
                 device, country, created_at
game_daily_stats game_id, date, impressions, clicks, ctr, plays, avg_playtime, retention_d1, revenue
ad_events        id, game_id, type (banner/midgame/rewarded), revenue, created_at
earnings         developer_id, game_id, period, gross, share_pct, amount, status
payouts          developer_id, amount, method, status, paid_at
reports          id, game_id, user_id nullable, reason, details, status
```

API (Laravel, `/api/v1`): `GET /games`, `GET /games/{slug}`, `GET /categories`, `GET /search`, `POST /events`, `POST /favorites`, `POST /ratings`, developer: `POST /developer/games`, `GET /developer/analytics`, `GET /developer/earnings`. Next.js reads public data server-side with ISR caching (revalidate 60–300s) so pages stay fast and fresh.

---

## 9. Game Supply Plan (content is the real work)

Launch catalogue from games we already own or have in progress:
1. Triple Tile (flagship — premium UI approved, 30 levels)
2. Parking Jam (20 levels)
3. Wool Connect (10 levels, locked logic)
4. Sweet Pop match-3 (30 levels)
5. Bubble Shooter
6. Water Color Sort
7. Plus quick originals to fill categories: Block Blast, Fruit Merge, Sudoku, Chess, Ludo, Snake/Arcade classics (original implementations)

Then grow supply three ways:
- **Licensed feeds** (GameDistribution / GameMonetize / GamePix publisher programs): thousands of HTML5 games legally embeddable with revenue share — read each program's terms before use; quality varies, curate hard.
- **Direct developers:** outreach to indie HTML5 devs with the test-launch + revenue-share offer.
- **Our own studio pipeline:** 1 new small game every 2–4 weeks keeps "New" rail alive.

Quality bar: every game manually QA'd, mobile-friendly preferred, initial download ≤ 20 MB target, no external ads or store links inside games.

---

## 10. Timeline (solo developer + AI assistance)

| Week | Deliverable |
|---|---|
| 1 | Domain, branding final (vector logo), repo, Next.js + Laravel skeleton, design system, homepage UI |
| 2 | Category/game pages, player iframe, search, guest recent/favorites |
| 3 | Filament admin, game upload pipeline, publish first 6 own games, SEO basics (meta, sitemap, schema) |
| 4 | Accounts, ratings, analytics events + dashboard, legal pages, performance pass |
| 5 | QA on real devices, fix list, soft launch, Search Console + GA4 verified |
| 6 | Buffer / polish / first guide articles; public launch |

Phase 2 (developer portal, SDK, ads, payouts): weeks 7–12. Timelines assume focused work; game supply preparation runs in parallel from week 1.

---

## 11. Cost Estimate (monthly, MVP stage)

| Item | Estimate |
|---|---|
| Domain | ~$10–15 / year |
| Hetzner VPS (backend + DB + Redis) | €5–15 / month |
| Vercel (frontend) | Free tier → $20 / month when needed |
| Cloudflare R2 + CDN | Free tier → ~$5–15 / month with traffic |
| Email (Resend/SES) | Free tier → ~$10 / month |
| Sentry | Free tier |
| **Total MVP** | **~$15–60 / month** |

Costs scale with traffic, but so does ad revenue. The expensive part is not servers — it is getting players (SEO time) and games (supply).

---

## 12. Risks and Honest Warnings

1. **Traffic is slow at first.** SEO takes months. Plan social/video promotion (TikTok/Reels/Shorts gameplay clips — we already make ad videos) to seed players.
2. **AdSense approval + low early RPM.** Revenue will be small until traffic grows; treat year 1 as building an asset.
3. **Copyright.** One pirated game can kill AdSense and the domain's reputation. Licensed/original only, DMCA process ready.
4. **Game quality.** A portal with 500 bad games loses to one with 50 good ones. QA everything.
5. **Payouts from Pakistan.** Verify PayPal/Wise/bank routes for developer payouts *before* promising revenue share.
6. **Name/domain.** Lock domain + handles before public announcement; trademark check before heavy ad spend.

---

## 13. Acceptance Criteria for MVP Launch

- [ ] Homepage, category, game, search pages live, mobile + desktop, no layout breakage
- [ ] ≥12 games playable end-to-end on Android Chrome + desktop Chrome/Edge
- [ ] Game page loads < 2.5s LCP (throttled 4G test), Play click starts game < 5s
- [ ] Admin can upload a ZIP game and publish it without developer help
- [ ] Analytics dashboard shows impressions, clicks, plays, playtime per game
- [ ] Sitemap submitted, pages indexable, meta/OG/schema verified
- [ ] Legal pages live, cookie consent working, report button working
- [ ] Backups automated (DB daily, R2 versioning), uptime monitor alerting

---

## 14. Decisions Needed From Owner

1. Name **KhelDuniya** + logo selected 21 Dec 2026 (changeable later if needed).
2. Buy `khelduniya.gg` (recommended; `khelduniya.com` already registered — RDAP 21 Dec 2026) and ideally `playkhelduniya.com` too + claim social handles.
3. MVP launch games list — confirm the 6 own games + which quick originals to add.
4. Developer portal in MVP, or Phase 2 as planned? (Recommendation: Phase 2.)
5. Revenue share % and payout threshold for developers (Phase 2 decision, can decide later).

---

## 15. Copy-Paste Prompt for Antigravity (Phase 1 Build)

```
Build Phase 1 (MVP) of "KhelDuniya", a free browser games portal (CrazyGames-style
functionality, original brand). Follow KhelDuniya-Complete-Documentation-v1.md exactly.

Stack: Next.js App Router + TypeScript + Tailwind + shadcn/ui (player site, SEO
server-rendered), Laravel API + Filament admin, PostgreSQL, Redis, Cloudflare R2
for game builds served from games subdomain, sandboxed iframe player.

Brand: deep navy #061633 background, violet #6D28D9 to cyan #06B6D4 primary, cyan play buttons, gold/coral/lime accents, Nunito headings + Inter body, SVG icons only, NO emojis anywhere.

Build: homepage (featured, trending, new, category rails, game grid), category
and tag pages, game page with lazy iframe player + fullscreen/mute + related
games, search with autocomplete, guest recently-played (localStorage), optional
auth (email + Google) with favorites, Filament admin with ZIP game upload +
validation + preview + publish flow, first-party analytics events
(impression/click/play/playtime) with admin dashboard, SEO (meta, OG, JSON-LD,
sitemaps), legal pages, cookie consent, report button.

Seed with the owner's games (Triple Tile, Parking Jam, Wool Connect, Sweet Pop,
Bubble Shooter, Water Color Sort) as placeholder entries with real metadata
structure. Mobile-first, LCP < 2.5s, accessible, no copied assets or text from
any existing games portal.
```

---

*End of documentation v1. Next step: owner approves Phase 1 scope and buys the domain, then build starts.*
