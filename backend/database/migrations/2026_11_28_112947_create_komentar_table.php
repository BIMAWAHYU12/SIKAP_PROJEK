<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('komentar', function (Blueprint $table) {
        $table->id();
        $table->foreignId('postingan_id')->constrained('postingan')->cascadeOnDelete();
        $table->foreignId('pengguna_id')->constrained('pengguna')->cascadeOnDelete();
        $table->foreignId('induk_id')->nullable()->constrained('komentar')->cascadeOnDelete();
        $table->text('isi');
        $table->timestamp('dibuat_pada')->useCurrent();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('komentar');
    }
};
