<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Konten extends Model
{
    use HasFactory;

    protected $table = 'konten';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'jenis',
        'judul',
        'isi',
        'gambar',
        'kategori',
        'penulis_id',
    ];

    public function penulis()
    {
        return $this->belongsTo(Pengguna::class, 'penulis_id');
    }
}