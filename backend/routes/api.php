<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Rute Publik (Bisa diakses siapa saja tanpa login)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Rute Privat (Harus login pakai Token Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Contoh rute khusus Admin / Super Admin
    Route::middleware('role:admin,super_admin')->get('/admin/dashboard-stats', function () {
        return response()->json(['message' => 'Selamat datang di panel admin SIKAP']);
    });
});