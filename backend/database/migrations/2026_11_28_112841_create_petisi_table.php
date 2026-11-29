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
    Schema::create('petisi', function (Blueprint $table) {
        $table->id();
        $table->string('judul', 200);
        $table->text('deskripsi');
        $table->enum('kategori', ['pendidikan', 'hukum', 'lingkungan', 'ekonomi', 'fasilitas_umum']);
        $table->integer('target_tanda_tangan');
        $table->enum('status', ['pengumpulan', 'terkirim', 'diterima', 'ditolak'])->default('pengumpulan');
        $table->timestamp('dibuat_pada')->useCurrent();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('petisi');
    }
};
