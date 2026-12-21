<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use App\Models\Rating;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RatingController extends Controller
{
    /** POST /api/v1/ratings { slug, stars, review_text? } - auth required (Phase 2). */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'slug' => ['required', 'string'],
            'stars' => ['required', 'integer', 'min:1', 'max:5'],
            'review_text' => ['nullable', 'string', 'max:1000'],
        ]);

        $game = Game::live()->where('slug', $validated['slug'])->firstOrFail();

        Rating::updateOrCreate(
            ['user_id' => $request->user()->id, 'game_id' => $game->id],
            [
                'stars' => $validated['stars'],
                'review_text' => $validated['review_text'] ?? null,
                'status' => 'approved',
            ]
        );

        $game->update([
            'rating_avg' => round((float) $game->ratings()->avg('stars'), 2),
            'rating_count' => $game->ratings()->count(),
        ]);

        return response()->json(['ok' => true, 'rating_avg' => $game->rating_avg]);
    }
}
