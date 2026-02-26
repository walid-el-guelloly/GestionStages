<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        Role::query()->delete();

        Role::insert([
            [
                'name' => 'Administrateur',
                'slug' => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Encadrant pédagogique',
                'slug' => 'encadrant',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Stagiaire',
                'slug' => 'stagiaire',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}