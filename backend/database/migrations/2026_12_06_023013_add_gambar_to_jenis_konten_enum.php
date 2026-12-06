
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("
            ALTER TABLE konten
            MODIFY jenis ENUM('berita', 'banner', 'gambar') NOT NULL
        ");
    }

    public function down(): void
    {
        DB::statement("
            ALTER TABLE konten
            MODIFY jenis ENUM('berita', 'banner') NOT NULL
        ");
    }
};
