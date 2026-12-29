<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Arr;

class UserService
{
    public function store(array $data): ?User
    {
        return User::create([
            'name' => Arr::get($data, 'name'),
            'email' => Arr::get($data, 'email'),
            'email_verified_at' => Arr::get($data, 'email_verified_at'),
            'password' => bcrypt($data['password']),
        ]);
    }
}
