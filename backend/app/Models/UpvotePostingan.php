<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UpvotePostingan extends Model
{
    use HasFactory;

    protected $table = 'upvote_postingan';
    public const CREATED_AT = 'dibuat_pada';
    public const UPDATED_AT = null;

    protected $fillable = [
        'postingan_id',
        'pengguna_id',
    ];
}