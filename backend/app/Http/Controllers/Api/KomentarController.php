<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Komentar;
use App\Models\Postingan;
use Illuminate\Http\Request;

class KomentarController extends Controller
{
    // Menambahkan komentar pada suatu postingan (mendukung balasan komentar/nested via induk_id)
    public function store(Request $request, $postId)
    {
        $postingan = Postingan::find($postId);
        if (!$postingan) {
            return response()->json(['message' => 'Postingan tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'isi' => 'required|string',
            'induk_id' => 'nullable|exists:komentar,id',
        ]);

        $komentar = Komentar::create([
            'postingan_id' => $postId,
            'pengguna_id' => $request->user()->id,
            'induk_id' => $validated['induk_id'] ?? null,
            'isi' => $validated['isi'],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Komentar berhasil ditambahkan',
            'data' => $komentar
        ], 201);
    }

    // Menghapus komentar
    public function destroy(Request $request, $id)
    {
        $komentar = Komentar::find($id);
        if (!$komentar) {
            return response()->json(['message' => 'Komentar tidak ditemukan'], 404);
        }

        $user = $request->user();
        if ($komentar->pengguna_id !== $user->id && !in_array($user->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $komentar->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Komentar berhasil dihapus'
        ]);
    }
}