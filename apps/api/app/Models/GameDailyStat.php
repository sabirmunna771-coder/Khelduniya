<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class GameDailyStat extends Model
{
    protected $table = 'game_daily_stats';

    protected $fillable = [
        'game_id', 'date', 'impressions', 'clicks', 'ctr',
        'plays', 'avg_playtime', 'retention_d1', 'revenue',
    ];

    protected function casts(): array
    {
        return ['date' => 'date'];
    }

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }
}
