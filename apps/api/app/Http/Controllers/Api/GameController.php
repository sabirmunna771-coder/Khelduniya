<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GameController extends Controller
{
    /**
     * GET /api/v1/games?category=puzzle&tag=match-3&playable=1&sort=popular
     */
    public function index(Request $request): JsonResponse
    {
        $query = Game::live()->with(['category', 'tags', 'media']);

        if ($category = $request->query('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $category));
        }
        if ($tag = $request->query('tag')) {
            $query->whereHas('tags', fn ($q) => $q->where('slug', $tag));
        }
        if ($request->boolean('playable')) {
            $query->whereNotNull('build_path');
        }

        match ($request->query('sort', 'popular')) {
            'rating' => $query->orderByDesc('rating_avg'),
            'newest' => $query->orderByDesc('published_at'),
            'az' => $query->orderBy('title'),
            default => $query->orderByDesc('plays_count'),
        };

        return response()->json([
            'data' => $query->paginate((int) $request->query('per_page', 24)),
        ]);
    }

    /** GET /api/v1/games/{slug} */
    public function show(string $slug): JsonResponse
    {
        $game = Game::live()
            ->with(['category', 'tags', 'media', 'developer'])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json(['data' => $game]);
    }
}
