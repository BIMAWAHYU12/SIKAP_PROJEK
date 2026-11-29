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
    Schema::create('tanda_tangan_petisi', function (Blueprint $table) {
        $table->id();
        $table->foreignId('petisi_id')->constrained('petisi')->cascadeOnDelete();
        $table->foreignId('pengguna_id')->constrained('pengguna')->cascadeOnDelete();
        $table->boolean('anonim')->default(false);
        $table->timestamp('dibuat_pada')->useCurrent();

        $table->unique(['petisi_id', 'pengguna_id']);
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tanda_tangan_petisi');
    }
};
