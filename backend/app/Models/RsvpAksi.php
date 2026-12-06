<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RsvpAksi extends Model
{
    use HasFactory;

    protected $table = 'rsvp_aksi';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'aksi_id',
        'pengguna_id',
    ];

    public function aksi()
    {
        return $this->belongsTo(Aksi::class, 'aksi_id');
    }

    public function pengguna()
    {
        return $this->belongsTo(Pengguna::class, 'pengguna_id');
    }
}