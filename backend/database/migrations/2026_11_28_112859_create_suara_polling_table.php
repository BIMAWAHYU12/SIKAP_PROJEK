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
    Schema::create('suara_polling', function (Blueprint $table) {
        $table->id();
        $table->foreignId('polling_id')->constrained('polling')->cascadeOnDelete();
        $table->foreignId('pengguna_id')->constrained('pengguna')->cascadeOnDelete();
        $table->string('pilihan', 100);
        $table->enum('sektor_keluhan', ['pendidikan', 'hukum', 'lingkungan', 'ekonomi', 'fasilitas_umum'])->nullable();
        $table->timestamp('dibuat_pada')->useCurrent();

        $table->unique(['polling_id', 'pengguna_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('suara_polling');
    }
};
