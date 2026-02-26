<?php

namespace Database\Seeders;

use App\Models\Filiere;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    public function run(): void
    {
        // Récupération des rôles
        $roleAdmin      = Role::where('slug', 'admin')->firstOrFail();
        $roleEncadrant  = Role::where('slug', 'encadrant')->firstOrFail();
        $roleStagiaire  = Role::where('slug', 'stagiaire')->firstOrFail();

        // Récupération des filières
        $filiereDev   = Filiere::where('code', 'DEV')->firstOrFail();
        $filiereInfra = Filiere::where('code', 'INFRA')->firstOrFail();
        $filiereGes   = Filiere::where('code', 'GES')->firstOrFail();

        // --- ENCADRANTS ---

        // Encadrant 1 : SOUFIANE AIT TALEB – Développement Digital
        User::updateOrCreate(
            ['email' => 'SOUFIANEAITTALEB@ofppt-edu.ma'],
            [
                'name'          => 'SOUFIANE AIT TALEB',
                'password'      => Hash::make('password'),
                'role_id'       => $roleEncadrant->id,
                'cne'           => null,
                'phone'         => '0623568390',
                'annee_etude'   => null,
                'filiere_id'    => $filiereDev->id,
                'stage_status'  => 'inscrit',
            ]
        );

        // Encadrant 2 : naji najem – Infrastructure Digitale
        User::updateOrCreate(
            ['email' => 'najinajem@gmail.com'],
            [
                'name'          => 'naji najem',
                'password'      => Hash::make('password'),
                'role_id'       => $roleEncadrant->id,
                'cne'           => null,
                'phone'         => '0643895473',
                'annee_etude'   => null,
                'filiere_id'    => $filiereInfra->id,
                'stage_status'  => 'inscrit',
            ]
        );

        // --- STAGIAIRES ---

        // Stagiaire 1 : walid el guelloly – DEV – stage_trouve
        User::updateOrCreate(
            ['email' => 'walidelguelloly@ofppt-edu.ma'],
            [
                'name'          => 'walid el guelloly',
                'password'      => Hash::make('password'),
                'role_id'       => $roleStagiaire->id,
                'cne'           => 'JD1009',
                'phone'         => '0694972457',
                'annee_etude'   => '2026',
                'filiere_id'    => $filiereDev->id,
                'stage_status'  => 'stage_trouve',
            ]
        );

        // Stagiaire 2 : ali ablhassane – GES – demande_stage
        User::updateOrCreate(
            ['email' => 'ali.ablhassane@ofppt-edu.ma'], // change si tu veux autre chose
            [
                'name'          => 'ali ablhassane',
                'password'      => Hash::make('password'),
                'role_id'       => $roleStagiaire->id,
                'cne'           => 'JD6784',
                'phone'         => '0643678348',
                'annee_etude'   => '2026',
                'filiere_id'    => $filiereGes->id,
                'stage_status'  => 'demande_stage',
            ]
        );
    }
}