<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Firebase\JWT\JWT;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // POST /api/auth/login
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        // On cherche l'utilisateur par email
        $user = User::where('email', $credentials['email'])->first();

        // Si pas trouvé ou mauvais mot de passe
        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials',
            ], 401);
        }

        // Charger les relations rôle + filière pour la réponse
        $user->load(['role', 'filiere']);

        // Générer le token JWT
        $token = $this->generateTokenForUser($user);

        return response()->json([
            'token'      => $token,
            'token_type' => 'bearer',
            'expires_in' => (int) env('JWT_TTL', 14400),
            'user'       => $user,
        ]);
    }

    // GET /api/auth/me (protégé par jwt.auth)
    public function me(Request $request)
    {
        $user = $request->user();
        $user->load(['role', 'filiere']);

        return response()->json($user);
    }

    // POST /api/auth/logout
    // Avec JWT stateless, on demande juste au client d'oublier le token
    public function logout()
    {
        return response()->json([
            'message' => 'Logged out (client should discard the token)',
        ]);
    }

    // Génération d'un token JWT pour un utilisateur donné
    private function generateTokenForUser(User $user): string
    {
        $now = time();
        $ttl = (int) env('JWT_TTL', 14400); // 4h par défaut

        $payload = [
            'iss'  => config('app.url'),    // émetteur
            'sub'  => $user->id,           // sujet = ID utilisateur
            'iat'  => $now,                // émis à
            'exp'  => $now + $ttl,         // expiration
            'role' => $user->role?->slug,  // info de rôle dans le token
        ];

        $secret = env('JWT_SECRET');

        return JWT::encode($payload, $secret, 'HS256');
    }
}