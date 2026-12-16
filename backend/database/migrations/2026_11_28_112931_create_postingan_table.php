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
    Schema::create('postingan', function (Blueprint $table) {
        $table->id();
        $table->foreignId('pengguna_id')->constrained('pengguna')->cascadeOnDelete();
        $table->enum('jenis', ['aspirasi', 'live_update'])->default('aspirasi');
        $table->foreignId('aksi_id')->nullable()->constrained('aksi')->cascadeOnDelete();
        $table->text('isi');
        $table->string('foto', 255)->nullable();
        $table->string('lokasi', 150)->nullable();
        $table->boolean('anonim')->default(false);
        $table->timestamp('dibuat_pada')->useCurrent();

        $table->index(['aksi_id', 'dibuat_pada']);
        $table->index(['jenis', 'dibuat_pada']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('postingan');
    }
};
