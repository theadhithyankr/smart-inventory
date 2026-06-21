<?php

use App\Http\Controllers\ItemController;
use Illuminate\Support\Facades\Route;

Route::get('/inventory', [ItemController::class, 'index']);
Route::post('/inventory/{id}/movement', [ItemController::class, 'updateStock']);
