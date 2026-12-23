<?php

namespace App\Http\Controllers\Api;
;

use App\Http\Controllers\Controller;
use App\Models\BarometerKepuasan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BarometerController extends Controller
{
    // Mengambil Barometer bulan berjalan
    public function index(Request $request)
    {
        $sekarang = Carbon::now(config('app.timezone'));

        $bulan = $sekarang->month;
        $tahun = $sekarang->year;

        $hasil = BarometerKepuasan::where('periode_bulan', $bulan)
            ->where('periode_tahun', $tahun)
            ->select('penilaian', DB::raw('COUNT(*) as total'))
            ->groupBy('penilaian')
            ->pluck('total', 'penilaian');

        $total = (int) $hasil->sum();

        $pengguna = $request->user();

        $sudahMengisi = $pengguna
            ? BarometerKepuasan::where('pengguna_id', $pengguna->id)
                ->where('periode_bulan', $bulan)
                ->where('periode_tahun', $tahun)
                ->exists()
            : false;

        $jumlah = [
            'puas' => (int) ($hasil['puas'] ?? 0),
            'cukup' => (int) ($hasil['cukup'] ?? 0),
            'tidak_puas' => (int) ($hasil['tidak_puas'] ?? 0),
        ];

        $persentase = [];

        foreach ($jumlah as $key => $value) {
            $persentase[$key] = $total > 0
                ? round(($value / $total) * 100, 1)
                : 0;
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'periode' => [
                    'bulan' => $bulan,
                    'tahun' => $tahun,
                    'nama_bulan' => $sekarang->translatedFormat('F'),
                ],
                'sudah_mengisi' => $sudahMengisi,
                'hasil' => $jumlah,
                'persentase' => $persentase,
                'total_partisipasi' => $total,
            ],
        ]);
    }

    // Menyimpan penilaian warga
    public function store(Request $request)
    {
        $validated = $request->validate([
            'penilaian' => 'required|in:puas,cukup,tidak_puas',
        ]);

        $sekarang = Carbon::now(config('app.timezone'));

        $bulan = $sekarang->month;
        $tahun = $sekarang->year;

        $penggunaId = $request->user()->id;

        $sudahMengisi = BarometerKepuasan::where('pengguna_id', $penggunaId)
            ->where('periode_bulan', $bulan)
            ->where('periode_tahun', $tahun)
            ->exists();

        if ($sudahMengisi) {
            return response()->json([
                'status' => 'error',
                'message' => 'Anda sudah memberikan penilaian untuk bulan ini.',
            ], 422);
        }

        try {
            $barometer = BarometerKepuasan::create([
                'pengguna_id' => $penggunaId,
                'periode_bulan' => $bulan,
                'periode_tahun' => $tahun,
                'penilaian' => $validated['penilaian'],
            ]);
        } catch (\Illuminate\Database\QueryException $e) {
            // Perlindungan tambahan jika dua request masuk bersamaan
            return response()->json([
                'status' => 'error',
                'message' => 'Anda sudah memberikan penilaian untuk bulan ini.',
            ], 422);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Terima kasih! Penilaian Anda berhasil direkam.',
            'data' => $barometer,
        ], 201);
    }

    // Rekap Barometer untuk Admin dan Super Admin
    public function adminSummary()
    {
        $pengguna = request()->user();

        if (!$pengguna || !in_array($pengguna->peran, ['admin', 'super_admin'])) {
            return response()->json([
                'message' => 'Akses ditolak.',
            ], 403);
        }

        $sekarang = Carbon::now(config('app.timezone'));

        $awal = $sekarang->copy()
            ->startOfMonth()
            ->subMonths(11);

        $dataDatabase = BarometerKepuasan::where(function ($query) use ($awal, $sekarang) {
            $query->where('periode_tahun', '>', $awal->year)
                ->orWhere(function ($subQuery) use ($awal) {
                    $subQuery->where('periode_tahun', $awal->year)
                        ->where('periode_bulan', '>=', $awal->month);
                });
        })
        ->where(function ($query) use ($sekarang) {
            $query->where('periode_tahun', '<', $sekarang->year)
                ->orWhere(function ($subQuery) use ($sekarang) {
                    $subQuery->where('periode_tahun', $sekarang->year)
                        ->where('periode_bulan', '<=', $sekarang->month);
                });
        })
        ->select(
            'periode_bulan',
            'periode_tahun',
            'penilaian',
            DB::raw('COUNT(*) as total')
        )
        ->groupBy('periode_tahun', 'periode_bulan', 'penilaian')
        ->get();

        $riwayat = [];

        for ($i = 0; $i < 12; $i++) {
            $tanggal = $awal->copy()->addMonths($i);

            $bulan = $tanggal->month;
            $tahun = $tanggal->year;

            $baris = $dataDatabase->where('periode_bulan', $bulan)
                ->where('periode_tahun', $tahun);

            $puas = (int) $baris
                ->where('penilaian', 'puas')
                ->sum('total');

            $cukup = (int) $baris
                ->where('penilaian', 'cukup')
                ->sum('total');

            $tidakPuas = (int) $baris
                ->where('penilaian', 'tidak_puas')
                ->sum('total');

            $total = $puas + $cukup + $tidakPuas;

            $riwayat[] = [
                'bulan' => $bulan,
                'tahun' => $tahun,
                'nama_bulan' => $tanggal->translatedFormat('F'),
                'puas' => $puas,
                'cukup' => $cukup,
                'tidak_puas' => $tidakPuas,
                'total_partisipasi' => $total,
                'persentase' => [
                    'puas' => $total > 0 ? round(($puas / $total) * 100, 1) : 0,
                    'cukup' => $total > 0 ? round(($cukup / $total) * 100, 1) : 0,
                    'tidak_puas' => $total > 0 ? round(($tidakPuas / $total) * 100, 1) : 0,
                ],
            ];
        }

        return response()->json([
            'status' => 'success',
            'data' => [
                'periode_berjalan' => [
                    'bulan' => $sekarang->month,
                    'tahun' => $sekarang->year,
                    'nama_bulan' => $sekarang->translatedFormat('F'),
                ],
                'riwayat' => $riwayat,
            ],
        ]);
    }
}
