<?php

use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\DeveloperController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\GameController;
use App\Http\Controllers\Api\RatingController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\SearchController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| KhelDuniya API routes
|--------------------------------------------------------------------------
| Public catalogue reads are cached by the Next.js frontend (ISR).
| Writes that need an account sit behind Sanctum auth (Phase 2).
*/

Route::prefix('v1')->group(function () {
    // Public catalogue
    Route::get('/games', [GameController::class, 'index']);
    Route::get('/games/{slug}', [GameController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/search', SearchController::class);

    // First-party analytics ingestion (guest friendly)
    Route::post('/events', [EventController::class, 'store']);

    // Reports (guest friendly, rate limited at the edge)
    Route::post('/reports', [ReportController::class, 'store']);

    // Authenticated player actions (Phase 2)
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/favorites', [FavoriteController::class, 'toggle']);
        Route::post('/ratings', [RatingController::class, 'store']);

        // Developer portal (Phase 2)
        Route::prefix('developer')->group(function () {
            Route::post('/games', [DeveloperController::class, 'storeGame']);
            Route::get('/analytics', [DeveloperController::class, 'analytics']);
            Route::get('/earnings', [DeveloperController::class, 'earnings']);
        });
    });
});
