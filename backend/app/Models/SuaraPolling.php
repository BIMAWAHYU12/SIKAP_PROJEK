<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SuaraPolling extends Model
{
    use HasFactory;

    protected $table = 'suara_polling';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'polling_id',
        'pengguna_id',
        'pilihan',
        'sektor_keluhan',
    ];

    public function polling()
    {
        return $this->belongsTo(Polling::class, 'polling_id');
    }

    public function pengguna()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }
}