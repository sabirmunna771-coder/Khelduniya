<?php

namespace App\Http\Requests;

use App\Services\ZipUploadService;
use Illuminate\Foundation\Http\FormRequest;

class UploadGameBuildRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            // Size in KB: 50 MB hard limit, enforced again in ZipUploadService.
            'build' => [
                'required', 'file', 'mimes:zip',
                'max:'.(int) (ZipUploadService::MAX_BYTES / 1024),
            ],
            'version' => ['nullable', 'string', 'max:20'],
        ];
    }

    public function messages(): array
    {
        return [
            'build.mimes' => 'Only .zip files are accepted. Export your HTML5 build as a ZIP archive.',
            'build.max' => 'The maximum upload size is 50 MB.',
        ];
    }
}
