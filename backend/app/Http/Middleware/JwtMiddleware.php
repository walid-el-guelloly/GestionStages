<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Exception;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class JwtMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $authHeader = $request->header('Authorization');

        if (! $authHeader || ! str_starts_with($authHeader, 'Bearer ')) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $token = substr($authHeader, 7);

        try {
            $secret = env('JWT_SECRET');
            $decoded = JWT::decode($token, new Key($secret, 'HS256'));
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Invalid or expired token',
            ], 401);
        }

        if (! isset($decoded->sub)) {
            return response()->json(['message' => 'Invalid token payload'], 401);
        }

        $user = User::find($decoded->sub);

        if (! $user) {
            return response()->json(['message' => 'User not found'], 401);
        }

        // Attacher l'utilisateur à la requête / Auth
        Auth::setUser($user);
        $request->setUserResolver(fn () => $user);

        return $next($request);
    }
}