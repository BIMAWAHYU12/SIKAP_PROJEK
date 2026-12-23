<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pengguna;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class SuperAdminController extends Controller
{
    // ==========================================
    // MANAJEMEN ADMIN
    // ==========================================

    /**
     * Menampilkan seluruh akun admin.
     */
    public function index()
    {
        $admin = Pengguna::where('peran', 'admin')
            ->select('id', 'nama', 'email', 'peran', 'dibuat_pada')
            ->latest('dibuat_pada')
            ->get();

        return response()->json([
            'message' => 'Data admin berhasil diambil.',
            'data' => $admin,
        ]);
    }

    /**
     * Menambahkan akun admin baru.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:100',
            'email' => 'required|email|max:150|unique:pengguna,email',
            'kata_sandi' => 'required|string|min:8',
        ]);

        $admin = Pengguna::create([
            'nama' => $validated['nama'],
            'email' => $validated['email'],
            'kata_sandi' => Hash::make($validated['kata_sandi']),
            'peran' => 'admin',
            'anonim_default' => false,
        ]);

        return response()->json([
            'message' => 'Akun admin berhasil ditambahkan.',
            'data' => $admin->only([
                'id',
                'nama',
                'email',
                'peran',
                'dibuat_pada',
            ]),
        ], 201);
    }

    /**
     * Menampilkan detail admin.
     */
    public function show($id)
    {
        $admin = Pengguna::where('peran', 'admin')
            ->findOrFail($id);

        return response()->json([
            'message' => 'Detail admin berhasil diambil.',
            'data' => $admin->only([
                'id',
                'nama',
                'email',
                'peran',
                'dibuat_pada',
            ]),
        ]);
    }

    /**
     * Mengubah nama dan email admin.
     */
    public function update(Request $request, $id)
    {
        $admin = Pengguna::where('peran', 'admin')
            ->findOrFail($id);

        $validated = $request->validate([
            'nama' => 'required|string|max:100',
            'email' => [
                'required',
                'email',
                'max:150',
                Rule::unique('pengguna', 'email')->ignore($admin->id),
            ],
        ]);

        $admin->update([
            'nama' => $validated['nama'],
            'email' => $validated['email'],
        ]);

        return response()->json([
            'message' => 'Data admin berhasil diperbarui.',
            'data' => $admin->only([
                'id',
                'nama',
                'email',
                'peran',
                'dibuat_pada',
            ]),
        ]);
    }

    /**
     * Menghapus akun admin.
     */
    public function destroy($id)
    {
        $admin = Pengguna::where('peran', 'admin')
            ->findOrFail($id);

        $admin->tokens()->delete();
        $admin->delete();

        return response()->json([
            'message' => 'Akun admin berhasil dihapus.',
        ]);
    }


    // ==========================================
    // MANAJEMEN PENGGUNA
    // ==========================================

    /**
     * Menampilkan seluruh akun warga.
     */
    public function indexPengguna()
    {
        $pengguna = Pengguna::where('peran', 'user')
            ->select(
                'id',
                'nama',
                'email',
                'peran',
                'anonim_default',
                'dibuat_pada'
            )
            ->latest('dibuat_pada')
            ->get();

        return response()->json([
            'message' => 'Data pengguna berhasil diambil.',
            'data' => $pengguna,
        ]);
    }

    /**
     * Menampilkan detail pengguna.
     */
    public function showPengguna($id)
    {
        $pengguna = Pengguna::where('peran', 'user')
            ->findOrFail($id);

        return response()->json([
            'message' => 'Detail pengguna berhasil diambil.',
            'data' => $pengguna->only([
                'id',
                'nama',
                'email',
                'peran',
                'anonim_default',
                'dibuat_pada',
            ]),
        ]);
    }

    /**
     * Mengubah nama dan email pengguna.
     */
    public function updatePengguna(Request $request, $id)
    {
        $pengguna = Pengguna::where('peran', 'user')
            ->findOrFail($id);

        $validated = $request->validate([
            'nama' => 'required|string|max:100',
            'email' => [
                'required',
                'email',
                'max:150',
                Rule::unique('pengguna', 'email')->ignore($pengguna->id),
            ],
        ]);

        $pengguna->update([
            'nama' => $validated['nama'],
            'email' => $validated['email'],
        ]);

        return response()->json([
            'message' => 'Data pengguna berhasil diperbarui.',
            'data' => $pengguna->only([
                'id',
                'nama',
                'email',
                'peran',
                'anonim_default',
                'dibuat_pada',
            ]),
        ]);
    }

    /**
     * Mempromosikan warga menjadi administrator.
     */
    public function jadikanAdmin($id)
    {
        $pengguna = Pengguna::where('peran', 'user')
            ->findOrFail($id);

        $pengguna->update([
            'peran' => 'admin',
        ]);

        return response()->json([
            'message' => 'Pengguna berhasil dipromosikan menjadi Administrator.',
            'data' => $pengguna->only([
                'id',
                'nama',
                'email',
                'peran',
                'dibuat_pada',
            ]),
        ]);
    }

    /**
     * Menghapus akun pengguna.
     */
    public function destroyPengguna($id)
    {
        $pengguna = Pengguna::where('peran', 'user')
            ->findOrFail($id);

        $pengguna->tokens()->delete();
        $pengguna->delete();

        return response()->json([
            'message' => 'Akun pengguna berhasil dihapus.',
        ]);
    }
}
