<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Aksi extends Model
{
    use HasFactory;

    protected $table = 'aksi';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'judul',
        'deskripsi',
        'waktu_mulai',
        'status',
        'rute',
        'tuntutan',
        'titik_kumpul',
        'lintang',
        'bujur',
        'posko',
    ];

    protected $casts = [
        'tuntutan' => 'array',
        'posko' => 'array',
        'waktu_mulai' => 'datetime',
    ];

    public function rsvp()
    {
        return $this->hasMany(RsvpAksi::class, 'aksi_id');
    }

    public function postingan()
    {
        return $this->hasMany(Postingan::class, 'aksi_id');
    }
}