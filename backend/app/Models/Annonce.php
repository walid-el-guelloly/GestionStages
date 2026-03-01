<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Annonce extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'filiere_id',
        'titre',
        'contenu',
        'link',
        'type',
        'published_at',
    ];

    public function auteur()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function filiere()
    {
        return $this->belongsTo(Filiere::class);
    }
}