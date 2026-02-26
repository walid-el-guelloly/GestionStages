<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stages', function (Blueprint $table) {
            $table->id();

            // Stagiaire concerné
            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            // Encadrant pédagogique (optionnel)
            $table->foreignId('encadrant_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Filière liée (normalement = filière du stagiaire)
            $table->foreignId('filiere_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            // Informations sur le stage
            $table->string('entreprise');
            $table->string('ville')->nullable();
            $table->string('sujet');
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();

            // Tuteur en entreprise
            $table->string('tuteur_nom')->nullable();
            $table->string('tuteur_email')->nullable();
            $table->string('tuteur_telephone')->nullable();

            // Statut du stage lui-même (déclaration / en cours / terminé)
            $table->string('status', 50)->default('declare'); // on affinera si besoin

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stages');
    }
};