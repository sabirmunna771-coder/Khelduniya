<?php

namespace App\Models;

use App\Enums\GameStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Game extends Model
{
    // Milestone 2 status values (see App\Enums\GameStatus). Constant names
    // are kept from Milestone 1 so existing callers (seeder, controllers)
    // keep working; STATUS_LIVE now means "published".
    public const STATUS_DRAFT = 'draft';
    public const STATUS_QA = 'in_qa';
    public const STATUS_CHANGES_REQUESTED = 'changes_requested';
    public const STATUS_TEST = 'test_launch';
    public const STATUS_LIVE = 'published';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_DISABLED = 'disabled';

    /** QA checklist template: key => label. Mirrors the web developer portal. */
    public const QA_CHECKLIST = [
        'loads' => 'Build loads from index.html with no console errors',
        'mobile' => 'Plays well on mobile (touch controls, fits screen)',
        'desktop' => 'Plays well on desktop (mouse / keyboard)',
        'size' => 'Size within limits (50 MB max, 20 MB mobile target)',
        'covers' => 'Cover art provided and readable at small size',
        'preview-video' => 'Preview (ad) video 5-20s, landscape, shows real gameplay',
        'no-external' => 'No external ads, links or trackers inside the game',
        'age' => 'Content fits PEGI 12 or below',
        'controls' => 'How-to-play instructions match the actual controls',
        'audio' => 'Audio starts after first tap and can be muted',
        'sdk' => 'KhelDuniya SDK hooks present (ready when ads launch)',
    ];

    protected $fillable = [
        'developer_id', 'category_id', 'title', 'slug', 'short_description',
        'description', 'instructions', 'status', 'orientation', 'supports_mobile',
        'supports_desktop', 'age_rating', 'version', 'build_path', 'cover_path',
        'preview_video_path', 'preview_video_portrait_path', 'preview_video_duration_sec',
        'zip_path', 'zip_size_bytes', 'file_count', 'index_path', 'manifest',
        'qa_checklist', 'size_mb', 'rating_avg', 'rating_count', 'plays_count',
        'featured', 'submitted_at', 'reviewed_at', 'review_note',
        'revenue_share_percent', 'published_at',
    ];

    protected function casts(): array
    {
        return [
            'supports_mobile' => 'boolean',
            'supports_desktop' => 'boolean',
            'featured' => 'boolean',
            'status' => GameStatus::class,
            'manifest' => 'array',
            'qa_checklist' => 'array',
            'rating_avg' => 'float',
            'size_mb' => 'float',
            'submitted_at' => 'datetime',
            'reviewed_at' => 'datetime',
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

    public function qaReviews(): HasMany
    {
        return $this->hasMany(QaReview::class)->latest();
    }

    /** Fresh checklist with every item pending, in template order. */
    public static function freshQaChecklist(): array
    {
        $checklist = [];
        foreach (self::QA_CHECKLIST as $key => $label) {
            $checklist[$key] = ['label' => $label, 'state' => 'pending', 'note' => null];
        }

        return $checklist;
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
