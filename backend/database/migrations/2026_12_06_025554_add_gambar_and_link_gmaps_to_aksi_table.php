
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('aksi', function (Blueprint $table) {
            $table->string('gambar')->nullable()->after('deskripsi');
            $table->text('link_gmaps')->nullable()->after('titik_kumpul');

            // Koordinat tidak lagi wajib digunakan.
            $table->decimal('lintang', 10, 7)->nullable()->change();
            $table->decimal('bujur', 10, 7)->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('aksi', function (Blueprint $table) {
            $table->dropColumn(['gambar', 'link_gmaps']);
        });
    }
};
