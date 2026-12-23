<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Postingan;
use App\Models\UpvotePostingan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PostinganController extends Controller
{
    // Menampilkan daftar postingan forum
    // Lengkap dengan jumlah upvote, komentar, dan status like pengguna
    public function index(Request $request)
    {
$userId = auth('sanctum')->id();
        $query = Postingan::with('penulis:id,nama')
            ->withCount(['upvotes', 'komentar'])
            ->withExists([
                'upvotes as sudah_di_upvote' => function ($query) use ($userId) {
                    $query->where('pengguna_id', $userId);
                }
            ])
            ->orderBy('dibuat_pada', 'desc');

        if ($request->has('jenis') && $request->jenis !== '') {
            $query->where('jenis', $request->jenis);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get()
        ]);
    }

    // Menampilkan detail postingan beserta komentar dan balasannya
    public function show(Request $request, $id)
    {
$userId = auth('sanctum')->id();
        $postingan = Postingan::with([
            'penulis:id,nama',
            'komentar.penulis:id,nama',
            'komentar.subKomentar.penulis:id,nama'
        ])
        ->withCount(['upvotes', 'komentar'])
        ->withExists([
            'upvotes as sudah_di_upvote' => function ($query) use ($userId) {
                $query->where('pengguna_id', $userId);
            }
        ])
        ->find($id);

        if (!$postingan) {
            return response()->json([
                'message' => 'Postingan tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $postingan
        ]);
    }

    // Membuat postingan baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'jenis' => 'required|in:aspirasi,live_update',
            'isi' => 'required|string',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'lokasi' => 'nullable|string|max:150',
            'anonim' => 'boolean',
            'aksi_id' => 'nullable|exists:aksi,id',
        ]);

        $pathFoto = null;

        if ($request->hasFile('foto')) {
            $pathFoto = $request->file('foto')->store(
                'postingan',
                'public'
            );
        }

        $postingan = Postingan::create([
            'pengguna_id' => $request->user()->id,
            'jenis' => $validated['jenis'],
            'aksi_id' => $validated['aksi_id'] ?? null,
            'isi' => $validated['isi'],
            'foto' => $pathFoto,
            'lokasi' => $validated['lokasi'] ?? null,
            'anonim' => $validated['anonim'] ?? false,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Postingan berhasil dibuat',
            'data' => $postingan
        ], 201);
    }

    // Toggle Upvote (like / unlike)
    public function toggleUpvote(Request $request, $id)
    {
        $postingan = Postingan::find($id);

        if (!$postingan) {
            return response()->json([
                'message' => 'Postingan tidak ditemukan'
            ], 404);
        }

        $userId = $request->user()->id;

        $existingUpvote = UpvotePostingan::where('postingan_id', $id)
            ->where('pengguna_id', $userId)
            ->first();

        if ($existingUpvote) {
            $existingUpvote->delete();

            $sudahDiUpvote = false;
        } else {
            UpvotePostingan::create([
                'postingan_id' => $id,
                'pengguna_id' => $userId,
            ]);

            $sudahDiUpvote = true;
        }

        $jumlahUpvote = UpvotePostingan::where(
            'postingan_id',
            $id
        )->count();

        return response()->json([
            'status' => 'success',
            'message' => $sudahDiUpvote
                ? 'Postingan berhasil di-upvote'
                : 'Upvote berhasil dibatalkan',
            'data' => [
                'postingan_id' => (int) $id,
                'sudah_di_upvote' => $sudahDiUpvote,
                'upvotes_count' => $jumlahUpvote
            ]
        ]);
    }

    // Menghapus postingan (Pemilik atau Admin)
    public function destroy(Request $request, $id)
    {
        $postingan = Postingan::find($id);

        if (!$postingan) {
            return response()->json([
                'message' => 'Postingan tidak ditemukan'
            ], 404);
        }

        $user = $request->user();

        if (
            $postingan->pengguna_id !== $user->id &&
            !in_array($user->peran, ['admin', 'super_admin'])
        ) {
            return response()->json([
                'message' => 'Akses ditolak.'
            ], 403);
        }

        if ($postingan->foto) {
            Storage::disk('public')->delete($postingan->foto);
        }

        $postingan->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Postingan berhasil dihapus'
        ]);
    }
}
