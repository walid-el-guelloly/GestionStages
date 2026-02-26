<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('slug', 'admin')->first();

        if (! $adminRole) {
            return;
        }

        User::updateOrCreate(
            ['email' => 'admin@stagia.test'],
            [
                'name' => 'Admin Stagia',
                'password' => Hash::make('password'), // mot de passe = "password"
                'role_id' => $adminRole->id,
                'cne' => null,
                'phone' => null,
                'annee_etude' => null,
                'filiere_id' => null,
            ]
        );
    }
}