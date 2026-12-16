<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Komentar extends Model
{
    use HasFactory;

    protected $table = 'komentar';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'postingan_id',
        'pengguna_id',
        'induk_id',
        'isi',
    ];

    public function penulis()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }

    public function subKomentar()
    {
        return $this->hasMany(Komentar::class, 'induk_id');
    }
}