<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('annonces', function (Blueprint $table) {
            $table->id();

            // Auteur de l'annonce (admin ou encadrant)
            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            // Filière ciblée (null = annonce globale)
            $table->foreignId('filiere_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('titre');
            $table->text('contenu');

            // Type d'annonce (institutionnelle, filiere)
            $table->string('type', 30)->default('filiere'); // ou 'institutionnelle'

            $table->timestamp('published_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('annonces');
    }
};