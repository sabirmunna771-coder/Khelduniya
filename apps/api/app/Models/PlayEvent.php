<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PlayEvent extends Model
{
    protected $fillable = [
        'game_id', 'user_id', 'session_id', 'event_type',
        'duration_sec', 'device', 'country',
    ];

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }
}
