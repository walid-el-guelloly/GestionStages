<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('cne')->nullable()->unique()->after('id');
            $table->string('phone')->nullable()->after('email');
            $table->string('annee_etude')->nullable()->after('phone');

            $table->foreignId('filiere_id')
                ->nullable()
                ->after('annee_etude')
                ->constrained()
                ->nullOnDelete();

            $table->foreignId('role_id')
                ->after('filiere_id')
                ->constrained('roles')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['role_id']);
            $table->dropForeign(['filiere_id']);

            $table->dropColumn(['cne', 'phone', 'annee_etude', 'filiere_id', 'role_id']);
        });
    }
};