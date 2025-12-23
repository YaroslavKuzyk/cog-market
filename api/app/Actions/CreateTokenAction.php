<?php

namespace App\Actions;

use App\Models\User;

class CreateTokenAction
{

    private const TOKEN_NAME = 'auth_token';

    public function execute(User $user): string
    {
        return $user->createToken(self::TOKEN_NAME)->plainTextToken;
    }

}
