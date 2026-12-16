<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Konten;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class KontenController extends Controller
{
    public function index(Request $request)
    {
        $query = Konten::with('penulis:id,nama')
            ->orderBy('dibuat_pada', 'desc');

        if ($request->filled('jenis')) {
            $query->where('jenis', $request->jenis);
        }

        if ($request->filled('kategori')) {
            $query->where('kategori', $request->kategori);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get(),
        ]);
    }

    public function show($id)
    {
        $konten = Konten::with('penulis:id,nama')->find($id);

        if (!$konten) {
            return response()->json([
                'message' => 'Konten tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $konten,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'jenis' => [
                'required',
                Rule::in(['berita', 'gambar', 'banner']),
            ],
            'judul' => 'required|string|max:200',
            'isi' => 'nullable|string',
            'gambar' => [
                'nullable',
                'required_if:jenis,gambar,banner',
                'image',
                'mimes:jpeg,png,jpg,webp',
                'max:2048',
            ],
            'kategori' => [
                'nullable',
                Rule::in([
                    'pendidikan',
                    'hukum',
                    'lingkungan',
                    'ekonomi',
                    'fasilitas_umum',
                ]),
            ],
        ]);

        $pathGambar = null;

        if ($request->hasFile('gambar')) {
            $pathGambar = $request->file('gambar')
                ->store('konten', 'public');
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
            'message' => 'Publikasi berhasil dibuat.',
            'data' => $konten->load('penulis:id,nama'),
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $konten = Konten::find($id);

        if (!$konten) {
            return response()->json([
                'message' => 'Konten tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'jenis' => [
                'sometimes',
                'required',
                Rule::in(['berita', 'gambar', 'banner']),
            ],
            'judul' => 'sometimes|required|string|max:200',
            'isi' => 'nullable|string',
            'gambar' => [
                'nullable',
                'image',
                'mimes:jpeg,png,jpg,webp',
                'max:2048',
            ],
            'kategori' => [
                'nullable',
                Rule::in([
                    'pendidikan',
                    'hukum',
                    'lingkungan',
                    'ekonomi',
                    'fasilitas_umum',
                ]),
            ],
        ]);

        $jenisBaru = $validated['jenis'] ?? $konten->jenis;

        if (
            in_array($jenisBaru, ['gambar', 'banner']) &&
            !$request->hasFile('gambar') &&
            !$konten->gambar
        ) {
            return response()->json([
                'message' => 'Gambar wajib tersedia untuk jenis publikasi ini.',
            ], 422);
        }

        if ($request->hasFile('gambar')) {
            if ($konten->gambar) {
                Storage::disk('public')->delete($konten->gambar);
            }

            $validated['gambar'] = $request->file('gambar')
                ->store('konten', 'public');
        }

        $konten->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Publikasi berhasil diperbarui.',
            'data' => $konten->fresh()->load('penulis:id,nama'),
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $konten = Konten::find($id);

        if (!$konten) {
            return response()->json([
                'message' => 'Konten tidak ditemukan.',
            ], 404);
        }

        if ($konten->gambar) {
            Storage::disk('public')->delete($konten->gambar);
        }

        $konten->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Publikasi berhasil dihapus.',
        ]);
    }
}
