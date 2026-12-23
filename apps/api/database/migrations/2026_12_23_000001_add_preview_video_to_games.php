<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Hover preview (ad) video: developer-uploaded 5-20s gameplay clip that
 * plays muted when a player hovers the game tile.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('games', function (Blueprint $table) {
            $table->string('preview_video_path')->nullable()->after('cover_path');
            $table->string('preview_video_portrait_path')->nullable()->after('preview_video_path');
            $table->unsignedSmallInteger('preview_video_duration_sec')->nullable()->after('preview_video_portrait_path');
        });
    }

    public function down(): void
    {
        Schema::table('games', function (Blueprint $table) {
            $table->dropColumn([
                'preview_video_path',
                'preview_video_portrait_path',
                'preview_video_duration_sec',
            ]);
        });
    }
};
