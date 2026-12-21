# KhelDuniya API (Laravel)

Backend for KhelDuniya: REST API under `/api/v1`, Eloquent models and
migrations, Sanctum accounts, the developer submission pipeline with ZIP
upload validation, and a Filament admin for QA decisions.

Honest status: this code was written without PHP available in the build
environment, so it has NOT been executed, migrated or tested yet. Treat the
first local run as the real verification step. The web app runs standalone
in demo mode until this API is live (set `NEXT_PUBLIC_API_URL` in
`apps/web/.env.local` to switch it over; no trailing `/api/v1`).

## First run (on a machine with PHP 8.3+, Composer, PostgreSQL, Redis)

Note: this folder is a skeleton, not a full `laravel new` application.
The fastest path is to create a fresh Laravel 11 app, then copy `app/`,
`routes/api.php` and `database/` from here into it, add the composer
requirements, and install Filament + Sanctum:

```bash
composer create-project laravel/laravel khelduniya-api
cd khelduniya-api
composer require filament/filament:"^3.2" laravel/sanctum
php artisan filament:install --panels
# copy app/, routes/api.php, database/ from this folder over the fresh app
cp .env.example .env   # then edit: database, Redis, mail, storage
php artisan key:generate
php artisan migrate --seed
php artisan storage:link   # uploaded builds/covers are served from public disk
php artisan serve
```

Requirements beyond the defaults:

- PHP `zip` extension (ZipArchive) for build uploads.
- Mail configured (`MAIL_*`) or password-reset links will not arrive;
  the forgot-password endpoint always returns the same message either way.
- An admin user for Filament: create a user and set `role = 'admin'`
  (tinker: `User::where('email', '...')->update(['role' => 'admin'])`).
  `GamePolicy` grants admins every ability, including QA decisions.
- Upload limits: PHP `upload_max_filesize` / `post_max_size` and the web
  server body limit must allow 50 MB for `POST .../upload`.

## How submissions work (Milestone 2)

A submission is a `games` row moving through `App\Enums\GameStatus`:
`draft -> in_qa -> test_launch -> published`, with `changes_requested`
and `rejected` branches and a `disabled` kill-switch. Transitions are
guarded by the enum; Milestone 1 values (`qa`/`test`/`live`) are mapped
by the Milestone 2 migration.

1. Developer creates a profile, then a draft submission (metadata + cover).
2. Developer uploads the HTML5 ZIP. `ZipUploadService` enforces: `.zip`
   only, 50 MB max (20 MB mobile target = warning), 1500 files max,
   `index.html` at the root or inside a single top folder, no zip-slip
   paths or symlinks, no executable/server files (php/exe/sh/...). It
   extracts to `storage/app/public/games/{slug}/{version}/`, keeps the
   archive under `storage/app/game-builds/`, and stores a manifest.
3. Developer submits for QA (`in_qa`, checklist reset to pending).
4. Admin reviews in Filament (checklist fields + preview build path) and
   uses the decision actions: approve test launch, request changes
   (note required), publish, reject (reason required). Each decision
   writes a `qa_reviews` row with the checklist snapshot and stamps
   `reviewed_at` / `review_note` for the developer to see.

Revenue share (proposed 70/30, $50 payout threshold) is not final;
`games.revenue_share_percent` stays null until terms are agreed.

## Endpoints

Public:

- `GET /api/v1/games` - list published games (filter: category, tag, playable)
- `GET /api/v1/games/{slug}` - one game with category, tags and media
- `GET /api/v1/categories` - all categories with game counts
- `GET /api/v1/search?q=` - search games by title, category or tag
- `POST /api/v1/events` - first-party analytics event ingestion
- `POST /api/v1/reports` - report a game
- `POST /api/v1/auth/register` - `{name, email, password}` -> `{data: {user, token}}`
- `POST /api/v1/auth/login` - `{email, password}` -> `{data: {user, token}}`
- `POST /api/v1/auth/forgot-password` - `{email}` (always the same response)

Authenticated (`Authorization: Bearer <token>`, Sanctum):

- `GET /api/v1/auth/me` - current user
- `PATCH /api/v1/auth/me` - update display name / avatar
- `POST /api/v1/auth/logout` - revoke the current token
- `POST /api/v1/favorites` - toggle favorite `{slug}`
- `POST /api/v1/ratings` - rate a game `{slug, stars, review_text?}`
- `GET /api/v1/developer/profile` - developer profile (404 until created)
- `POST /api/v1/developer/profile` - create/update `{studio_name, website?, bio?, country?}`
- `GET /api/v1/developer/games` - my submissions (filter: `status`)
- `POST /api/v1/developer/games` - create draft submission
- `GET /api/v1/developer/games/{id}` - one submission
- `PUT|PATCH /api/v1/developer/games/{id}` - edit (draft / changes-requested only)
- `POST /api/v1/developer/games/{id}/upload` - multipart `build` ZIP (+ optional `version`)
- `POST /api/v1/developer/games/{id}/submit` - send to QA (needs an uploaded build)
- `DELETE /api/v1/developer/games/{id}` - withdraw (not when published)
- `GET /api/v1/developer/analytics` - plays/ratings per game
- `GET /api/v1/developer/earnings` - empty until ads launch

Submission ownership and edit windows are enforced by `App\Policies\GamePolicy`
(auto-discovered; admins bypass via `before()`).
