<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Polling extends Model
{
    use HasFactory;

    protected $table = 'polling';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'jenis',
        'pertanyaan',
        'opsi',
        'kategori',
        'berakhir_pada',
        'status_tindak_lanjut',
    ];

    protected $casts = [
        'opsi' => 'array', // Otomatis casting JSON ke array PHP
        'berakhir_pada' => 'datetime',
    ];

    public function suara()
    {
        return $this->hasMany(SuaraPolling::class, 'polling_id');
    }
}