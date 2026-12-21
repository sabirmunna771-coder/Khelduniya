<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use ZipArchive;

/**
 * Validates and extracts a developer's HTML5 game ZIP.
 *
 * Rules (mirrored by the web portal's client-side inspector in
 * apps/web/src/lib/zip.ts, re-enforced here because the client is never
 * trusted):
 *  - .zip only, 50 MB maximum (20 MB is the mobile target, warning only)
 *  - at most 1500 files
 *  - index.html at the ZIP root, or inside a single top-level folder
 *  - no path traversal / absolute paths (zip-slip), no symlinks
 *  - no executable or server-side files (php, exe, sh, ...)
 *
 * Extracts to storage/app/public/games/{slug}/{version}/ and returns a
 * manifest that is stored on the game row.
 */
class ZipUploadService
{
    public const MAX_BYTES = 50 * 1024 * 1024;

    public const MOBILE_TARGET_BYTES = 20 * 1024 * 1024;

    public const MAX_FILES = 1500;

    private const BLOCKED_EXTENSIONS = [
        'php', 'phtml', 'phar', 'exe', 'sh', 'bash', 'bat', 'cmd', 'com',
        'dll', 'so', 'msi', 'jar', 'cgi', 'pl', 'py', 'rb', 'asp', 'aspx', 'jsp',
    ];

    /**
     * @return array{build_path: string, zip_path: string, zip_size_bytes: int,
     *               file_count: int, index_path: string, size_mb: float,
     *               manifest: array<string, mixed>}
     *
     * @throws ValidationException with a developer-friendly message
     */
    public function process(UploadedFile $file, string $slug, string $version): array
    {
        if (strtolower($file->getClientOriginalExtension()) !== 'zip') {
            throw ValidationException::withMessages([
                'build' => 'Only .zip files are accepted. Export your HTML5 build as a ZIP archive.',
            ]);
        }
        if ($file->getSize() > self::MAX_BYTES) {
            throw ValidationException::withMessages([
                'build' => 'This ZIP is larger than 50 MB, the maximum upload size.',
            ]);
        }

        $zip = new ZipArchive;
        if ($zip->open($file->getRealPath()) !== true) {
            throw ValidationException::withMessages([
                'build' => 'This file is not a valid ZIP archive.',
            ]);
        }

        try {
            $entries = $this->inspect($zip);
        } catch (ValidationException $e) {
            $zip->close();
            throw $e;
        }

        $indexPath = $this->findIndexPath($entries);
        if ($indexPath === null) {
            $zip->close();
            throw ValidationException::withMessages([
                'build' => 'No index.html found at the ZIP root (or inside a single top folder). Your game entry file must be named index.html.',
            ]);
        }

        // Single top folder prefix to strip during extraction, if any.
        $prefix = str_contains($indexPath, '/')
            ? substr($indexPath, 0, strpos($indexPath, '/') + 1)
            : '';

        $targetDir = "games/{$slug}/{$version}";
        $disk = Storage::disk('public');
        $disk->deleteDirectory($targetDir);
        $disk->makeDirectory($targetDir);
        $absoluteTarget = $disk->path($targetDir);

        $extracted = [];
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $name = str_replace('\\', '/', (string) $zip->getNameIndex($i));
            if (str_ends_with($name, '/')) {
                continue; // directory entry
            }
            $relative = $prefix !== '' && str_starts_with($name, $prefix)
                ? substr($name, strlen($prefix))
                : $name;
            if ($relative === '' || $relative === false) {
                continue;
            }

            // Zip-slip guard: the resolved destination must stay inside the
            // target directory. inspect() already rejects ../ and absolute
            // paths; this is defence in depth at write time.
            $destination = $absoluteTarget.DIRECTORY_SEPARATOR.str_replace('/', DIRECTORY_SEPARATOR, $relative);
            $normalized = $this->normalizePath($destination);
            if (! str_starts_with($normalized, $this->normalizePath($absoluteTarget).DIRECTORY_SEPARATOR)) {
                $zip->close();
                $disk->deleteDirectory($targetDir);
                throw ValidationException::withMessages([
                    'build' => 'The ZIP contains unsafe paths. Re-export the build folder cleanly.',
                ]);
            }

            $contents = $zip->getFromIndex($i);
            if ($contents === false) {
                continue;
            }
            $disk->put($targetDir.'/'.$relative, $contents);
            $extracted[] = $relative;
        }
        $zip->close();

        // Keep the original archive for re-processing / audit.
        $zipPath = $file->storeAs("game-builds/{$slug}", "{$version}.zip", 'local');

        $warnings = [];
        if ($file->getSize() > self::MOBILE_TARGET_BYTES) {
            $warnings[] = 'Over the 20 MB mobile target; smaller builds load faster and pass QA more easily.';
        }

        return [
            'build_path' => "/storage/{$targetDir}/index.html",
            'zip_path' => $zipPath,
            'zip_size_bytes' => (int) $file->getSize(),
            'file_count' => count($extracted),
            'index_path' => $indexPath,
            'size_mb' => round($file->getSize() / (1024 * 1024), 2),
            'manifest' => [
                'version' => $version,
                'index_path' => $indexPath,
                'file_count' => count($extracted),
                'files' => array_slice($extracted, 0, 200),
                'warnings' => $warnings,
                'processed_at' => now()->toIso8601String(),
            ],
        ];
    }

    /**
     * Read central-directory metadata and enforce content rules.
     *
     * @return list<string> file entry names (directories excluded)
     */
    private function inspect(ZipArchive $zip): array
    {
        if ($zip->numFiles > self::MAX_FILES) {
            throw ValidationException::withMessages([
                'build' => "This ZIP contains {$zip->numFiles} files. The limit is ".self::MAX_FILES.' files.',
            ]);
        }

        $files = [];
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $stat = $zip->statIndex($i);
            $name = str_replace('\\', '/', (string) ($stat['name'] ?? ''));
            if ($name === '' || str_ends_with($name, '/')) {
                continue;
            }

            if (str_starts_with($name, '/') || in_array('..', explode('/', $name), true)) {
                throw ValidationException::withMessages([
                    'build' => 'The ZIP contains unsafe paths (absolute or ../). Re-export the build folder cleanly.',
                ]);
            }

            // Reject symlinks: unix file type 0o120000 in external attributes.
            $opsys = 0;
            $attributes = 0;
            if ($zip->getExternalAttributesIndex($i, $opsys, $attributes)
                && $opsys === ZipArchive::OPSYS_UNIX
                && (($attributes >> 16) & 0o170000) === 0o120000) {
                throw ValidationException::withMessages([
                    'build' => 'The ZIP contains symbolic links, which are not allowed in game builds.',
                ]);
            }

            $extension = strtolower(pathinfo($name, PATHINFO_EXTENSION));
            if (in_array($extension, self::BLOCKED_EXTENSIONS, true)) {
                throw ValidationException::withMessages([
                    'build' => "Executable/server files are not allowed in game builds: {$name}",
                ]);
            }

            $files[] = $name;
        }

        if ($files === []) {
            throw ValidationException::withMessages([
                'build' => 'This ZIP archive is empty.',
            ]);
        }

        return $files;
    }

    /** index.html at root, or inside a single top-level folder. */
    private function findIndexPath(array $files): ?string
    {
        if (in_array('index.html', $files, true)) {
            return 'index.html';
        }

        $topFolders = [];
        foreach ($files as $file) {
            $topFolders[str_contains($file, '/') ? explode('/', $file)[0] : ''] = true;
        }
        if (count($topFolders) === 1) {
            $folder = array_key_first($topFolders);
            if ($folder !== '' && in_array("{$folder}/index.html", $files, true)) {
                return "{$folder}/index.html";
            }
        }

        return null;
    }

    /** Resolve . and .. segments without requiring the path to exist. */
    private function normalizePath(string $path): string
    {
        $parts = [];
        foreach (explode(DIRECTORY_SEPARATOR, $path) as $part) {
            if ($part === '' || $part === '.') {
                if ($parts === []) {
                    $parts[] = ''; // keep leading slash for absolute paths
                }
                continue;
            }
            if ($part === '..') {
                array_pop($parts);
                continue;
            }
            $parts[] = $part;
        }

        return implode(DIRECTORY_SEPARATOR, $parts);
    }
}
