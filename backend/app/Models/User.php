<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'cne',
        'phone',
        'annee_etude',
        'filiere_id',
        'role_id',
        'stage_status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Relations
    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function filiere()
    {
        return $this->belongsTo(Filiere::class);
    }

    public const STAGE_STATUS = [
    'INSCRIT'        => 'inscrit',
    'DEMANDE'        => 'demande_stage',
    'TROUVE'         => 'stage_trouve',
    'EN_COURS'       => 'stage_en_cours',
    'TERMINE'        => 'stage_termine',
    ];

    public function stages()
    {
        return $this->hasMany(Stage::class, 'user_id');
    }

    public function stagesEncadres()
    {
        return $this->hasMany(Stage::class, 'encadrant_id');
    }

    public function annonces()
    {
        return $this->hasMany(Annonce::class, 'user_id');
    }
}