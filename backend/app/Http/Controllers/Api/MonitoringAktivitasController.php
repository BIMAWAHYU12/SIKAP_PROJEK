<?php

namespace App\Http\Controllers\Api;


use App\Http\Controllers\Controller;
use App\Models\LogAktivitas;
use Illuminate\Http\Request;

class MonitoringAktivitasController extends Controller
{
    /**
     * Menampilkan daftar aktivitas dengan filter dan pagination.
     */
    public function index(Request $request)
    {
        $query = LogAktivitas::query();

        // ======================================
        // PENCARIAN
        // Mendukung parameter q dan search
        // ======================================

        $search = $request->input('q', $request->input('search'));

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('aktivitas', 'like', "%{$search}%")
                    ->orWhere('detail', 'like', "%{$search}%");
            });
        }

        // ======================================
        // FILTER ROLE
        // ======================================

        if ($request->filled('role') && $request->role !== 'semua') {
            $query->where('role', $request->role);
        }

        // ======================================
        // FILTER KATEGORI
        // ======================================

        if ($request->filled('kategori') && $request->kategori !== 'semua') {
            $query->where('kategori', $request->kategori);
        }

        // ======================================
        // FILTER STATUS
        // ======================================

        if ($request->filled('status') && $request->status !== 'semua') {
            $query->where('status', $request->status);
        }

        // ======================================
        // FILTER TANGGAL
        // ======================================

        if ($request->filled('tanggal')) {
            $query->whereDate('dibuat_pada', $request->tanggal);
        }

        // ======================================
        // URUTKAN DAN PAGINATION
        // ======================================

        $aktivitas = $query
            ->orderByDesc('dibuat_pada')
            ->paginate(15)
            ->withQueryString();

        // ======================================
        // STATISTIK KESELURUHAN
        // ======================================

        $statistik = [
            'total' => LogAktivitas::count(),

            'hari_ini' => LogAktivitas::whereDate(
                'dibuat_pada',
                now()->toDateString()
            )->count(),

            'berhasil' => LogAktivitas::where(
                'status',
                'berhasil'
            )->count(),

            'gagal' => LogAktivitas::where(
                'status',
                'gagal'
            )->count(),
        ];

        // ======================================
        // RESPONSE
        // ======================================

        return response()->json([
            'message' => 'Data monitoring aktivitas berhasil diambil.',
            'data' => $aktivitas,
            'stats' => $statistik,
        ]);
    }

    /**
     * Menampilkan detail satu aktivitas.
     */
    public function show($id)
    {
        $aktivitas = LogAktivitas::findOrFail($id);

        return response()->json([
            'message' => 'Detail aktivitas berhasil diambil.',
            'data' => $aktivitas,
        ]);
    }
}
