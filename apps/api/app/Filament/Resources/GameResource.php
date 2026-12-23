<?php

namespace App\Filament\Resources;

use App\Enums\GameStatus;
use App\Models\Game;
use App\Models\QaReview;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Infolists;
use Filament\Infolists\Infolist;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Facades\Auth;

/**
 * Filament admin for games + developer submissions (Milestone 2).
 * Requires filament/filament installed and a panel registered
 * (php artisan filament:install --panels).
 *
 * QA workflow: draft -> in_qa -> test_launch -> published, with
 * changes_requested / rejected branches. Every decision action records a
 * QaReview (checklist snapshot + note) and stamps reviewed_at/review_note.
 */
class GameResource extends Resource
{
    protected static ?string $model = Game::class;

    protected static ?string $navigationIcon = 'heroicon-o-puzzle-piece';

    protected static ?string $navigationLabel = 'Games & Submissions';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Game')->schema([
                Forms\Components\TextInput::make('title')->required()->maxLength(120),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true),
                Forms\Components\Select::make('category_id')->relationship('category', 'name')->required(),
                Forms\Components\Select::make('developer_id')
                    ->relationship('developer', 'studio_name')
                    ->label('Developer')
                    ->searchable(),
                Forms\Components\Select::make('status')
                    ->options(GameStatus::options())
                    ->required()
                    ->helperText('Prefer the QA decision actions in the table; they record a review.'),
                Forms\Components\Select::make('orientation')
                    ->options(['portrait' => 'Portrait', 'landscape' => 'Landscape', 'both' => 'Both'])
                    ->required(),
                Forms\Components\Textarea::make('short_description')->rows(2)->maxLength(240),
                Forms\Components\Textarea::make('description')->required()->rows(4),
                Forms\Components\Textarea::make('instructions')->label('How to play')->rows(3),
                Forms\Components\TextInput::make('build_path')->label('Build path / CDN URL'),
                Forms\Components\TextInput::make('cover_path')->label('Cover path'),
                Forms\Components\TextInput::make('preview_video_path')->label('Preview (ad) video path / CDN URL'),
                Forms\Components\TextInput::make('preview_video_portrait_path')->label('Preview video portrait path'),
                Forms\Components\TextInput::make('version')->maxLength(20),
                Forms\Components\Toggle::make('featured'),
                Forms\Components\Toggle::make('supports_mobile')->default(true),
                Forms\Components\Toggle::make('supports_desktop')->default(true),
            ])->columns(2),

            Forms\Components\Section::make('QA checklist')
                ->description('Set each item while play-testing the preview build. Saved onto the submission and snapshotted with every QA decision.')
                ->schema(self::qaChecklistFields())
                ->columns(2),

            Forms\Components\Section::make('Review')->schema([
                Forms\Components\Textarea::make('review_note')
                    ->label('Latest review note (shown to the developer)')
                    ->rows(3),
                Forms\Components\TextInput::make('revenue_share_percent')
                    ->label('Revenue share % (developer)')
                    ->numeric()
                    ->minValue(0)
                    ->maxValue(100)
                    ->helperText('Proposal is 70. Leave empty until terms are final.'),
            ]),
        ]);
    }

    /** One state select (+ hidden label/note) per checklist template item. */
    private static function qaChecklistFields(): array
    {
        $fields = [];
        foreach (Game::QA_CHECKLIST as $key => $label) {
            $fields[] = Forms\Components\Select::make("qa_checklist.{$key}.state")
                ->label($label)
                ->options([
                    'pending' => 'Pending',
                    'passed' => 'Passed',
                    'failed' => 'Failed',
                    'na' => 'N/A',
                ])
                ->default('pending')
                ->selectablePlaceholder(false);
            // Preserve label/note through the form round-trip.
            $fields[] = Forms\Components\Hidden::make("qa_checklist.{$key}.label")
                ->default($label);
            $fields[] = Forms\Components\Hidden::make("qa_checklist.{$key}.note");
        }

        return $fields;
    }

    public static function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            Infolists\Components\Section::make('Submission')->schema([
                Infolists\Components\TextEntry::make('title'),
                Infolists\Components\TextEntry::make('slug'),
                Infolists\Components\TextEntry::make('developer.studio_name')->label('Developer'),
                Infolists\Components\TextEntry::make('category.name')->label('Category'),
                Infolists\Components\TextEntry::make('status')
                    ->badge()
                    ->formatStateUsing(fn ($state) => $state instanceof GameStatus ? $state->label() : $state),
                Infolists\Components\TextEntry::make('version'),
                Infolists\Components\TextEntry::make('build_path')->label('Preview build'),
                Infolists\Components\TextEntry::make('index_path')->label('ZIP entry file'),
                Infolists\Components\TextEntry::make('file_count')->label('Files in ZIP'),
                Infolists\Components\TextEntry::make('size_mb')->label('Build size (MB)'),
                Infolists\Components\TextEntry::make('submitted_at')->dateTime(),
                Infolists\Components\TextEntry::make('reviewed_at')->dateTime(),
                Infolists\Components\TextEntry::make('review_note')
                    ->label('Latest review note')
                    ->columnSpanFull(),
            ])->columns(3),

            Infolists\Components\Section::make('QA checklist')
                ->schema(self::qaChecklistEntries())
                ->columns(2),
        ]);
    }

    private static function qaChecklistEntries(): array
    {
        $entries = [];
        foreach (Game::QA_CHECKLIST as $key => $label) {
            $entries[] = Infolists\Components\TextEntry::make("qa_checklist.{$key}.state")
                ->label($label)
                ->badge()
                ->color(fn (?string $state): string => match ($state) {
                    'passed' => 'success',
                    'failed' => 'danger',
                    'na' => 'gray',
                    default => 'warning',
                })
                ->formatStateUsing(fn (?string $state): string => ucfirst($state ?? 'pending'));
        }

        return $entries;
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('developer.studio_name')->label('Developer')->toggleable(),
                Tables\Columns\TextColumn::make('category.name')->label('Category'),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->formatStateUsing(fn ($state) => $state instanceof GameStatus ? $state->label() : $state)
                    ->color(fn ($state): string => match ($state) {
                        GameStatus::Published => 'success',
                        GameStatus::TestLaunch => 'info',
                        GameStatus::InQa => 'warning',
                        GameStatus::ChangesRequested => 'warning',
                        GameStatus::Rejected, GameStatus::Disabled => 'danger',
                        default => 'gray',
                    })
                    ->sortable(),
                Tables\Columns\TextColumn::make('plays_count')->label('Plays')->sortable(),
                Tables\Columns\TextColumn::make('rating_avg')->label('Rating')->sortable(),
                Tables\Columns\TextColumn::make('submitted_at')->label('Submitted')->dateTime()->sortable()->toggleable(),
                Tables\Columns\IconColumn::make('featured')->boolean(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')->options(GameStatus::options()),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),

                Tables\Actions\Action::make('approveTestLaunch')
                    ->label('Approve test launch')
                    ->icon('heroicon-o-rocket-launch')
                    ->color('info')
                    ->requiresConfirmation()
                    ->visible(fn (Game $record): bool => $record->status === GameStatus::InQa)
                    ->form([
                        Forms\Components\Textarea::make('note')->label('Note to developer (optional)')->rows(3),
                    ])
                    ->action(fn (Game $record, array $data) => self::applyDecision(
                        $record, 'approve_test_launch', GameStatus::TestLaunch, $data['note'] ?? null
                    )),

                Tables\Actions\Action::make('requestChanges')
                    ->label('Request changes')
                    ->icon('heroicon-o-pencil-square')
                    ->color('warning')
                    ->visible(fn (Game $record): bool => in_array($record->status, [
                        GameStatus::InQa, GameStatus::TestLaunch,
                    ], true))
                    ->form([
                        Forms\Components\Textarea::make('note')
                            ->label('What must the developer fix?')
                            ->required()
                            ->rows(4),
                    ])
                    ->action(fn (Game $record, array $data) => self::applyDecision(
                        $record, 'request_changes', GameStatus::ChangesRequested, $data['note']
                    )),

                Tables\Actions\Action::make('publish')
                    ->label('Publish')
                    ->icon('heroicon-o-globe-alt')
                    ->color('success')
                    ->requiresConfirmation()
                    ->visible(fn (Game $record): bool => $record->status === GameStatus::TestLaunch)
                    ->form([
                        Forms\Components\Textarea::make('note')->label('Note to developer (optional)')->rows(3),
                    ])
                    ->action(fn (Game $record, array $data) => self::applyDecision(
                        $record, 'publish', GameStatus::Published, $data['note'] ?? null
                    )),

                Tables\Actions\Action::make('reject')
                    ->label('Reject')
                    ->icon('heroicon-o-x-circle')
                    ->color('danger')
                    ->requiresConfirmation()
                    ->visible(fn (Game $record): bool => $record->status === GameStatus::InQa)
                    ->form([
                        Forms\Components\Textarea::make('note')
                            ->label('Reason (shown to the developer)')
                            ->required()
                            ->rows(4),
                    ])
                    ->action(fn (Game $record, array $data) => self::applyDecision(
                        $record, 'reject', GameStatus::Rejected, $data['note']
                    )),
            ])
            ->bulkActions([Tables\Actions\DeleteBulkAction::make()]);
    }

    /** Apply a QA decision: status transition + QaReview audit row. */
    public static function applyDecision(Game $record, string $decision, GameStatus $to, ?string $note): void
    {
        $from = $record->status instanceof GameStatus
            ? $record->status
            : GameStatus::tryFrom((string) $record->status);

        if ($from === null || ! $from->canTransitionTo($to)) {
            Notification::make()
                ->title('Invalid transition')
                ->body("A {$from?->label()} game cannot move to {$to->label()}.")
                ->danger()
                ->send();

            return;
        }

        $record->forceFill([
            'status' => $to,
            'reviewed_at' => now(),
            'review_note' => $note,
            'published_at' => $to === GameStatus::Published
                ? ($record->published_at ?? now())
                : $record->published_at,
        ])->save();

        QaReview::create([
            'game_id' => $record->id,
            'reviewer_id' => Auth::id(),
            'decision' => $decision,
            'from_status' => $from,
            'to_status' => $to,
            'checklist' => $record->qa_checklist,
            'note' => $note,
        ]);

        Notification::make()
            ->title("{$record->title}: {$to->label()}")
            ->success()
            ->send();
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListGames::route('/'),
            'create' => Pages\CreateGame::route('/create'),
            'view' => Pages\ViewGame::route('/{record}'),
            'edit' => Pages\EditGame::route('/{record}/edit'),
        ];
    }
}
