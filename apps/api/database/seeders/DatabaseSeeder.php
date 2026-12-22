<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Game;
use App\Models\Tag;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Seeds the launch catalogue so the API and the Next.js seed data agree.
 * Keep in sync with apps/web/src/lib/games.ts until the API is the source.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = collect([
            ['Puzzle', 'puzzle'], ['Arcade', 'arcade'], ['Racing', 'racing'],
            ['Board & Cards', 'board'], ['Casual', 'casual'],
        ])->mapWithKeys(function ($pair, $i) {
            $category = Category::updateOrCreate(
                ['slug' => $pair[1]],
                ['name' => $pair[0], 'sort_order' => $i]
            );
            return [$pair[1] => $category];
        });

        $catalogue = [
            ['Triple Tile', 'triple-tile', 'puzzle', null, true],
            ['Parking Jam', 'parking-jam', 'racing', null, false],
            ['Wool Connect', 'wool-connect', 'puzzle', null, false],
            ['Sweet Pop', 'sweet-pop', 'puzzle', null, false],
            ['Bubble Shooter', 'bubble-shooter', 'arcade', null, false],
            ['Water Color Sort', 'water-color-sort', 'puzzle', null, false],
            ['Neon Snake', 'neon-snake', 'arcade', '/games/neon-snake/index.html', false],
            ['Memory Match', 'memory-match', 'board', '/games/memory-match/index.html', false],
            ['Bubble Pop', 'bubble-pop', 'casual', '/games/bubble-pop/index.html', false],
            ['Reaction Tap', 'reaction-tap', 'arcade', '/games/reaction-tap/index.html', false],
            ['Block Blast', 'block-blast', 'puzzle', null, false],
            ['Fruit Merge', 'fruit-merge', 'casual', null, false],
            ['Sudoku Daily', 'sudoku-daily', 'board', null, false],
            ['Chess Master', 'chess-master', 'board', null, false],
            ['Ludo Kingdom', 'ludo-kingdom', 'board', null, false],
            ['City Parking 3D', 'city-parking-3d', 'racing', null, false],
        ];

        foreach ($catalogue as [$title, $slug, $categorySlug, $buildPath, $featured]) {
            Game::updateOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categories[$categorySlug]->id,
                    'title' => $title,
                    'description' => $title.' on KhelDuniya. Full description lives in the web catalogue until the API becomes the source of truth.',
                    'status' => Game::STATUS_LIVE,
                    'build_path' => $buildPath,
                    'featured' => $featured,
                    'published_at' => now(),
                ]
            );
        }

        foreach (['match-3', 'relaxing', 'classic', 'reflex', 'brain', 'family'] as $tag) {
            Tag::updateOrCreate(['slug' => $tag], ['name' => Str::title(str_replace('-', ' ', $tag))]);
        }

        // Test developer accounts + their published games. Runs last so it
        // can attach developer_id and full copy to catalogue rows above.
        $this->call(TestDeveloperSeeder::class);
    }
}
