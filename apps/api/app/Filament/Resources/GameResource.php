<?php

namespace App\Filament\Resources;

use App\Models\Game;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

/**
 * Filament admin stub for Games. Requires filament/filament installed
 * and a panel registered (php artisan filament:install --panels).
 * QA workflow: draft -> qa (play preview) -> test -> live.
 */
class GameResource extends Resource
{
    protected static ?string $model = Game::class;

    protected static ?string $navigationIcon = 'heroicon-o-puzzle-piece';

    protected static ?string $navigationLabel = 'Games';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('title')->required()->maxLength(120),
            Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true),
            Forms\Components\Select::make('category_id')->relationship('category', 'name')->required(),
            Forms\Components\Select::make('status')
                ->options([
                    'draft' => 'Draft', 'qa' => 'In QA', 'test' => 'Test launch',
                    'live' => 'Live', 'rejected' => 'Rejected', 'disabled' => 'Disabled',
                ])
                ->required(),
            Forms\Components\Textarea::make('description')->required()->rows(4),
            Forms\Components\Textarea::make('instructions')->rows(3),
            Forms\Components\TextInput::make('build_path')->label('Build path / CDN URL'),
            Forms\Components\Toggle::make('featured'),
            Forms\Components\Toggle::make('supports_mobile')->default(true),
            Forms\Components\Toggle::make('supports_desktop')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
            Tables\Columns\TextColumn::make('title')->searchable()->sortable(),
            Tables\Columns\TextColumn::make('category.name')->label('Category'),
            Tables\Columns\TextColumn::make('status')->badge(),
            Tables\Columns\TextColumn::make('plays_count')->label('Plays')->sortable(),
            Tables\Columns\TextColumn::make('rating_avg')->label('Rating')->sortable(),
            Tables\Columns\IconColumn::make('featured')->boolean(),
            ])
            ->actions([Tables\Actions\EditAction::make()])
            ->bulkActions([Tables\Actions\DeleteBulkAction::make()]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListGames::route('/'),
            'create' => Pages\CreateGame::route('/create'),
            'edit' => Pages\EditGame::route('/{record}/edit'),
        ];
    }
}
