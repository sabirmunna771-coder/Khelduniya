<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Category extends Model
{
    protected $fillable = ['name', 'slug', 'icon', 'sort_order', 'seo_title', 'seo_description'];

    public function games(): HasMany
    {
        return $this->hasMany(Game::class);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
