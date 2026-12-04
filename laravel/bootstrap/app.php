<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use App\Helpers\ApiResponse;
use App\Http\Middleware\AuthenticateByHeader;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        api: __DIR__ . '/../routes/api.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'header.auth' => AuthenticateByHeader::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn(Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (Throwable $e, Request $request) {

            if (! $request->is('api/*'))
                return null;

            if ($e instanceof ValidationException) {
                return ApiResponse::error(
                    message: 'Validation failed',
                    errors: $e->errors(),
                    status: 422
                );
            }

            if ($e instanceof HttpExceptionInterface) {
                return ApiResponse::error(
                    message: $e->getMessage() ?: 'Request failed',
                    status: $e->getStatusCode()
                );
            }

            return ApiResponse::error(
                message: app()->isProduction()
                    ? 'Something went wrong'
                    : $e->getMessage(),
                status: 500
            );
        });
    })->create();
