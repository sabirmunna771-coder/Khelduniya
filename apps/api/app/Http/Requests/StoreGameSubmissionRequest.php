<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreGameSubmissionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        $gameId = $this->route('game')?->id ?? $this->route('id');

        return [
            'title' => ['required', 'string', 'min:3', 'max:120'],
            'slug' => [
                'required', 'string', 'max:80',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('games', 'slug')->ignore($gameId),
            ],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'short_description' => ['nullable', 'string', 'max:240'],
            'description' => ['required', 'string', 'min:40', 'max:5000'],
            'instructions' => ['nullable', 'string', 'max:2000'],
            'orientation' => ['required', Rule::in(['portrait', 'landscape', 'both'])],
            'supports_mobile' => ['boolean'],
            'supports_desktop' => ['boolean'],
            'age_rating' => ['nullable', Rule::in(['PEGI 3', 'PEGI 7', 'PEGI 12'])],
            'version' => ['nullable', 'string', 'max:20'],
            'tags' => ['nullable', 'array', 'max:8'],
            'tags.*' => ['string', 'max:40'],
            'cover' => ['nullable', 'image', 'mimes:png,jpg,jpeg,webp', 'max:5120'],
            // Hover preview (ad) video: 5-20s gameplay clip, max 20 MB.
            'preview_video' => ['nullable', 'file', 'mimes:mp4,webm', 'max:20480'],
            'preview_video_duration_sec' => ['nullable', 'integer', 'min:5', 'max:20'],
        ];
    }

    public function messages(): array
    {
        return [
            'slug.regex' => 'Slug can only use lowercase letters, numbers and hyphens.',
            'age_rating.in' => 'KhelDuniya only accepts games rated PEGI 12 or below.',
        ];
    }
}
