
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('barometer_kepuasan', function (Blueprint $table) {
            $table->id();

            $table->foreignId('pengguna_id')
                ->constrained('pengguna')
                ->cascadeOnDelete();

            $table->unsignedTinyInteger('periode_bulan');
            $table->unsignedSmallInteger('periode_tahun');

            $table->enum('penilaian', [
                'puas',
                'cukup',
                'tidak_puas',
            ]);

            $table->timestamp('dibuat_pada')->useCurrent();

            $table->unique(
                ['pengguna_id', 'periode_bulan', 'periode_tahun'],
                'barometer_pengguna_periode_unique'
            );

            $table->index(
                ['periode_tahun', 'periode_bulan'],
                'barometer_periode_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('barometer_kepuasan');
    }
};
