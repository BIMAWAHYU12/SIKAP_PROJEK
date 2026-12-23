<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BarometerKepuasan extends Model
{
    protected $table = 'barometer_kepuasan';

    const CREATED_AT = 'dibuat_pada';
    const UPDATED_AT = null;

    protected $fillable = [
        'pengguna_id',
        'periode_bulan',
        'periode_tahun',
        'penilaian',
    ];

    protected $casts = [
        'periode_bulan' => 'integer',
        'periode_tahun' => 'integer',
        'dibuat_pada' => 'datetime',
    ];

    public function pengguna()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }
}
