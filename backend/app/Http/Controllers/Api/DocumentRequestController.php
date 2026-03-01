<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DocumentRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class DocumentRequestController extends Controller
{
    // POST /api/document-requests   (stagiaire crée une demande)
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'stagiaire') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'type'    => ['required', 'string', 'max:50'],
            'message' => ['nullable', 'string'],
        ]);

        $docRequest = DocumentRequest::create([
            'user_id' => $user->id,
            'type'    => $validated['type'],
            'message' => $validated['message'] ?? null,
            'status'  => DocumentRequest::STATUS_EN_ATTENTE,
        ]);

        return response()->json($docRequest, 201);
    }

    // GET /api/document-requests    (stagiaire : liste de SES demandes)
    public function indexForStudent(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'stagiaire') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $requests = DocumentRequest::where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->paginate(10);

        return response()->json($requests);
    }

    // GET /api/admin/document-requests   (admin : liste de TOUTES les demandes)
    public function indexForAdmin(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'admin') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $query = DocumentRequest::with('stagiaire')
            ->orderByDesc('created_at');

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        $requests = $query->paginate(15);

        return response()->json($requests);
    }

    // POST /api/admin/document-requests/{id}/upload   (admin dépose le PDF)
    public function uploadForAdmin(Request $request, DocumentRequest $documentRequest): JsonResponse
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'admin') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $validated = $request->validate([
            'file' => ['required', 'file', 'mimes:pdf', 'max:10240'], // 10MB
        ]);

        // Supprimer l'ancien fichier si besoin
        if ($documentRequest->file_path) {
            Storage::disk('public')->delete($documentRequest->file_path);
        }

        $path = $validated['file']->store('documents', 'public');

        $documentRequest->update([
            'file_path'    => $path,
            'status'       => DocumentRequest::STATUS_DISPONIBLE,
            'admin_id'     => $user->id,
            'processed_at' => now(),
        ]);

        return response()->json($documentRequest->fresh());
    }

    // GET /api/document-requests/{id}/download   (stagiaire télécharge le PDF)
    public function downloadForStudent(Request $request, DocumentRequest $documentRequest)
    {
        $user = $request->user();

        if (! $user || $user->role?->slug !== 'stagiaire') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        if ($documentRequest->user_id !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        if ($documentRequest->status !== DocumentRequest::STATUS_DISPONIBLE || ! $documentRequest->file_path) {
            return response()->json(['message' => 'Document not available'], 404);
        }

        if (! Storage::disk('public')->exists($documentRequest->file_path)) {
            return response()->json(['message' => 'File not found'], 404);
        }

        return Storage::disk('public')->download($documentRequest->file_path);
    }
}