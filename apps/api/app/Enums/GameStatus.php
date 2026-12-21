<?php

namespace App\Enums;

/**
 * Lifecycle of a game submission (Milestone 2).
 *
 * Happy path: Draft -> InQa -> TestLaunch -> Published.
 * InQa can bounce back to ChangesRequested (developer fixes and resubmits)
 * or end at Rejected. Disabled is an admin kill-switch for live games.
 *
 * Milestone 1 used qa/test/live; the Milestone 2 migration maps those
 * values to in_qa/test_launch/published.
 */
enum GameStatus: string
{
    case Draft = 'draft';
    case InQa = 'in_qa';
    case ChangesRequested = 'changes_requested';
    case TestLaunch = 'test_launch';
    case Published = 'published';
    case Rejected = 'rejected';
    case Disabled = 'disabled';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'Draft',
            self::InQa => 'In QA',
            self::ChangesRequested => 'Changes requested',
            self::TestLaunch => 'Test launch',
            self::Published => 'Published',
            self::Rejected => 'Rejected',
            self::Disabled => 'Disabled',
        };
    }

    /** @return array<string, string> value => label, for Filament selects. */
    public static function options(): array
    {
        $options = [];
        foreach (self::cases() as $case) {
            $options[$case->value] = $case->label();
        }

        return $options;
    }

    /** Statuses reachable from this one. @return list<GameStatus> */
    public function allowedTransitions(): array
    {
        return match ($this) {
            self::Draft => [self::InQa],
            self::InQa => [self::ChangesRequested, self::TestLaunch, self::Rejected],
            self::ChangesRequested => [self::InQa, self::Draft],
            self::TestLaunch => [self::Published, self::ChangesRequested, self::Disabled],
            self::Published => [self::Disabled, self::ChangesRequested],
            self::Rejected => [self::Draft],
            self::Disabled => [self::Published, self::TestLaunch],
        };
    }

    public function canTransitionTo(GameStatus $next): bool
    {
        return $this === $next || in_array($next, $this->allowedTransitions(), true);
    }

    /** Visible to every player in the public catalogue. */
    public function isPublic(): bool
    {
        return $this === self::Published;
    }

    /** Developer may still edit metadata / replace the build. */
    public function isEditableByDeveloper(): bool
    {
        return in_array($this, [self::Draft, self::ChangesRequested], true);
    }
}
