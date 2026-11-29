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
    Schema::create('polling', function (Blueprint $table) {
        $table->id();
        $table->enum('jenis', ['bulanan', 'tematik']);
        $table->string('pertanyaan', 255);
        $table->json('opsi');
        $table->enum('kategori', ['pendidikan', 'hukum', 'lingkungan', 'ekonomi', 'fasilitas_umum'])->nullable();
        $table->dateTime('berakhir_pada');
        $table->enum('status_tindak_lanjut', ['berjalan', 'diadopsi', 'stagnan'])->default('berjalan');
        $table->timestamp('dibuat_pada')->useCurrent();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('polling');
    }
};
