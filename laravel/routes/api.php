<?php

use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CustomerServiceController;
use Illuminate\Support\Facades\Route;


Route::get('customers/{customer}/services', [CustomerServiceController::class, 'index'])->middleware('header.auth');
Route::get('customers/{customer}', [CustomerController::class, 'show'])->middleware('header.auth');
Route::patch('services/{service}', [CustomerServiceController::class, 'update'])->middleware('header.auth');
