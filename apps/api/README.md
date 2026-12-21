# KhelDuniya API (Laravel)

Phase 1 skeleton for the KhelDuniya backend: REST API under `/api/v1`,
Eloquent models and migrations for the core tables from the documentation,
and Filament admin resource stubs for game QA.

Honest status: this skeleton was written as code only. PHP was not available
in the build environment, so it has NOT been executed, migrated or tested yet.
Treat the first local run as the real verification step.

## First run (on a machine with PHP 8.3+, Composer, PostgreSQL, Redis)

```bash
cd apps/api
composer install
cp .env.example .env
php artisan key:generate
# Edit .env: database, Redis and Cloudflare R2 credentials
php artisan migrate --seed
php artisan serve
```

Note: this folder is a skeleton, not a full `laravel new` application.
The fastest path is to create a fresh Laravel 11 app, then copy `app/`,
`routes/api.php` and `database/` from here into it, add the composer
requirements above, and install Filament:

```bash
composer create-project laravel/laravel khelduniya-api
cd khelduniya-api
composer require filament/filament:"^3.2" laravel/sanctum
php artisan filament:install --panels
```

Then copy the skeleton files in and run migrations.

## Endpoints (Milestone 1)

- `GET /api/v1/games` - list published games (filter: category, tag, playable)
- `GET /api/v1/games/{slug}` - one game with category, tags and media
- `GET /api/v1/categories` - all categories with game counts
- `GET /api/v1/search?q=` - search games by title, category or tag
- `POST /api/v1/events` - first-party analytics event ingestion
- `POST /api/v1/favorites` - toggle favorite (auth, Phase 2)
- `POST /api/v1/ratings` - rate a game (auth, Phase 2)
- `POST /api/v1/reports` - report a game
- `GET /api/v1/developer/analytics` - developer analytics (auth, Phase 2)
- `GET /api/v1/developer/earnings` - developer earnings (auth, Phase 2)
