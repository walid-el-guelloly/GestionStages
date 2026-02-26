<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Stage;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AdminStatsController extends Controller
{
    public function index(): JsonResponse
    {
        // Nombre total d'étudiants (rôle stagiaire)
        $totalStudents = User::whereHas('role', function ($q) {
            $q->where('slug', 'stagiaire');
        })->count();

        // Nombre de stages en cours
        $internshipsInProgress = Stage::where('status', 'en_cours')->count();

        // Nombre de stages terminés
        $internshipsCompleted = Stage::where('status', 'termine')->count();

        return response()->json([
            'total_students'          => $totalStudents,
            'internships_in_progress' => $internshipsInProgress,
            'internships_completed'   => $internshipsCompleted,
        ]);
    }
}