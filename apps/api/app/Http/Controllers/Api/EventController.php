<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Game;
use App\Models\PlayEvent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class EventController extends Controller
{
    private const EVENTS = [
        'page_view', 'game_card_impression', 'game_card_click', 'play_start',
        'gameplay_start', 'gameplay_stop', 'fullscreen', 'favorite', 'rating',
        'search', 'share', 'report', 'ad_impression', 'ad_rewarded_complete',
    ];

    /** POST /api/v1/events - first-party analytics ingestion. */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'event' => ['required', 'string', Rule::in(self::EVENTS)],
            'payload' => ['nullable', 'array'],
            'payload.slug' => ['nullable', 'string', 'max:120'],
            'payload.durationSec' => ['nullable', 'integer', 'min:0', 'max:86400'],
            'sessionId' => ['nullable', 'string', 'max:64'],
            'path' => ['nullable', 'string', 'max:255'],
        ]);

        $slug = $validated['payload']['slug'] ?? null;
        $gameId = $slug ? Game::where('slug', $slug)->value('id') : null;

        PlayEvent::create([
            'game_id' => $gameId,
            'user_id' => $request->user()?->id,
            'session_id' => $validated['sessionId'] ?? null,
            'event_type' => $validated['event'],
            'duration_sec' => $validated['payload']['durationSec'] ?? null,
            'device' => $request->userAgent(),
            'country' => $request->header('CF-IPCountry'),
        ]);

        if ($gameId && $validated['event'] === 'play_start') {
            Game::whereKey($gameId)->increment('plays_count');
        }

        return response()->json(['ok' => true], 202);
    }
}
