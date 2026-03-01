<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Validator;

use App\Http\Controllers\Controller;
use App\Models\Role;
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

        /** @var User|null $user */
        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials',
            ], 401);
        }

        $user->load(['role', 'filiere']);

        $token = $this->generateTokenForUser($user);

        return response()->json([
            'token'      => $token,
            'token_type' => 'bearer',
            'expires_in' => (int) env('JWT_TTL', 14400),
            'user'       => $user,
        ]);
    }

    public function register(Request $request)
    {
            $validator = Validator::make(
                $request->all(),
                [
                    'name'        => ['required', 'string', 'max:255'],
                    'email'       => [
                        'required',
                        'email',
                        'max:255',
                        'unique:users,email',
                        'regex:/@ofppt-edu\.ma$/i',
                    ],
                    'password'    => ['required', 'string', 'min:8'],
                    'cne'         => ['required', 'string', 'max:50', 'unique:users,cne'],
                    'phone'       => ['required', 'string', 'max:50', 'unique:users,phone'],
                    'annee_etude' => ['nullable', 'string', 'max:50'],
                    'filiere_id'  => ['required', 'exists:filieres,id'],
                ],
                [
                    'email.regex'  => 'L’email doit appartenir au domaine @ofppt-edu.ma.',
                    'email.unique' => 'Cet email est déjà utilisé.',
                    'cne.unique'   => 'Ce CNE est déjà utilisé.',
                    'phone.unique' => 'Ce numéro de téléphone est déjà utilisé.',
                ]
            );

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Les données fournies ne sont pas valides.',
                    'errors'  => $validator->errors(),
                ], 422);
            }

            $data = $validator->validated();

            $roleStagiaire = Role::where('slug', 'stagiaire')->firstOrFail();

            $user = User::create([
                'name'         => $data['name'],
                'email'        => $data['email'],
                'password'     => Hash::make($data['password']),
                'cne'          => $data['cne'],
                'phone'        => $data['phone'],
                'annee_etude'  => $data['annee_etude'] ?? null,
                'filiere_id'   => $data['filiere_id'],
                'role_id'      => $roleStagiaire->id,
                'stage_status' => 'inscrit',
            ]);

            $user->load(['role', 'filiere']);

            $token = $this->generateTokenForUser($user);

            return response()->json([
                'token'      => $token,
                'token_type' => 'bearer',
                'expires_in' => (int) env('JWT_TTL', 14400),
                'user'       => $user,
            ], 201);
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

    // private function autoCreateStagiaireIfAllowed(string $email, string $password): ?User
    // {
    //     // 1) Vérifier le domaine email
    //     $lowerEmail = strtolower($email);
    //     if (! str_ends_with($lowerEmail, '@ofppt-edu.ma')) {
    //         return null;
    //     }

    //     // 2) Vérifier le mot de passe spécial pour stagiaire
    //     if ($password !== 'passwordstagiaire') {
    //         return null;
    //     }

    //     // 3) Récupérer le rôle stagiaire
    //     $roleStagiaire = Role::where('slug', 'stagiaire')->first();

    //     if (! $roleStagiaire) {
    //         return null;
    //     }

    //     // 4) Déduire un nom à partir de l'email
    //     $name = $this->guessNameFromEmail($email);

    //     // 5) Créer l'utilisateur stagiaire
    //     return User::create([
    //         'name'         => $name,
    //         'email'        => $email,
    //         'password'     => Hash::make($password),
    //         'role_id'      => $roleStagiaire->id,
    //         'cne'          => null,
    //         'phone'        => null,
    //         'annee_etude'  => null,
    //         'filiere_id'   => null,          // pourra être renseigné plus tard
    //         'stage_status' => 'inscrit',     // statut initial
    //     ]);
    // }

    // private function guessNameFromEmail(string $email): string
    // {
    //     $localPart = strstr($email, '@', true) ?: 'Stagiaire OFPPT';

    //     // Remplacer . _ - par des espaces
    //     $localPart = str_replace(['.', '_', '-'], ' ', $localPart);
    //     // Nettoyer les espaces multiples
    //     $localPart = preg_replace('/\s+/', ' ', $localPart);
    //     $localPart = trim($localPart);

    //     if ($localPart === '') {
    //         return 'Stagiaire OFPPT';
    //     }

    //     // Met la première lettre de chaque mot en majuscule
    //     return ucwords($localPart);
    // }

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