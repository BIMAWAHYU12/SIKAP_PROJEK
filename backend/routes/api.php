
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Api\KontenController;
use App\Http\Controllers\Api\PetisiController;
use App\Http\Controllers\Api\PollingController;
use App\Http\Controllers\Api\PostinganController;
use App\Http\Controllers\Api\KomentarController;
use App\Http\Controllers\Api\AksiController;
use App\Http\Controllers\Api\LaporanController;
use App\Http\Controllers\Api\SuperAdminController;
use App\Http\Controllers\Api\MonitoringAktivitasController;
use App\Http\Controllers\Api\BarometerController;


// ==========================================
// RUTE PUBLIK
// ==========================================

// AUTENTIKASI
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);


// ==========================================
// RUTE BACA DATA - TANPA LOGIN
// ==========================================

// KONTEN
Route::get('/konten', [KontenController::class, 'index']);
Route::get('/konten/{id}', [KontenController::class, 'show']);

// PETISI
Route::get('/petisi', [PetisiController::class, 'index']);
Route::get('/petisi/{id}', [PetisiController::class, 'show']);

// POLLING
Route::get('/polling', [PollingController::class, 'index']);
Route::get('/polling/{id}', [PollingController::class, 'show']);

// POSTINGAN / FORUM
Route::get('/postingan', [PostinganController::class, 'index']);
Route::get('/postingan/{id}', [PostinganController::class, 'show']);

// AKSI
Route::get('/aksi', [AksiController::class, 'index']);
Route::get('/aksi/{id}', [AksiController::class, 'show']);


// ==========================================
// BAROMETER KEPUASAN PUBLIK
// ==========================================

// Hasil barometer bulan berjalan bisa dilihat publik
Route::get('/barometer', [BarometerController::class, 'index']);


// ==========================================
// RUTE PRIVAT - SEMUA ROLE LOGIN
// ==========================================

Route::middleware(['auth:sanctum', 'log.aktivitas'])->group(function () {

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
    // BAROMETER KEPUASAN PUBLIK
    // ======================================

    // Warga memberikan penilaian satu kali per bulan
    Route::post('/barometer', [BarometerController::class, 'store']);


    // ======================================
    // PETISI
    // ======================================

    Route::post('/petisi/{id}/sign', [PetisiController::class, 'tandaTangani']);


    // ======================================
    // POLLING
    // ======================================

    Route::post('/polling/{id}/vote', [PollingController::class, 'vote']);


    // ======================================
    // POSTINGAN / FORUM
    // ======================================

    Route::post('/postingan', [PostinganController::class, 'store']);
    Route::post('/postingan/{id}/upvote', [PostinganController::class, 'toggleUpvote']);


    // ======================================
    // KOMENTAR
    // ======================================

    Route::post('/postingan/{postId}/komentar', [KomentarController::class, 'store']);


    // ======================================
    // AKSI
    // ======================================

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


        // REKAP BAROMETER KEPUASAN PUBLIK
        Route::get('/admin/barometer', [BarometerController::class, 'adminSummary']);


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

    Route::middleware('role:super_admin')
        ->prefix('super-admin')
        ->group(function () {

            // MANAJEMEN ADMIN
            Route::get('/admin', [SuperAdminController::class, 'index']);
            Route::post('/admin', [SuperAdminController::class, 'store']);
            Route::get('/admin/{id}', [SuperAdminController::class, 'show']);
            Route::put('/admin/{id}', [SuperAdminController::class, 'update']);
            Route::delete('/admin/{id}', [SuperAdminController::class, 'destroy']);


            // MONITORING AKTIVITAS
            Route::get('/aktivitas', [MonitoringAktivitasController::class, 'index']);
            Route::get('/aktivitas/{id}', [MonitoringAktivitasController::class, 'show']);


            // MANAJEMEN PENGGUNA
            Route::get('/pengguna', [SuperAdminController::class, 'indexPengguna']);
            Route::get('/pengguna/{id}', [SuperAdminController::class, 'showPengguna']);
            Route::put('/pengguna/{id}', [SuperAdminController::class, 'updatePengguna']);
            Route::delete('/pengguna/{id}', [SuperAdminController::class, 'destroyPengguna']);


            // PROMOSI PENGGUNA MENJADI ADMIN
            Route::patch(
                '/pengguna/{id}/jadikan-admin',
                [SuperAdminController::class, 'jadikanAdmin']
            );

        });

});
