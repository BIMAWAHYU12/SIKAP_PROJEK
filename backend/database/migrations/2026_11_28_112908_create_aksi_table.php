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
    Schema::create('aksi', function (Blueprint $table) {
        $table->id();
        $table->string('judul', 200);
        $table->text('deskripsi');
        $table->dateTime('waktu_mulai');
        $table->enum('status', ['akan_datang', 'berlangsung', 'selesai'])->default('akan_datang');
        $table->text('rute');
        $table->json('tuntutan');
        $table->string('titik_kumpul', 150);
        $table->decimal('lintang', 10, 7);
        $table->decimal('bujur', 10, 7);
        $table->json('posko');
        $table->timestamp('dibuat_pada')->useCurrent();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('aksi');
    }
};
