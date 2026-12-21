<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    /** GET /api/v1/search?q=tile */
    public function __invoke(Request $request): JsonResponse
    {
        $q = trim((string) $request->query('q', ''));

        $query = Game::live()->with(['category', 'tags']);
        if ($q !== '') {
            $like = '%'.strtolower($q).'%';
            $query->where(function ($sub) use ($like) {
                $sub->whereRaw('LOWER(title) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(description) LIKE ?', [$like])
                    ->orWhereHas('category', fn ($c) => $c->whereRaw('LOWER(slug) LIKE ?', [$like]))
                    ->orWhereHas('tags', fn ($t) => $t->whereRaw('LOWER(slug) LIKE ?', [$like]));
            });
        }

        return response()->json([
            'data' => $query->orderByDesc('plays_count')->limit(48)->get(),
            'query' => $q,
        ]);
    }
}
