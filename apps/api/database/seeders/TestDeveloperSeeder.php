<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Developer;
use App\Models\Game;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Seeds three test developer accounts with two published games each, so the
 * developer portal, analytics and earnings screens have realistic data
 * before real developers sign up.
 *
 * Idempotent: users are keyed by email, developer profiles by user_id and
 * games by slug (all updateOrCreate), so re-running never duplicates rows.
 * Safe to run standalone too:
 *   php artisan db:seed --class=TestDeveloperSeeder
 *
 * Test logins (local/staging only - never seed these in production):
 *   ali@khelduniya.test / sara@khelduniya.test / hamza@khelduniya.test
 *   password: Test1234 (stored hashed via Hash::make)
 *
 * Note: neon-snake, memory-match, bubble-pop and reaction-tap copy mirrors
 * apps/web/src/lib/games.ts. brick-breaker and sky-hop are not in the web
 * catalogue yet and have no build under apps/web/public/games/, so their
 * build_path follows the same /games/<slug>/index.html convention but will
 * 404 on the web side until those builds/catalogue entries exist.
 */
class TestDeveloperSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            foreach ($this->developers() as $developerData) {
                $games = $developerData['games'];
                unset($developerData['games']);

                $user = User::updateOrCreate(
                    ['email' => $developerData['email']],
                    [
                        'name' => $developerData['name'],
                        'password' => Hash::make('Test1234'),
                        'role' => 'developer',
                    ]
                );

                // email_verified_at is not in User::$fillable, so set it
                // explicitly instead of relying on mass assignment.
                if ($user->email_verified_at === null) {
                    $user->forceFill(['email_verified_at' => now()])->save();
                }

                // games.developer_id references developers.id, not users.id,
                // so each test user also needs a developer profile.
                // status 'active' matches DeveloperController::storeProfile.
                $developer = Developer::updateOrCreate(
                    ['user_id' => $user->id],
                    [
                        'studio_name' => $developerData['studio_name'],
                        'bio' => $developerData['bio'],
                        'country' => 'PK',
                        'status' => 'active',
                    ]
                );

                foreach ($games as $gameData) {
                    $category = Category::firstOrCreate(
                        ['slug' => $gameData['category']],
                        [
                            'name' => $gameData['category_name'],
                            'sort_order' => $gameData['category_sort_order'],
                        ]
                    );

                    $game = Game::updateOrCreate(
                        ['slug' => $gameData['slug']],
                        [
                            'developer_id' => $developer->id,
                            'category_id' => $category->id,
                            'title' => $gameData['title'],
                            'short_description' => $gameData['short_description'],
                            'description' => $gameData['description'],
                            'instructions' => $gameData['instructions'],
                            'status' => Game::STATUS_LIVE, // 'published'
                            'orientation' => $gameData['orientation'],
                            'supports_mobile' => true,
                            'supports_desktop' => true,
                            'age_rating' => 'PEGI 3',
                            'version' => '1.0.0',
                            'build_path' => '/games/'.$gameData['slug'].'/index.html',
                            'rating_avg' => $gameData['rating_avg'],
                            'rating_count' => $gameData['rating_count'],
                            'plays_count' => $gameData['plays_count'],
                            'featured' => false,
                            'published_at' => '2026-12-21 00:00:00',
                        ]
                    );

                    $tagIds = collect($gameData['tags'])->map(function (string $slug) {
                        return Tag::updateOrCreate(
                            ['slug' => $slug],
                            ['name' => Str::title(str_replace('-', ' ', $slug))]
                        )->id;
                    });

                    $game->tags()->sync($tagIds);
                }
            }
        });
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function developers(): array
    {
        return [
            [
                'name' => 'Ali Raza',
                'email' => 'ali@khelduniya.test',
                'studio_name' => 'Ali Raza Games',
                'bio' => 'Indie developer building arcade and card games for KhelDuniya.',
                'games' => [
                    [
                        'title' => 'Neon Snake',
                        'slug' => 'neon-snake',
                        'category' => 'arcade',
                        'category_name' => 'Arcade',
                        'category_sort_order' => 1,
                        'short_description' => 'The classic snake game with a neon glow. Eat, grow, survive.',
                        'description' => 'Neon Snake brings the timeless arcade classic to your browser. Guide the glowing snake to the food, grow longer with every bite, and do not crash into the walls or your own tail. Playable right now on KhelDuniya, free on phone and desktop, no download.',
                        'instructions' => 'Use arrow keys or WASD on desktop, swipe or tap the on-screen pad on mobile. Eat the gold food to grow. Avoid walls and your own tail.',
                        'tags' => ['snake', 'classic', 'arcade', 'reflex'],
                        'orientation' => 'both',
                        'rating_avg' => 4.4,
                        'rating_count' => 430,
                        'plays_count' => 35600,
                    ],
                    [
                        'title' => 'Memory Match',
                        'slug' => 'memory-match',
                        'category' => 'board',
                        'category_name' => 'Board & Cards',
                        'category_sort_order' => 3,
                        'short_description' => 'Flip the cards and find every matching pair in the fewest moves.',
                        'description' => 'Memory Match is a clean, friendly card-matching game. Flip two cards at a time and remember where each symbol hides. Clear the board in as few moves as you can to earn three stars. Playable right now, free in your browser.',
                        'instructions' => 'Tap a card to flip it, then tap a second card. Matching pairs stay open. Clear all pairs to win; fewer moves means a better score.',
                        'tags' => ['memory', 'cards', 'brain', 'kids'],
                        'orientation' => 'both',
                        'rating_avg' => 4.5,
                        'rating_count' => 380,
                        'plays_count' => 28900,
                    ],
                ],
            ],
            [
                'name' => 'Sara Khan',
                'email' => 'sara@khelduniya.test',
                'studio_name' => 'Sara Khan Studio',
                'bio' => 'Casual game designer making quick reflex games for all ages.',
                'games' => [
                    [
                        'title' => 'Bubble Pop',
                        'slug' => 'bubble-pop',
                        'category' => 'casual',
                        'category_name' => 'Casual',
                        'category_sort_order' => 4,
                        'short_description' => 'Pop the rising bubbles before they float away. How many can you catch?',
                        'description' => 'Bubble Pop is a 60-second reflex game. Colourful bubbles float up the screen; tap them to pop for points, chain quick pops for combo bonuses, and do not let too many escape. Playable right now on KhelDuniya.',
                        'instructions' => 'Tap or click bubbles to pop them before they leave the top of the screen. Golden bubbles are worth bonus points. You have 60 seconds.',
                        'tags' => ['bubbles', 'reflex', 'tap', 'kids'],
                        'orientation' => 'both',
                        'rating_avg' => 4.3,
                        'rating_count' => 290,
                        'plays_count' => 21400,
                    ],
                    [
                        'title' => 'Reaction Tap',
                        'slug' => 'reaction-tap',
                        'category' => 'arcade',
                        'category_name' => 'Arcade',
                        'category_sort_order' => 1,
                        'short_description' => 'Wait for green, then tap as fast as you can. Beat your best time.',
                        'description' => 'Reaction Tap tests your reflexes. The screen turns red, then green at a random moment. Tap the instant it changes and see your reaction time in milliseconds. Too early and you must restart. Playable right now, free in your browser.',
                        'instructions' => 'Tap to start, wait for the screen to turn green, then tap as fast as possible. Your best time is saved on this device.',
                        'tags' => ['reaction', 'reflex', 'tap', 'speed'],
                        'orientation' => 'both',
                        'rating_avg' => 4.2,
                        'rating_count' => 210,
                        'plays_count' => 17800,
                    ],
                ],
            ],
            [
                'name' => 'Hamza Malik',
                'email' => 'hamza@khelduniya.test',
                'studio_name' => 'Hamza Malik Games',
                'bio' => 'Retro arcade fan rebuilding the classics for the browser.',
                'games' => [
                    [
                        'title' => 'Brick Breaker',
                        'slug' => 'brick-breaker',
                        'category' => 'arcade',
                        'category_name' => 'Arcade',
                        'category_sort_order' => 1,
                        'short_description' => 'Bounce the ball, smash every brick and do not drop it.',
                        'description' => 'Brick Breaker is the paddle-and-ball arcade classic. Keep the ball bouncing off your paddle, smash through every brick on the board, and catch falling power-ups to widen the paddle or split the ball. Clear all bricks to move to the next, faster level.',
                        'instructions' => 'Move the mouse or drag to slide the paddle. Tap or click to launch the ball. Break every brick to clear the level; do not let the ball fall past the paddle.',
                        'tags' => ['bricks', 'paddle', 'classic', 'reflex'],
                        'orientation' => 'both',
                        'rating_avg' => 4.4,
                        'rating_count' => 260,
                        'plays_count' => 19300,
                    ],
                    [
                        'title' => 'Sky Hop',
                        'slug' => 'sky-hop',
                        'category' => 'casual',
                        'category_name' => 'Casual',
                        'category_sort_order' => 4,
                        'short_description' => 'Hop from cloud to cloud and climb as high as you can.',
                        'description' => 'Sky Hop is an endless vertical hopper. Bounce from cloud to cloud, steer through the sky, grab stars for bonus points and see how high you can climb before you miss a landing. One more try is always tempting.',
                        'instructions' => 'Tap or press the arrow keys to steer left and right while you bounce. Land on clouds to keep climbing and collect stars. Miss a cloud and the run ends.',
                        'tags' => ['jumping', 'platform', 'reflex', 'casual'],
                        'orientation' => 'portrait',
                        'rating_avg' => 4.3,
                        'rating_count' => 175,
                        'plays_count' => 14200,
                    ],
                ],
            ],
        ];
    }
}
