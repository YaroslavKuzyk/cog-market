<?php

namespace App\Service;

use App\Actions\CreateTokenAction;
use App\Actions\RevokeTokenAction;
use App\Contracts\AuthServiceInterface;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Nette\Schema\ValidationException;

class AuthService implements  AuthServiceInterface
{
    public function  __construct(
        protected CreateTokenAction $createTokenAction,
        protected RevokeTokenAction $revokeTokenAction
    ){}

    public function register(array $data): array
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        $token = $this->createTokenAction->execute($user);

        return [
            'token' => $token,
            'user' => $user,
        ];
    }

    public function login(array $data): array
    {
        $user = User::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password)){
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $token = $this->createTokenAction->execute($user);

        return [
            'token' => $token,
            'user' => $user,
        ];
    }

    public function logout(User $user): void
    {
        $this->revokeTokenAction->execute($user);
    }

    public function user(User $user): array
    {
            return [
                'user' => $user,
            ];
    }
}
