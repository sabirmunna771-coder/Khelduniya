<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class GameMedia extends Model
{
    protected $table = 'game_media';

    protected $fillable = ['game_id', 'type', 'path', 'width', 'height'];

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }
}
