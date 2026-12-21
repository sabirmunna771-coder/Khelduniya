<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\DeveloperController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\GameController;
use App\Http\Controllers\Api\GameSubmissionController;
use App\Http\Controllers\Api\RatingController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\SearchController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| KhelDuniya API routes
|--------------------------------------------------------------------------
| Public catalogue reads are cached by the Next.js frontend (ISR).
| Accounts, player writes and the developer portal sit behind Sanctum
| bearer tokens (Milestone 2).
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

    // Accounts (public entry points, throttled)
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register'])
            ->middleware('throttle:10,1');
        Route::post('/login', [AuthController::class, 'login'])
            ->middleware('throttle:10,1');
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])
            ->middleware('throttle:5,1');
    });

    Route::middleware('auth:sanctum')->group(function () {
        // Session
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::patch('/auth/me', [AuthController::class, 'updateMe']);

        // Authenticated player actions
        Route::post('/favorites', [FavoriteController::class, 'toggle']);
        Route::post('/ratings', [RatingController::class, 'store']);

        // Developer portal
        Route::prefix('developer')->group(function () {
            Route::get('/profile', [DeveloperController::class, 'profile']);
            Route::post('/profile', [DeveloperController::class, 'storeProfile']);
            Route::get('/analytics', [DeveloperController::class, 'analytics']);
            Route::get('/earnings', [DeveloperController::class, 'earnings']);

            Route::get('/games', [GameSubmissionController::class, 'index']);
            Route::post('/games', [GameSubmissionController::class, 'store']);
            // {game:id}: submissions bind by id, public catalogue by slug.
            Route::get('/games/{game:id}', [GameSubmissionController::class, 'show']);
            Route::match(['put', 'patch'], '/games/{game:id}', [GameSubmissionController::class, 'update']);
            Route::post('/games/{game:id}/upload', [GameSubmissionController::class, 'upload']);
            Route::post('/games/{game:id}/submit', [GameSubmissionController::class, 'submit']);
            Route::delete('/games/{game:id}', [GameSubmissionController::class, 'destroy']);
        });
    });
});
