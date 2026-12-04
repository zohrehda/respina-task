<?php

namespace App\Http\Middleware;

use App\Helpers\ApiResponse;
use App\Models\Customer;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;

class AuthenticateByHeader
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $userId = $request->header('X-USER-ID');

        if (!$userId)
            return ApiResponse::error('User ID is required.', [], 401);

        $user = Customer::find($userId);

        if (!$user)
            return ApiResponse::error('User not found.', [], 401);


        Auth::setUser($user);

        return $next($request);
    }
}
