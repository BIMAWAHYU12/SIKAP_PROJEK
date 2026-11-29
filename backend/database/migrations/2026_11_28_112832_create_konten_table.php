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
    Schema::create('konten', function (Blueprint $table) {
        $table->id();
        $table->enum('jenis', ['berita', 'banner']);
        $table->string('judul', 200);
        $table->text('isi')->nullable();
        $table->string('gambar', 255)->nullable();
        $table->enum('kategori', ['pendidikan', 'hukum', 'lingkungan', 'ekonomi', 'fasilitas_umum'])->nullable();
        $table->foreignId('penulis_id')->nullable()->constrained('pengguna')->nullOnDelete();
        $table->timestamp('dibuat_pada')->useCurrent();

        $table->index(['jenis', 'dibuat_pada']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('konten');
    }
};
