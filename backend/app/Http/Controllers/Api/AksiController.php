<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Aksi;
use App\Models\RsvpAksi;
use Illuminate\Http\Request;

class AksiController extends Controller
{
    /**
     * Menampilkan daftar aksi beserta jumlah RSVP.
     */
    public function index(Request $request)
    {
        $query = Aksi::withCount('rsvp')
            ->orderBy('waktu_mulai', 'asc');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->get()
        ]);
    }

    /**
     * Menampilkan detail aksi beserta daftar peserta RSVP.
     */
    public function show($id)
    {
        $aksi = Aksi::with([
            'rsvp.pengguna:id,nama'
        ])->withCount('rsvp')->find($id);

        if (!$aksi) {
            return response()->json([
                'message' => 'Aksi tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $aksi
        ]);
    }

    /**
     * Membuat aksi baru (Khusus Admin/Super Admin).
     */
    public function store(Request $request)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json([
                'message' => 'Akses ditolak.'
            ], 403);
        }

        $validated = $request->validate([
            'judul' => 'required|string|max:200',
            'deskripsi' => 'required|string',

            // Gambar agenda, maksimal 5 MB
            'gambar' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',

            'waktu_mulai' => 'required|date',
            'rute' => 'required|string',

            // Daftar tuntutan
            'tuntutan' => 'required|array|min:1',
            'tuntutan.*' => 'required|string',

            'titik_kumpul' => 'required|string|max:150',

            // Link lokasi Google Maps
            'link_gmaps' => 'required|url|max:2000',

            // Daftar posko
            'posko' => 'required|array|min:1',
            'posko.*' => 'required|string',
        ]);

        // Upload gambar jika tersedia
        $gambar = null;

        if ($request->hasFile('gambar')) {
            $gambar = $request->file('gambar')->store('aksi', 'public');
        }

        $aksi = Aksi::create([
            'judul' => $validated['judul'],
            'deskripsi' => $validated['deskripsi'],
            'gambar' => $gambar,
            'waktu_mulai' => $validated['waktu_mulai'],
            'status' => 'akan_datang',
            'rute' => $validated['rute'],
            'tuntutan' => $validated['tuntutan'],
            'titik_kumpul' => $validated['titik_kumpul'],
            'link_gmaps' => $validated['link_gmaps'],
            'posko' => $validated['posko'],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Aksi berhasil dibuat',
            'data' => $aksi
        ], 201);
    }

    /**
     * RSVP / Ikut serta dalam aksi (Warga).
     */
    public function rsvp(Request $request, $id)
    {
        $aksi = Aksi::find($id);

        if (!$aksi) {
            return response()->json([
                'message' => 'Aksi tidak ditemukan'
            ], 404);
        }

        $userId = $request->user()->id;

        $existingRsvp = RsvpAksi::where('aksi_id', $id)
            ->where('pengguna_id', $userId)
            ->first();

        // Jika sudah RSVP, batalkan RSVP
        if ($existingRsvp) {
            $existingRsvp->delete();

            return response()->json([
                'status' => 'success',
                'message' => 'RSVP dibatalkan (Anda batal mengikuti aksi)'
            ]);
        }

        // Jika belum RSVP, buat RSVP baru
        RsvpAksi::create([
            'aksi_id' => $id,
            'pengguna_id' => $userId,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil melakukan RSVP pada aksi ini'
        ], 201);
    }

    /**
     * Mengubah status aksi (Khusus Admin/Super Admin).
     */
    public function updateStatus(Request $request, $id)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json([
                'message' => 'Akses ditolak.'
            ], 403);
        }

        $aksi = Aksi::find($id);

        if (!$aksi) {
            return response()->json([
                'message' => 'Aksi tidak ditemukan'
            ], 404);
        }

        $validated = $request->validate([
            'status' => 'required|in:akan_datang,berlangsung,selesai'
        ]);

        $aksi->update([
            'status' => $validated['status']
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Status aksi berhasil diperbarui',
            'data' => $aksi
        ]);
    }
}
