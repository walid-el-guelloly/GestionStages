<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminStatsController;
use App\Http\Controllers\Api\AnnonceController;

// Auth
Route::prefix('auth')->group(function () {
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