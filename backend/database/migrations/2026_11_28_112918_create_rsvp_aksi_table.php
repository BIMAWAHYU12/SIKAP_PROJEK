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
    Schema::create('rsvp_aksi', function (Blueprint $table) {
        $table->id();
        $table->foreignId('aksi_id')->constrained('aksi')->cascadeOnDelete();
        $table->foreignId('pengguna_id')->constrained('pengguna')->cascadeOnDelete();
        $table->timestamp('dibuat_pada')->useCurrent();

        $table->unique(['aksi_id', 'pengguna_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rsvp_aksi');
    }
};
