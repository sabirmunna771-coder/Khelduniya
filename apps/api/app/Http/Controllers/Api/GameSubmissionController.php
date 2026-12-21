<?php

namespace App\Http\Controllers\Api;

use App\Enums\GameStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreGameSubmissionRequest;
use App\Http\Requests\UpdateGameSubmissionRequest;
use App\Http\Requests\UploadGameBuildRequest;
use App\Http\Resources\GameSubmissionResource;
use App\Models\Game;
use App\Models\Tag;
use App\Services\ZipUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Developer game submissions (Milestone 2).
 *
 * A submission is a Game row moving through GameStatus:
 * draft -> in_qa -> test_launch -> published (QA decisions happen in
 * Filament and are recorded as QaReview rows).
 */
class GameSubmissionController extends Controller
{
    /** GET /api/v1/developer/games */
    public function index(Request $request): JsonResponse
    {
        Gate::authorize('viewAny', Game::class);
        $developer = $request->user()->developer;

        $games = $developer->games()
            ->with(['category', 'tags'])
            ->when($request->query('status'), fn ($q, $status) => $q->where('status', $status))
            ->latest('updated_at')
            ->paginate((int) $request->query('per_page', 24));

        return response()->json([
            'data' => GameSubmissionResource::collection($games->items()),
            'meta' => [
                'currentPage' => $games->currentPage(),
                'lastPage' => $games->lastPage(),
                'total' => $games->total(),
            ],
        ]);
    }

    /** POST /api/v1/developer/games - create a draft submission. */
    public function store(StoreGameSubmissionRequest $request): JsonResponse
    {
        Gate::authorize('create', Game::class);
        $developer = $request->user()->developer;

        $game = new Game($this->submissionAttributes($request));
        $game->developer_id = $developer->id;
        $game->status = GameStatus::Draft;
        $game->qa_checklist = Game::freshQaChecklist();
        $game->save();

        $this->syncTags($game, $request->input('tags', []));
        $this->storeCover($request, $game);

        return response()->json([
            'data' => new GameSubmissionResource($game->load(['category', 'tags'])),
        ], 201);
    }

    /** GET /api/v1/developer/games/{game} */
    public function show(Game $game): JsonResponse
    {
        Gate::authorize('view', $game);

        return response()->json([
            'data' => new GameSubmissionResource($game->load(['category', 'tags'])),
        ]);
    }

    /** PUT/PATCH /api/v1/developer/games/{game} - draft / changes-requested only. */
    public function update(UpdateGameSubmissionRequest $request, Game $game): JsonResponse
    {
        Gate::authorize('update', $game);

        $game->fill($this->submissionAttributes($request))->save();
        $this->syncTags($game, $request->input('tags', []));
        $this->storeCover($request, $game);

        return response()->json([
            'data' => new GameSubmissionResource($game->fresh()->load(['category', 'tags'])),
        ]);
    }

    /**
     * POST /api/v1/developer/games/{game}/upload
     * Multipart field "build": the HTML5 ZIP. Validated + extracted by
     * ZipUploadService; the manifest lands on the game row.
     */
    public function upload(UploadGameBuildRequest $request, Game $game, ZipUploadService $zips): JsonResponse
    {
        Gate::authorize('upload', $game);

        $version = $request->input('version') ?: $game->version ?: '1.0.0';
        $result = $zips->process($request->file('build'), $game->slug, $version);

        $game->fill([
            'version' => $version,
            'build_path' => $result['build_path'],
            'zip_path' => $result['zip_path'],
            'zip_size_bytes' => $result['zip_size_bytes'],
            'file_count' => $result['file_count'],
            'index_path' => $result['index_path'],
            'size_mb' => $result['size_mb'],
            'manifest' => $result['manifest'],
        ])->save();

        return response()->json([
            'data' => new GameSubmissionResource($game->fresh()->load(['category', 'tags'])),
            'warnings' => $result['manifest']['warnings'] ?? [],
        ]);
    }

    /** POST /api/v1/developer/games/{game}/submit - draft -> in_qa. */
    public function submit(Game $game): JsonResponse
    {
        Gate::authorize('submit', $game);

        if (! $game->build_path) {
            throw ValidationException::withMessages([
                'build' => 'Upload your game ZIP before submitting for QA.',
            ]);
        }
        if (! $game->status->canTransitionTo(GameStatus::InQa)) {
            throw ValidationException::withMessages([
                'status' => "A {$game->status->label()} game cannot be submitted for QA.",
            ]);
        }

        $game->forceFill([
            'status' => GameStatus::InQa,
            'submitted_at' => now(),
            'qa_checklist' => Game::freshQaChecklist(),
            'review_note' => null,
        ])->save();

        return response()->json([
            'data' => new GameSubmissionResource($game->fresh()->load(['category', 'tags'])),
            'message' => 'Submitted for QA. Track the checklist from My Games.',
        ]);
    }

    /** DELETE /api/v1/developer/games/{game} - withdraw (not when published). */
    public function destroy(Game $game): JsonResponse
    {
        Gate::authorize('delete', $game);
        $game->delete();

        return response()->json(['ok' => true, 'message' => 'Submission withdrawn.']);
    }

    private function submissionAttributes(StoreGameSubmissionRequest $request): array
    {
        return [
            'title' => $request->string('title'),
            'slug' => $request->string('slug'),
            'category_id' => $request->integer('category_id'),
            'short_description' => $request->input('short_description'),
            'description' => $request->string('description'),
            'instructions' => $request->input('instructions'),
            'orientation' => $request->string('orientation'),
            'supports_mobile' => $request->boolean('supports_mobile', true),
            'supports_desktop' => $request->boolean('supports_desktop', true),
            'age_rating' => $request->input('age_rating', 'PEGI 3'),
            'version' => $request->input('version', '1.0.0'),
        ];
    }

    private function syncTags(Game $game, array $tags): void
    {
        $ids = collect($tags)
            ->map(fn ($tag) => Str::slug((string) $tag))
            ->filter()
            ->unique()
            ->take(8)
            ->map(fn ($slug) => Tag::firstOrCreate(
                ['slug' => $slug],
                ['name' => Str::title(str_replace('-', ' ', $slug))]
            )->id)
            ->all();

        $game->tags()->sync($ids);
    }

    private function storeCover(StoreGameSubmissionRequest $request, Game $game): void
    {
        if ($request->hasFile('cover')) {
            $path = $request->file('cover')->store("covers/{$game->slug}", 'public');
            $game->forceFill(['cover_path' => "/storage/{$path}"])->save();
        }
    }
}
