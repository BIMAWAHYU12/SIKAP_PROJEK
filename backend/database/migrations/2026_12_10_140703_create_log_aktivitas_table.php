
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('log_aktivitas', function (Blueprint $table) {
            $table->id();

            $table->foreignId('pengguna_id')
                ->nullable()
                ->constrained('pengguna')
                ->nullOnDelete();

            // Snapshot identitas agar log tetap terbaca
            // meskipun akun pengguna berubah atau dihapus.
            $table->string('nama', 100)->nullable();
            $table->string('email', 150)->nullable();
            $table->string('role', 30)->nullable();

            $table->string('aktivitas', 150);
            $table->string('kategori', 50);
            $table->text('detail')->nullable();

            $table->string('status', 30)->default('berhasil');
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();

            $table->timestamp('dibuat_pada')->useCurrent();

            $table->index('kategori');
            $table->index('status');
            $table->index('dibuat_pada');
            $table->index('ip_address');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('log_aktivitas');
    }
};
