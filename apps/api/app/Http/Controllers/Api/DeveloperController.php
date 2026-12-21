<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreDeveloperProfileRequest;
use App\Http\Resources\DeveloperResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Developer profile + reporting (Milestone 2).
 * Game submissions themselves live in GameSubmissionController.
 */
class DeveloperController extends Controller
{
    /** GET /api/v1/developer/profile */
    public function profile(Request $request): JsonResponse
    {
        $developer = $request->user()?->developer;
        if (! $developer) {
            return response()->json([
                'ok' => false,
                'message' => 'No developer profile yet. Create one to start publishing.',
            ], 404);
        }

        return response()->json([
            'data' => new DeveloperResource($developer->loadCount('games')),
        ]);
    }

    /** POST /api/v1/developer/profile - create or update the profile. */
    public function storeProfile(StoreDeveloperProfileRequest $request): JsonResponse
    {
        $user = $request->user();

        $developer = $user->developer()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'studio_name' => $request->string('studio_name'),
                'website' => $request->input('website'),
                'bio' => $request->input('bio'),
                'country' => $request->input('country') ? strtoupper($request->string('country')) : null,
                'status' => $user->developer?->status ?? 'active',
            ]
        );

        if ($user->role === 'player') {
            $user->forceFill(['role' => 'developer'])->save();
        }

        return response()->json([
            'data' => new DeveloperResource($developer->loadCount('games')),
        ], $developer->wasRecentlyCreated ? 201 : 200);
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
                ->orderByDesc('plays_count')
                ->get(['id', 'title', 'slug', 'status', 'plays_count', 'rating_avg', 'rating_count']),
            // CTR / playtime arrive with test-launch stats aggregation.
            'message' => 'Plays and ratings are live; CTR and revenue begin with test-launch analytics.',
        ]);
    }

    /** GET /api/v1/developer/earnings */
    public function earnings(Request $request): JsonResponse
    {
        return response()->json([
            'data' => [],
            'message' => 'Earnings begin when advertising launches. Proposed split is 70/30 with a $50 payout threshold (proposal, not final).',
        ]);
    }
}
