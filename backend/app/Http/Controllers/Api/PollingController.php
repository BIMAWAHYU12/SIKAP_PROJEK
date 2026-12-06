<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Polling;
use App\Models\SuaraPolling;
use Illuminate\Http\Request;

class PollingController extends Controller
{
    // Menampilkan daftar polling beserta jumlah total suara masuk
    public function index(Request $request)
    {
        $query = Polling::withCount('suara')->orderBy('dibuat_pada', 'desc');

        if ($request->has('jenis') && $request->jenis !== '') {
            $query->where('jenis', $request->jenis);
        }

        if ($request->has('status') && $request->status !== '') {
            $query->where('status_tindak_lanjut', $request->status);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get()
        ]);
    }

    // Menampilkan detail polling beserta statistik hasil perolehan tiap opsi
    public function show($id)
    {
        $polling = Polling::withCount('suara')->find($id);

        if (!$polling) {
            return response()->json(['message' => 'Polling tidak ditemukan'], 404);
        }

        // Hitung jumlah suara untuk setiap opsi
        $hasilSuara = SuaraPolling::where('polling_id', $id)
            ->select('pilihan', \DB::raw('count(*) as total'))
            ->groupBy('pilihan')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'polling' => $polling,
                'hasil_suara' => $hasilSuara
            ]
        ]);
    }

    // Membuat polling baru (Khusus Admin/Super Admin)
    public function store(Request $request)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak. Hanya admin yang dapat membuat polling.'], 403);
        }

        $validated = $request->validate([
            'jenis' => 'required|in:bulanan,tematik',
            'pertanyaan' => 'required|string|max:255',
            'opsi' => 'required|array|min:2', // Minimal 2 pilihan opsi
            'kategori' => 'nullable|in:pendidikan,hukum,lingkungan,ekonomi,fasilitas_umum',
            'berakhir_pada' => 'required|date',
        ]);

        $polling = Polling::create([
            'jenis' => $validated['jenis'],
            'pertanyaan' => $validated['pertanyaan'],
            'opsi' => $validated['opsi'], // Otomatis disimpan sebagai JSON oleh model
            'kategori' => $validated['kategori'] ?? null,
            'berakhir_pada' => $validated['berakhir_pada'],
            'status_tindak_lanjut' => 'berjalan',
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Polling berhasil dibuat',
            'data' => $polling
        ], 201);
    }

    // Warga memberikan suara (vote) pada polling
    public function vote(Request $request, $id)
    {
        $polling = Polling::find($id);
        if (!$polling) {
            return response()->json(['message' => 'Polling tidak ditemukan'], 404);
        }

        // Cek apakah masa berlaku polling sudah habis
        if (now()->greaterThan($polling->berakhir_pada)) {
            return response()->json(['message' => 'Maaf, masa waktu polling ini sudah berakhir.'], 400);
        }

        $userId = $request->user()->id;

        // Cek apakah user sudah pernah memilih
        $sudahMemilih = SuaraPolling::where('polling_id', $id)
            ->where('pengguna_id', $userId)
            ->first();

        if ($sudahMemilih) {
            return response()->json(['message' => 'Anda sudah memberikan suara pada polling ini.'], 400);
        }

        $validated = $request->validate([
            'pilihan' => 'required|string|max:100',
            'sektor_keluhan' => 'nullable|in:pendidikan,hukum,lingkungan,ekonomi,fasilitas_umum'
        ]);

        // Pastikan pilihan yang dimasukkan ada di dalam daftar opsi JSON polling
        if (!in_array($validated['pilihan'], $polling->opsi)) {
            return response()->json(['message' => 'Pilihan opsi tidak valid.'], 422);
        }

        $suara = SuaraPolling::create([
            'polling_id' => $id,
            'pengguna_id' => $userId,
            'pilihan' => $validated['pilihan'],
            'sektor_keluhan' => $validated['sektor_keluhan'] ?? null,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Suara Anda berhasil direkam',
            'data' => $suara
        ], 201);
    }

    // Mengubah status tindak lanjut polling (Khusus Admin/Super Admin)
    public function updateStatus(Request $request, $id)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $polling = Polling::find($id);
        if (!$polling) {
            return response()->json(['message' => 'Polling tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'status_tindak_lanjut' => 'required|in:berjalan,diadopsi,stagnan'
        ]);

        $polling->update(['status_tindak_lanjut' => $validated['status_tindak_lanjut']]);

        return response()->json([
            'status' => 'success',
            'message' => 'Status tindak lanjut polling berhasil diperbarui',
            'data' => $polling
        ]);
    }
}