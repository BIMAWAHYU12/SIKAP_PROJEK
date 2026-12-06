<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Postingan extends Model
{
    use HasFactory;

    protected $table = 'postingan';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'pengguna_id',
        'jenis',
        'aksi_id',
        'isi',
        'foto',
        'lokasi',
        'anonim',
    ];

    public function penulis()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }

    public function upvotes()
    {
        return $this->hasMany(UpvotePostingan::class, 'postingan_id');
    }

    public function komentar()
    {
        return $this->hasMany(Komentar::class, 'postingan_id');
    }
}