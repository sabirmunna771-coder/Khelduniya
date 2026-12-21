<?php

namespace App\Policies;

use App\Enums\GameStatus;
use App\Models\Game;
use App\Models\User;

/**
 * Submission ownership + admin override.
 *
 * Auto-discovered by Laravel (App\Policies\GamePolicy for App\Models\Game).
 * Admins (role = admin) can do everything, including QA decisions in
 * Filament; developers can only touch their own submissions, and only
 * edit/replace builds while draft or changes-requested.
 */
class GamePolicy
{
    public function before(User $user, string $ability): ?bool
    {
        return $user->isAdmin() ? true : null;
    }

    public function viewAny(User $user): bool
    {
        return $user->developer !== null;
    }

    public function view(User $user, Game $game): bool
    {
        return $this->owns($user, $game)
            || $game->status === GameStatus::Published;
    }

    public function create(User $user): bool
    {
        return $user->developer !== null;
    }

    public function update(User $user, Game $game): bool
    {
        return $this->owns($user, $game)
            && $game->status instanceof GameStatus
            && $game->status->isEditableByDeveloper();
    }

    /** Replace the ZIP build: same window as editing metadata. */
    public function upload(User $user, Game $game): bool
    {
        return $this->update($user, $game);
    }

    public function submit(User $user, Game $game): bool
    {
        return $this->owns($user, $game)
            && in_array($game->status, [GameStatus::Draft, GameStatus::ChangesRequested], true);
    }

    public function delete(User $user, Game $game): bool
    {
        return $this->owns($user, $game)
            && $game->status !== GameStatus::Published;
    }

    /** QA decisions are admin-only (before() grants admins everything). */
    public function review(User $user, Game $game): bool
    {
        return false;
    }

    private function owns(User $user, Game $game): bool
    {
        return $user->developer !== null
            && $game->developer_id === $user->developer->id;
    }
}
