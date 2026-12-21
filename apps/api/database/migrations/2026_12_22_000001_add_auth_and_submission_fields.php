<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Milestone 2: accounts + developer submissions.
 *
 * Submissions extend the existing `games` table (a submission IS a game in
 * draft/qa/test state) instead of a parallel game_submissions table, so the
 * catalogue, QA and publishing all share one row and one status enum.
 * QA decisions get their own qa_reviews table for an audit trail.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->timestamp('last_login_at')->nullable();
        });

        Schema::table('developers', function (Blueprint $table) {
            $table->string('website')->nullable();
            $table->text('bio')->nullable();
            $table->string('country', 2)->nullable();
            $table->unique('user_id');
        });

        Schema::table('games', function (Blueprint $table) {
            $table->string('short_description')->nullable();
            $table->string('cover_path')->nullable();
            // Uploaded build bookkeeping (see ZipUploadService).
            $table->string('zip_path')->nullable();
            $table->unsignedBigInteger('zip_size_bytes')->nullable();
            $table->unsignedInteger('file_count')->nullable();
            $table->string('index_path')->nullable();
            $table->json('manifest')->nullable();
            // Latest QA checklist state: {key: {state, note}}.
            $table->json('qa_checklist')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('review_note')->nullable();
            // Proposed 70/30 split; null until terms are finalised.
            $table->unsignedTinyInteger('revenue_share_percent')->nullable();
        });

        // Milestone 1 status values -> Milestone 2 GameStatus values.
        DB::table('games')->where('status', 'qa')->update(['status' => 'in_qa']);
        DB::table('games')->where('status', 'test')->update(['status' => 'test_launch']);
        DB::table('games')->where('status', 'live')->update(['status' => 'published']);

        Schema::create('qa_reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('game_id')->constrained()->cascadeOnDelete();
            $table->foreignId('reviewer_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('decision'); // approve_test_launch|request_changes|publish|reject
            $table->string('from_status');
            $table->string('to_status');
            $table->json('checklist')->nullable();
            $table->text('note')->nullable();
            $table->timestamps();
        });

        // Sanctum personal access tokens (if the skeleton is copied into a
        // fresh Laravel app, `php artisan vendor:publish` may create this
        // table instead; the guard keeps both paths working).
        if (! Schema::hasTable('personal_access_tokens')) {
            Schema::create('personal_access_tokens', function (Blueprint $table) {
                $table->id();
                $table->morphs('tokenable');
                $table->string('name');
                $table->string('token', 64)->unique();
                $table->text('abilities')->nullable();
                $table->timestamp('last_used_at')->nullable();
                $table->timestamp('expires_at')->nullable();
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('password_reset_tokens')) {
            Schema::create('password_reset_tokens', function (Blueprint $table) {
                $table->string('email')->primary();
                $table->string('token');
                $table->timestamp('created_at')->nullable();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('qa_reviews');

        DB::table('games')->where('status', 'in_qa')->update(['status' => 'qa']);
        DB::table('games')->where('status', 'test_launch')->update(['status' => 'test']);
        DB::table('games')->where('status', 'published')->update(['status' => 'live']);

        Schema::table('games', function (Blueprint $table) {
            $table->dropColumn([
                'short_description', 'cover_path', 'zip_path', 'zip_size_bytes',
                'file_count', 'index_path', 'manifest', 'qa_checklist',
                'submitted_at', 'reviewed_at', 'review_note', 'revenue_share_percent',
            ]);
        });

        Schema::table('developers', function (Blueprint $table) {
            $table->dropUnique(['user_id']);
            $table->dropColumn(['website', 'bio', 'country']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('last_login_at');
        });
    }
};
