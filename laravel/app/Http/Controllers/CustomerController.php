<?php

namespace App\Http\Controllers;

use App\Enums\ServiceStatus;
use App\Helpers\ApiResponse;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $customers = Customer::query()->cursorPaginate();
        return ApiResponse::cursorPaginated($customers);
    }


    /**
     * Display the specified resource.
     */
    public function show(Request $request, Customer $customer)
    {
        if ($request->user()->cannot('view', $customer))
            abort(403);
        
        return ApiResponse::retrieved($customer);
    }
}
