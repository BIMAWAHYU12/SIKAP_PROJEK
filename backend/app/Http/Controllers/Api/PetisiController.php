<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Petisi;
use App\Models\TandaTanganPetisi;
use Illuminate\Http\Request;

class PetisiController extends Controller
{
    // Menampilkan semua petisi beserta jumlah total tanda tangan saat ini
    public function index(Request $request)
    {
        $query = Petisi::withCount('tandaTangan')->orderBy('dibuat_pada', 'desc');

        if ($request->has('kategori') && $request->kategori !== '') {
            $query->where('kategori', $request->kategori);
        }

        if ($request->has('status') && $request->status !== '') {
            $query->where('status', $request->status);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get()
        ]);
    }

    // Detail petisi dan daftar orang yang menandatangani
    public function show($id)
    {
        $petisi = Petisi::with(['tandaTangan.pengguna:id,nama'])->withCount('tandaTangan')->find($id);

        if (!$petisi) {
            return response()->json(['message' => 'Petisi tidak ditemukan'], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $petisi
        ]);
    }

    // Membuat petisi baru (Bisa oleh warga atau admin)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:200',
            'deskripsi' => 'required|string',
            'kategori' => 'required|in:pendidikan,hukum,lingkungan,ekonomi,fasilitas_umum',
            'target_tanda_tangan' => 'required|integer|min:1',
        ]);

        $petisi = Petisi::create([
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'],
            'kategori' => $validated['kategori'],
            'target_tanda_tangan' => $validated['target_tanda_tangan'],
            'status' => 'pengumpulan',
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Petisi berhasil dibuat',
            'data' => $petisi
        ], 201);
    }

    // Aksi warga menandatangani petisi (1 user hanya bisa 1x per petisi)
    public function tandaTangani(Request $request, $id)
    {
        $petisi = Petisi::find($id);
        if (!$petisi) {
            return response()->json(['message' => 'Petisi tidak ditemukan'], 404);
        }

        $userId = $request->user()->id;

        // Cek apakah sudah pernah tanda tangan
        $sudahTandaTangan = TandaTanganPetisi::where('petisi_id', $id)
            ->where('pengguna_id', $userId)
            ->first();

        if ($sudahTandaTangan) {
            return response()->json(['message' => 'Anda sudah menandatangani petisi ini.'], 400);
        }

        $validated = $request->validate([
            'anonim' => 'boolean'
        ]);

        $tandaTangan = TandaTanganPetisi::create([
            'petisi_id' => $id,
            'pengguna_id' => $userId,
            'anonim' => $validated['anonim'] ?? false,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil menandatangani petisi',
            'data' => $tandaTangan
        ], 201);
    }

    // Mengubah status petisi (Khusus Admin/Super Admin)
    public function updateStatus(Request $request, $id)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $petisi = Petisi::find($id);
        if (!$petisi) {
            return response()->json(['message' => 'Petisi tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'status' => 'required|in:pengumpulan,terkirim,diterima,ditolak'
        ]);

        $petisi->update(['status' => $validated['status']]);

        return response()->json([
            'status' => 'success',
            'message' => 'Status petisi berhasil diperbarui',
            'data' => $petisi
        ]);
    }
}