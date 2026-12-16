<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Laporan;
use App\Models\Postingan;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    // Menampilkan daftar laporan postingan (Khusus Admin/Super Admin untuk moderasi)
    public function index(Request $request)
    {
        if (!in_array($request->user()->peran, ['admin', 'super_admin'])) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        $laporan = Laporan::with([
            'pelapor:id,nama',
            'postingan.penulis:id,nama'
        ])
        ->orderBy('dibuat_pada', 'desc')
        ->get();

        return response()->json([
            'status' => 'success',
            'data' => $laporan
        ]);
    }

    // Melaporkan postingan forum (Warga)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'postingan_id' => 'required|exists:postingan,id',
            'alasan' => 'required|string|max:255',
        ]);

        $laporan = Laporan::create([
            'pelapor_id' => $request->user()->id,
            'postingan_id' => $validated['postingan_id'],
            'alasan' => $validated['alasan'],
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Laporan berhasil dikirim ke admin untuk ditinjau',
            'data' => $laporan
        ], 201);
    }
}