<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TandaTanganPetisi extends Model
{
    use HasFactory;

    protected $table = 'tanda_tangan_petisi';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'petisi_id',
        'pengguna_id',
        'anonim',
    ];

    public function petisi()
    {
        return $this->belongsTo(Petisi::class, 'petisi_id');
    }

    public function pengguna()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }
}