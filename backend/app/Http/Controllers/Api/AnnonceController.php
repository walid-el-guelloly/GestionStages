<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Annonce;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AnnonceController extends Controller
{
    // GET /api/annonces
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $role = $user->role?->slug;

        $query = Annonce::with(['auteur', 'filiere'])
            ->orderByDesc('published_at')
            ->orderByDesc('created_at');

        if ($role === 'admin') {
            // Admin voit toutes les annonces
            $annonces = $query->get();
        } elseif (in_array($role, ['encadrant', 'stagiaire'], true)) {
            // Encadrant / stagiaire voient :
            // - annonces globales (filiere_id null)
            // - annonces de leur filière
            $filiereId = $user->filiere_id;

            $annonces = $query
                ->where(function ($q) use ($filiereId) {
                    $q->whereNull('filiere_id')
                        ->orWhere('filiere_id', $filiereId);
                })
                ->get();
        } else {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json($annonces);
    }

    // POST /api/annonces
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();
        $role = $user->role?->slug;

        if (! in_array($role, ['admin', 'encadrant'], true)) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'titre'      => ['required', 'string', 'max:255'],
            'contenu'    => ['required', 'string'],
            'filiere_id' => ['nullable', 'exists:filieres,id'],
            'type'       => ['nullable', 'in:institutionnelle,filiere'],
        ]);

        // Si filiere_id null -> annonce institutionnelle (globale)
        // Sinon -> annonce de filière
        if (! isset($validated['type'])) {
            $validated['type'] = isset($validated['filiere_id'])
                ? 'filiere'
                : 'institutionnelle';
        }

        $annonce = Annonce::create([
            'user_id'      => $user->id,
            'filiere_id'   => $validated['filiere_id'] ?? null,
            'titre'        => $validated['titre'],
            'contenu'      => $validated['contenu'],
            'type'         => $validated['type'],
            'published_at' => now(),
        ]);

        $annonce->load(['auteur', 'filiere']);

        return response()->json($annonce, 201);
    }
     public function update(Request $request, Annonce $annonce): JsonResponse
    {
        $user = $request->user();
        $role = $user->role?->slug;

        // Admin peut tout modifier ; encadrant seulement ses propres annonces
        if ($role !== 'admin' && $annonce->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'titre'      => ['sometimes', 'required', 'string', 'max:255'],
            'contenu'    => ['sometimes', 'required', 'string'],
            'filiere_id' => ['nullable', 'exists:filieres,id'],
            'type'       => ['nullable', 'in:institutionnelle,filiere'],
        ]);

        // Si on change la filière, ajuster le type
        if (array_key_exists('filiere_id', $validated)) {
            $validated['type'] = $validated['filiere_id'] === null
                ? 'institutionnelle'
                : 'filiere';
        }

        $annonce->fill($validated);
        $annonce->save();

        $annonce->load(['auteur', 'filiere']);

        return response()->json($annonce);
    }

    // DELETE /api/annonces/{annonce}
    public function destroy(Request $request, Annonce $annonce): JsonResponse
    {
        $user = $request->user();
        $role = $user->role?->slug;

        // Admin peut tout supprimer ; encadrant seulement ses propres annonces
        if ($role !== 'admin' && $annonce->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $annonce->delete();

        return response()->json([
            'message' => 'Announcement deleted successfully',
        ]);
    }
}