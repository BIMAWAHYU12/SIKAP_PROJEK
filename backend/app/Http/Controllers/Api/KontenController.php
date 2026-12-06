<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Konten;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class KontenController extends Controller
{
    // Menampilkan semua konten (bisa difilter berdasarkan ?jenis=berita atau ?kategori=pendidikan)
    public function index(Request $request)
    {
        $query = Konten::with('penulis:id,nama')->orderBy('dibuat_pada', 'desc');

        if ($request->has('jenis') && $request->jenis !== '') {
            $query->where('jenis', $request->jenis);
        }

        if ($request->has('kategori') && $request->kategori !== '') {
            $query->where('kategori', $request->kategori);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get()
        ]);
    }

    // Menampilkan detail satu konten
    public function show($id)
    {
        $konten = Konten::with('penulis:id,nama')->find($id);

        if (!$konten) {
            return response()->json(['message' => 'Konten tidak ditemukan'], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $konten
        ]);
    }

    // Membuat konten baru (Khusus Admin & Super Admin)
    public function store(Request $request)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak. Hanya admin yang dapat membuat konten.'], 403);
        }

        $validated = $request->validate([
            'jenis' => 'required|in:berita,banner',
            'judul' => 'required|string|max:200',
            'isi' => 'nullable|string',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'kategori' => 'nullable|in:pendidikan,hukum,lingkungan,ekonomi,fasilitas_umum',
        ]);

        $pathGambar = null;
        if ($request->hasFile('gambar')) {
            $pathGambar = $request->file('gambar')->store('konten', 'public');
        }

        $konten = Konten::create([
            'jenis' => $validated['jenis'],
            'judul' => $validated['judul'],
            'isi' => $validated['isi'] ?? null,
            'gambar' => $pathGambar,
            'kategori' => $validated['kategori'] ?? null,
            'penulis_id' => $request->user()->id,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Konten berhasil dibuat',
            'data' => $konten
        ], 201);
    }

    // Mengubah konten (Khusus Admin & Super Admin)
    public function update(Request $request, $id)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $konten = Konten::find($id);
        if (!$konten) {
            return response()->json(['message' => 'Konten tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'jenis' => 'sometimes|required|in:berita,banner',
            'judul' => 'sometimes|required|string|max:200',
            'isi' => 'nullable|string',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'kategori' => 'nullable|in:pendidikan,hukum,lingkungan,ekonomi,fasilitas_umum',
        ]);

        if ($request->hasFile('gambar')) {
            if ($konten->gambar) {
                Storage::disk('public')->delete($konten->gambar);
            }
            $validated['gambar'] = $request->file('gambar')->store('konten', 'public');
        }

        $konten->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Konten berhasil diperbarui',
            'data' => $konten
        ]);
    }

    // Menghapus konten (Khusus Admin & Super Admin)
    public function destroy(Request $request, $id)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $konten = Konten::find($id);
        if (!$konten) {
            return response()->json(['message' => 'Konten tidak ditemukan'], 404);
        }

        if ($konten->gambar) {
            Storage::disk('public')->delete($konten->gambar);
        }

        $konten->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Konten berhasil dihapus'
        ]);
    }
}