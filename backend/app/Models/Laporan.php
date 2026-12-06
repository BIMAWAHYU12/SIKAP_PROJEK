<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Laporan extends Model
{
    use HasFactory;

    protected $table = 'laporan';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'pelapor_id',
        'postingan_id',
        'alasan',
    ];

    public function pelapor()
    {
        return $this->belongsTo(Pengguna::class, 'pelapor_id');
    }

    public function postingan()
    {
        return $this->belongsTo(Postingan::class, 'postingan_id');
    }
}