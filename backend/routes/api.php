
<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Api\KontenController;
use App\Http\Controllers\Api\PetisiController;
use App\Http\Controllers\Api\PollingController;
use App\Http\Controllers\Api\PostinganController;
use App\Http\Controllers\Api\KomentarController;
use App\Http\Controllers\Api\AksiController;
use App\Http\Controllers\Api\LaporanController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ==========================================
// RUTE PUBLIK
// ==========================================

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);


// ==========================================
// RUTE PRIVAT - SEMUA ROLE
// ==========================================

Route::middleware('auth:sanctum')->group(function () {

    // AUTENTIKASI
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', function (Request $request) {
        return $request->user();
    });


    // ======================================
    // AKUN SAYA
    // ======================================

    Route::patch('/akun/privasi', [AuthController::class, 'updatePrivacy']);
    Route::put('/akun/kata-sandi', [AuthController::class, 'updatePassword']);


    // ======================================
    // KONTEN
    // ======================================

    Route::get('/konten', [KontenController::class, 'index']);
    Route::get('/konten/{id}', [KontenController::class, 'show']);


    // ======================================
    // PETISI
    // ======================================

    Route::get('/petisi', [PetisiController::class, 'index']);
    Route::get('/petisi/{id}', [PetisiController::class, 'show']);
    Route::post('/petisi/{id}/sign', [PetisiController::class, 'tandaTangani']);


    // ======================================
    // POLLING
    // ======================================

    Route::get('/polling', [PollingController::class, 'index']);
    Route::get('/polling/{id}', [PollingController::class, 'show']);
    Route::post('/polling/{id}/vote', [PollingController::class, 'vote']);


    // ======================================
    // POSTINGAN / FORUM
    // ======================================

    Route::get('/postingan', [PostinganController::class, 'index']);
    Route::get('/postingan/{id}', [PostinganController::class, 'show']);
    Route::post('/postingan', [PostinganController::class, 'store']);
    Route::post('/postingan/{id}/upvote', [PostinganController::class, 'toggleUpvote']);


    // ======================================
    // KOMENTAR
    // ======================================

    Route::post('/postingan/{postId}/komentar', [KomentarController::class, 'store']);


    // ======================================
    // AKSI
    // ======================================

    Route::get('/aksi', [AksiController::class, 'index']);
    Route::get('/aksi/{id}', [AksiController::class, 'show']);
    Route::post('/aksi/{id}/rsvp', [AksiController::class, 'rsvp']);


    // ======================================
    // LAPORAN
    // ======================================

    Route::post('/laporan', [LaporanController::class, 'store']);


    // ======================================
    // ADMIN + SUPER ADMIN
    // ======================================

    Route::middleware('role:admin,super_admin')->group(function () {

        Route::get('/admin/dashboard-stats', function () {
            return response()->json([
                'message' => 'Selamat datang di panel admin SIKAP',
            ]);
        });

        // KONTEN
        Route::post('/konten', [KontenController::class, 'store']);
        Route::post('/konten/{id}', [KontenController::class, 'update']);
        Route::delete('/konten/{id}', [KontenController::class, 'destroy']);

        // PETISI
        Route::post('/petisi', [PetisiController::class, 'store']);
        Route::patch('/petisi/{id}/status', [PetisiController::class, 'updateStatus']);

        // POLLING
        Route::post('/polling', [PollingController::class, 'store']);
        Route::patch('/polling/{id}/status', [PollingController::class, 'updateStatus']);

        // MODERASI POSTINGAN DAN KOMENTAR
        Route::delete('/postingan/{id}', [PostinganController::class, 'destroy']);
        Route::delete('/komentar/{id}', [KomentarController::class, 'destroy']);

        // MANAJEMEN AKSI
        Route::post('/aksi', [AksiController::class, 'store']);
        Route::patch('/aksi/{id}/status', [AksiController::class, 'updateStatus']);

        // MODERASI LAPORAN
        Route::get('/laporan', [LaporanController::class, 'index']);
    });


    // ======================================
    // KHUSUS SUPER ADMIN
    // ======================================

    Route::middleware('role:super_admin')->prefix('super-admin')->group(function () {

        // Endpoint manajemen sistem akan ditambahkan
        // setelah controller dan kebutuhan databasenya tersedia.

    });

});
