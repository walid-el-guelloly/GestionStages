<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('document_requests', function (Blueprint $table) {
            $table->id();

            // Stagiaire qui fait la demande
            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            // Type de document (ex: convention, attestation_scolarite, attestation_stage)
            $table->string('type', 50);

            // Message ou justification optionnelle
            $table->text('message')->nullable();

            // Statut de la demande
            // en_attente / en_traitement / disponible / refuse
            $table->string('status', 30)->default('en_attente');

            // Chemin du fichier PDF déposé par l’admin (si disponible)
            $table->string('file_path')->nullable();

            // Admin qui a traité la demande (optionnel)
            $table->foreignId('admin_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('processed_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('document_requests');
    }
};