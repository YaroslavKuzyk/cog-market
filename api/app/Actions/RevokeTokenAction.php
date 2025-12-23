<?php

namespace App\Actions;

use App\Models\User;

class RevokeTokenAction
{
    public function execute(User $user): void
    {
        $user->currentAccessToken()->delete();
    }
}
