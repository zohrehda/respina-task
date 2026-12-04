<?php

namespace App\Helpers;

use Illuminate\Http\JsonResponse;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Pagination\CursorPaginator;


class ApiResponse
{
    public static function response(bool $success, string $message, mixed $data, int $status, array $errors = [], array $meta = [])
    {
        return response()->json([
            'status' => $status,
            'success' => $success,
            'message' => $message,
            'data' => $data,
            'meta' => $meta,
            'errors' => $errors,
        ], $status);
    }

    public static function success(
        string $message = 'Success',
        mixed $data = null,
        int $status = 200
    ): JsonResponse {
        return self::response(success: true, message: $message, data: $data, status: $status);
    }

    public static function updated(
        mixed $data = null,
        int $status = 200
    ): JsonResponse {
        return self::response(success: true, message: 'Data updated successfully', data: $data, status: $status);
    }

    public static function retrieved(
        mixed $data = null,
        int $status = 200
    ): JsonResponse {
        return self::response(success: true, message: 'Data retrieved successfully', data: $data, status: $status);
    }


    public static function error(
        string $message = 'Something went wrong',
        array $errors = [],
        int $status = 400
    ): JsonResponse {
        return self::response(success: false, message: $message, data: null, status: $status, errors: $errors);
    }

    public static function cursorPaginated(
        CursorPaginator  $paginator,
        string $message = 'Data retrieved successfully',
        int $status = 200
    ): JsonResponse {
        return self::response(
            success: true,
            message: $message,
            data: $paginator->items(),
            status: $status,
            errors: [],
            meta: [
                'per_page' => $paginator->perPage(),
                'next_cursor' => $paginator->nextCursor()?->encode(),
                'prev_cursor' => $paginator->previousCursor()?->encode(),
                'has_more_pages' => $paginator->hasMorePages(),
            ]
        );
    }
}
