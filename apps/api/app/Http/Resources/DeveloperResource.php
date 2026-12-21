<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DeveloperResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'studioName' => $this->studio_name,
            'website' => $this->website,
            'bio' => $this->bio,
            'country' => $this->country,
            'status' => $this->status,
            'gamesCount' => $this->whenCounted('games'),
            'createdAt' => $this->created_at?->toIso8601String(),
        ];
    }
}
