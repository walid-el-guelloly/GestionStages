<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminStatsController;
use App\Http\Controllers\Api\AnnonceController;
use App\Http\Controllers\Api\FiliereController;
use App\Http\Controllers\Api\StageController;
use App\Http\Controllers\Api\DocumentRequestController;




// Auth
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('jwt.auth')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Admin stats
Route::middleware(['jwt.auth', 'role:admin'])->group(function () {
    Route::get('/admin/stats', [AdminStatsController::class, 'index']);
});

// Annonces (lecture)
Route::middleware('jwt.auth')->group(function () {
    Route::get('/annonces', [AnnonceController::class, 'index']);
});

// Annonces (création / modification / suppression) - admin + encadrant
Route::middleware(['jwt.auth', 'role:admin,encadrant'])->group(function () {
    Route::post('/annonces', [AnnonceController::class, 'store']);
    Route::put('/annonces/{annonce}', [AnnonceController::class, 'update']);
    Route::delete('/annonces/{annonce}', [AnnonceController::class, 'destroy']);
});
// Liste des filières (utilisée pour les formulaires)
Route::get('/filieres', [FiliereController::class, 'index']);
// Déclaration et consultation du stage (stagiaire)
Route::middleware(['jwt.auth', 'role:stagiaire'])->group(function () {
    Route::post('/stages', [StageController::class, 'store']);
    Route::get('/stages/me', [StageController::class, 'me']);
});

// Liste des stages (admin / encadrant)
Route::middleware(['jwt.auth', 'role:admin,encadrant'])->group(function () {
    Route::get('/stages', [StageController::class, 'index']);
});

// Stagiaire : créer + lister + télécharger
Route::middleware(['jwt.auth', 'role:stagiaire'])->group(function () {
    Route::post('/document-requests', [DocumentRequestController::class, 'store']);
    Route::get('/document-requests', [DocumentRequestController::class, 'indexForStudent']);
    Route::get('/document-requests/{documentRequest}/download', [DocumentRequestController::class, 'downloadForStudent']);
});

// Admin : lister + uploader le PDF
Route::middleware(['jwt.auth', 'role:admin'])->group(function () {
    Route::get('/admin/document-requests', [DocumentRequestController::class, 'indexForAdmin']);
    Route::post('/admin/document-requests/{documentRequest}/upload', [DocumentRequestController::class, 'uploadForAdmin']);
});