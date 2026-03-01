<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Stage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StageController extends Controller
{
    // POST /api/stages  (stagiaire : déclaration de stage)
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'stagiaire') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'entreprise'        => ['required', 'string', 'max:255'],
            'ville'             => ['nullable', 'string', 'max:255'],
            'sujet'             => ['required', 'string', 'max:255'],
            'date_debut'        => ['nullable', 'date'],
            'date_fin'          => ['nullable', 'date', 'after_or_equal:date_debut'],
            'tuteur_nom'        => ['nullable', 'string', 'max:255'],
            'tuteur_email'      => ['nullable', 'email', 'max:255'],
            'tuteur_telephone'  => ['nullable', 'string', 'max:50'],
        ]);

        // Option simple : empêcher plusieurs stages déclarés pour un même stagiaire
        $existing = Stage::where('user_id', $user->id)->first();
        if ($existing) {
            return response()->json([
                'message' => 'You have already declared an internship.',
            ], 422);
        }

        $stage = Stage::create([
            'user_id'          => $user->id,
            'encadrant_id'     => null,
            'filiere_id'       => $user->filiere_id,
            'entreprise'       => $validated['entreprise'],
            'ville'            => $validated['ville'] ?? null,
            'sujet'            => $validated['sujet'],
            'date_debut'       => $validated['date_debut'] ?? null,
            'date_fin'         => $validated['date_fin'] ?? null,
            'tuteur_nom'       => $validated['tuteur_nom'] ?? null,
            'tuteur_email'     => $validated['tuteur_email'] ?? null,
            'tuteur_telephone' => $validated['tuteur_telephone'] ?? null,
            'status'           => Stage::STATUS_DECLARE,
        ]);

        // Mettre à jour le statut du stagiaire : stage trouvé
        $user->stage_status = 'stage_trouve';
        $user->save();

        $stage->load(['filiere']);

        return response()->json($stage, 201);
    }

    // GET /api/stages/me  (stagiaire : consulter son stage)
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'stagiaire') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $stage = Stage::where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->first();

        if (! $stage) {
            return response()->json([
                'message' => 'No internship declared yet',
            ], 404);
        }

        $stage->load(['filiere']);

        return response()->json($stage);
    }

    // GET /api/stages (admin / encadrant : liste des stages)
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $role = $user->role?->slug;

        $query = Stage::with(['stagiaire', 'encadrant', 'filiere'])
            ->orderByDesc('created_at');

        if ($role === 'encadrant') {
            // Pour l'instant, un encadrant voit les stages de sa filière
            if ($user->filiere_id) {
                $query->where('filiere_id', $user->filiere_id);
            }
        }

        $stages = $query->paginate(10);

        return response()->json($stages);
    }
}