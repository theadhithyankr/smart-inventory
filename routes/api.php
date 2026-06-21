<?php

use App\Http\Controllers\ItemController;
use Illuminate\Support\Facades\Route;

Route::get('/inventory', [ItemController::class, 'index']);
Route::get('/inventory/low-stock', [ItemController::class, 'lowStock']);
Route::post('/inventory', [ItemController::class, 'store']);
Route::get('/inventory/{id}/movements', [ItemController::class, 'movements']);
Route::post('/inventory/{id}/movement', [ItemController::class, 'updateStock']);
