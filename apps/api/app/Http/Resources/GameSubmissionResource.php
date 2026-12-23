<?php

namespace App\Http\Resources;

use App\Enums\GameStatus;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Developer-facing view of a submission. Field names mirror the web
 * portal's GameSubmission type (apps/web/src/lib/developer.ts).
 */
class GameSubmissionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $status = $this->status instanceof GameStatus
            ? $this->status
            : GameStatus::tryFrom((string) $this->status);

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'category' => $this->whenLoaded('category', fn () => $this->category?->slug),
            'categoryId' => $this->category_id,
            'tags' => $this->whenLoaded('tags', fn () => $this->tags->pluck('slug')->all()),
            'shortDescription' => $this->short_description,
            'description' => $this->description,
            'howToPlay' => $this->instructions,
            'orientation' => $this->orientation,
            'supportsMobile' => (bool) $this->supports_mobile,
            'supportsDesktop' => (bool) $this->supports_desktop,
            'ageRating' => $this->age_rating,
            'version' => $this->version,
            'status' => $status?->value,
            'statusLabel' => $status?->label(),
            'coverPath' => $this->cover_path,
            'previewVideoUrl' => $this->preview_video_path,
            'previewVideoPortraitUrl' => $this->preview_video_portrait_path,
            'previewVideoDurationSec' => $this->preview_video_duration_sec,
            'buildPath' => $this->build_path,
            'zipName' => $this->zip_path ? basename($this->zip_path) : null,
            'zipSizeBytes' => $this->zip_size_bytes,
            'zipFileCount' => $this->file_count,
            'zipIndexPath' => $this->index_path,
            'qaChecklist' => $this->qa_checklist,
            'reviewNote' => $this->review_note,
            'stats' => [
                'plays' => (int) $this->plays_count,
                'ratingAvg' => (float) $this->rating_avg,
                'ratingCount' => (int) $this->rating_count,
            ],
            'submittedAt' => $this->submitted_at?->toIso8601String(),
            'reviewedAt' => $this->reviewed_at?->toIso8601String(),
            'publishedAt' => $this->published_at?->toIso8601String(),
            'createdAt' => $this->created_at?->toIso8601String(),
            'updatedAt' => $this->updated_at?->toIso8601String(),
        ];
    }
}
