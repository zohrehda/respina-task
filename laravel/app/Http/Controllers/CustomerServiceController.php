<?php

namespace App\Http\Controllers;

use App\Enums\ServiceStatus;
use App\Helpers\ApiResponse;
use App\Models\Customer;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CustomerServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, Customer $customer)
    {
        if ($request->user()->cannot('view', $customer))
            abort(403);

        $services = Service::where('customer_id', $customer->id)->cursorPaginate();
        return ApiResponse::cursorPaginated($services);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Service $service)
    {
        if ($request->user()->cannot('update', $service))
            abort(403);

        $validated = $request->validate([
            'status' => Rule::enum(ServiceStatus::class)
        ]);
        $service->update($validated);

        return ApiResponse::updated($service);
    }
}
