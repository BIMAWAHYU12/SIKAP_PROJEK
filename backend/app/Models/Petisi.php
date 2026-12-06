<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Petisi extends Model
{
    use HasFactory;

    protected $table = 'petisi';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'judul',
        'deskripsi',
        'kategori',
        'target_tanda_tangan',
        'status',
    ];

    public function tandaTangan()
    {
        return $this->hasMany(TandaTanganPetisi::class, 'petisi_id');
    }
}