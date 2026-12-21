<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Developer portal endpoints (Phase 2).
 * Milestone 1 returns honest placeholder responses so the frontend and
 * documentation agree on the contract before the portal is built.
 */
class DeveloperController extends Controller
{
    /** POST /api/v1/developer/games - ZIP upload pipeline lands in Phase 2. */
    public function storeGame(Request $request): JsonResponse
    {
        return response()->json([
            'ok' => false,
            'message' => 'Developer game submission opens in Phase 2. Email hello@khelduniya.gg to publish meanwhile.',
        ], 501);
    }

    /** GET /api/v1/developer/analytics */
    public function analytics(Request $request): JsonResponse
    {
        $developer = $request->user()?->developer;
        if (! $developer) {
            return response()->json(['ok' => false, 'message' => 'No developer profile.'], 403);
        }

        return response()->json([
            'data' => $developer->games()
                ->withSum('reports', 'id')
                ->get(['id', 'title', 'slug', 'status', 'plays_count', 'rating_avg']),
        ]);
    }

    /** GET /api/v1/developer/earnings */
    public function earnings(Request $request): JsonResponse
    {
        return response()->json([
            'data' => [],
            'message' => 'Earnings begin when advertising launches in Phase 2.',
        ]);
    }
}
