<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DocumentRequest extends Model
{
    use HasFactory;

    public const STATUS_EN_ATTENTE    = 'en_attente';
    public const STATUS_EN_TRAITEMENT = 'en_traitement';
    public const STATUS_DISPONIBLE    = 'disponible';
    public const STATUS_REFUSE        = 'refuse';

    protected $fillable = [
        'user_id',
        'type',
        'message',
        'status',
        'file_path',
        'admin_id',
        'processed_at',
    ];

    public function stagiaire()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function admin()
    {
        return $this->belongsTo(User::class, 'admin_id');
    }
}