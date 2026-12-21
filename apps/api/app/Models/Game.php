<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Game extends Model
{
    public const STATUS_DRAFT = 'draft';
    public const STATUS_QA = 'qa';
    public const STATUS_TEST = 'test';
    public const STATUS_LIVE = 'live';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_DISABLED = 'disabled';

    protected $fillable = [
        'developer_id', 'category_id', 'title', 'slug', 'description', 'instructions',
        'status', 'orientation', 'supports_mobile', 'supports_desktop', 'age_rating',
        'version', 'build_path', 'size_mb', 'rating_avg', 'rating_count',
        'plays_count', 'featured', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'supports_mobile' => 'boolean',
            'supports_desktop' => 'boolean',
            'featured' => 'boolean',
            'rating_avg' => 'float',
            'size_mb' => 'float',
            'published_at' => 'datetime',
        ];
    }

    public function developer(): BelongsTo
    {
        return $this->belongsTo(Developer::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class, 'game_tag');
    }

    public function media(): HasMany
    {
        return $this->hasMany(GameMedia::class);
    }

    public function ratings(): HasMany
    {
        return $this->hasMany(Rating::class);
    }

    public function reports(): HasMany
    {
        return $this->hasMany(Report::class);
    }

    public function scopeLive($query)
    {
        return $query->where('status', self::STATUS_LIVE);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
