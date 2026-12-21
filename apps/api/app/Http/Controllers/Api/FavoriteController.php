<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    /** POST /api/v1/favorites { slug } - toggle, auth required (Phase 2). */
    public function toggle(Request $request): JsonResponse
    {
        $validated = $request->validate(['slug' => ['required', 'string']]);
        $game = Game::live()->where('slug', $validated['slug'])->firstOrFail();

        $result = $request->user()->favorites()->toggle($game->id);
        $favorited = count($result['attached']) > 0;

        return response()->json(['ok' => true, 'favorited' => $favorited]);
    }
}
