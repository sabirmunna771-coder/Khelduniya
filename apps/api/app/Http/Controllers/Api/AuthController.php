<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ForgotPasswordRequest;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;

/**
 * Player/developer accounts (Milestone 2), Sanctum bearer tokens.
 * The web app's API adapter (apps/web/src/lib/auth.ts) expects
 * { data: { user, token } } from register/login and { data: user } from me.
 */
class AuthController extends Controller
{
    /** POST /api/v1/auth/register */
    public function register(RegisterRequest $request): JsonResponse
    {
        $user = User::create([
            'name' => $request->string('name'),
            'email' => $request->string('email'),
            'password' => Hash::make($request->string('password')),
            'role' => 'player',
            'last_login_at' => now(),
        ]);

        return response()->json([
            'data' => [
                'user' => new UserResource($user),
                'token' => $user->createToken('web')->plainTextToken,
            ],
        ], 201);
    }

    /** POST /api/v1/auth/login */
    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::where('email', $request->string('email'))->first();

        if (! $user || ! Hash::check($request->string('password'), $user->password)) {
            throw ValidationException::withMessages([
                'email' => 'That email and password do not match an account. Please try again.',
            ]);
        }

        $user->forceFill(['last_login_at' => now()])->save();

        return response()->json([
            'data' => [
                'user' => new UserResource($user),
                'token' => $user->createToken('web')->plainTextToken,
            ],
        ]);
    }

    /** POST /api/v1/auth/logout (auth:sanctum) */
    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return response()->json(['ok' => true, 'message' => 'Signed out.']);
    }

    /** GET /api/v1/auth/me (auth:sanctum) */
    public function me(Request $request): JsonResponse
    {
        return response()->json(['data' => new UserResource($request->user())]);
    }

    /** PATCH /api/v1/auth/me (auth:sanctum) */
    public function updateMe(UpdateProfileRequest $request): JsonResponse
    {
        $user = $request->user();
        $user->fill($request->only(['name', 'avatar']))->save();

        return response()->json(['data' => new UserResource($user->fresh())]);
    }

    /**
     * POST /api/v1/auth/forgot-password
     *
     * Always answers the same way so the endpoint cannot be used to probe
     * which emails are registered. Requires mail to be configured for the
     * reset link to actually arrive (see apps/api/README.md).
     */
    public function forgotPassword(ForgotPasswordRequest $request): JsonResponse
    {
        Password::sendResetLink(['email' => $request->string('email')]);

        return response()->json([
            'ok' => true,
            'message' => 'If an account exists for this email, a password reset link is on its way.',
        ]);
    }
}
