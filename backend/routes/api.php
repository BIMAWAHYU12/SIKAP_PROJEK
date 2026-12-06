<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Api\KontenController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PetisiController;
use App\Http\Controllers\Api\PollingController;
use App\Http\Controllers\Api\PostinganController;
use App\Http\Controllers\Api\KomentarController;
use App\Http\Controllers\Api\AksiController;
use App\Http\Controllers\Api\LaporanController;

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

    // Modul Konten (Berita & Banner)
    Route::get('/konten', [KontenController::class, 'index']);
    Route::get('/konten/{id}', [KontenController::class, 'show']);
    Route::post('/konten', [KontenController::class, 'store']);
    Route::post('/konten/{id}', [KontenController::class, 'update']);
    Route::delete('/konten/{id}', [KontenController::class, 'destroy']);
    // Modul Petisi
    Route::get('/petisi', [PetisiController::class, 'index']);
    Route::get('/petisi/{id}', [PetisiController::class, 'show']);
    Route::post('/petisi', [PetisiController::class, 'store']);
    Route::post('/petisi/{id}/sign', [PetisiController::class, 'tandaTangani']);
    Route::patch('/petisi/{id}/status', [PetisiController::class, 'updateStatus']);

    // Modul Polling
    Route::get('/polling', [PollingController::class, 'index']);
    Route::get('/polling/{id}', [PollingController::class, 'show']);
    Route::post('/polling', [PollingController::class, 'store']);
    Route::post('/polling/{id}/vote', [PollingController::class, 'vote']);
    Route::patch('/polling/{id}/status', [PollingController::class, 'updateStatus']);

    // Modul Postingan / Forum
    Route::get('/postingan', [PostinganController::class, 'index']);
    Route::get('/postingan/{id}', [PostinganController::class, 'show']);
    Route::post('/postingan', [PostinganController::class, 'store']);
    Route::post('/postingan/{id}/upvote', [PostinganController::class, 'toggleUpvote']);
    Route::delete('/postingan/{id}', [PostinganController::class, 'destroy']);

    // Modul Komentar Forum
    Route::post('/postingan/{postId}/komentar', [KomentarController::class, 'store']);
    Route::delete('/komentar/{id}', [KomentarController::class, 'destroy']);

    // Modul Aksi
    Route::get('/aksi', [AksiController::class, 'index']);
    Route::get('/aksi/{id}', [AksiController::class, 'show']);
    Route::post('/aksi', [AksiController::class, 'store']);
    Route::post('/aksi/{id}/rsvp', [AksiController::class, 'rsvp']);
    Route::patch('/aksi/{id}/status', [AksiController::class, 'updateStatus']);

    // Modul Laporan / Moderasi Postingan
    Route::get('/laporan', [LaporanController::class, 'index']);
    Route::post('/laporan', [LaporanController::class, 'store']);
});