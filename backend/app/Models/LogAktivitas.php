<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LogAktivitas extends Model
{
    protected $table = 'log_aktivitas';

    const CREATED_AT = 'dibuat_pada';
    const UPDATED_AT = null;

    protected $fillable = [
        'pengguna_id',
        'nama',
        'email',
        'role',
        'aktivitas',
        'kategori',
        'detail',
        'status',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'dibuat_pada' => 'datetime',
    ];
}
