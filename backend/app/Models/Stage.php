<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Stage extends Model
{
    use HasFactory;

    public const STATUS_DECLARE  = 'declare';
    public const STATUS_EN_COURS = 'en_cours';
    public const STATUS_TERMINE  = 'termine';

    protected $fillable = [
        'user_id',
        'encadrant_id',
        'filiere_id',
        'entreprise',
        'ville',
        'sujet',
        'date_debut',
        'date_fin',
        'tuteur_nom',
        'tuteur_email',
        'tuteur_telephone',
        'status',
    ];

    public function stagiaire()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function encadrant()
    {
        return $this->belongsTo(User::class, 'encadrant_id');
    }

    public function filiere()
    {
        return $this->belongsTo(Filiere::class);
    }
}