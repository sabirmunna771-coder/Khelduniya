<?php

namespace App\Models;

use App\Enums\GameStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * One QA decision on a game submission (approve test launch, request
 * changes, publish, reject). The checklist snapshot records exactly what
 * the reviewer saw, even if the template changes later.
 */
class QaReview extends Model
{
    protected $fillable = [
        'game_id', 'reviewer_id', 'decision', 'from_status', 'to_status',
        'checklist', 'note',
    ];

    protected function casts(): array
    {
        return [
            'checklist' => 'array',
            'from_status' => GameStatus::class,
            'to_status' => GameStatus::class,
        ];
    }

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewer_id');
    }
}
