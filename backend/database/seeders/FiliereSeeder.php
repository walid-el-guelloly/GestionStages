<?php

namespace Database\Seeders;

use App\Models\Filiere;
use Illuminate\Database\Seeder;

class FiliereSeeder extends Seeder
{
    public function run(): void
    {
        // On vide la table pour repartir proprement
        Filiere::query()->delete();

        Filiere::insert([
            [
                'code'       => 'DEV',
                'name'       => 'Développement Digital',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'code'       => 'INFRA',
                'name'       => 'Infrastructure Digitale',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'code'       => 'GES',
                'name'       => 'Gestion des Entreprises',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}