<?php

namespace App\Http\Controllers;

use App\Models\Pengguna;
use App\Models\LogAktivitas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Throwable;

class AuthController extends Controller
{
    private function catatAman(
        Request $request,
        string $aktivitas,
        string $kategori,
        ?string $detail = null,
        string $status = 'berhasil',
        ?Pengguna $pengguna = null,
        ?string $email = null
    ): void {
        try {
            LogAktivitas::catat(
                $request,
                $aktivitas,
                $kategori,
                $detail,
                $status,
                $pengguna,
                $email
            );
        } catch (Throwable $e) {
            report($e);
        }
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:100',
            'email' => 'required|string|email|max:150|unique:pengguna,email',
            'kata_sandi' => 'required|string|min:6',
        ]);

        $pengguna = Pengguna::create([
            'nama' => $validated['nama'],
            'email' => $validated['email'],
            'kata_sandi' => Hash::make($validated['kata_sandi']),
            'peran' => 'user',
            'anonim_default' => false,
        ]);

        $this->catatAman(
            $request,
            'Membuat akun',
            'Autentikasi',
            'Pengguna berhasil melakukan registrasi.',
            'berhasil',
            $pengguna
        );

        $token = $pengguna->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Registrasi berhasil',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'data' => $pengguna,
        ], 201);
    }

    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|string|email',
            'kata_sandi' => 'required|string',
        ]);

        $pengguna = Pengguna::where('email', $validated['email'])->first();

        if (
            ! $pengguna ||
            ! Hash::check($validated['kata_sandi'], $pengguna->kata_sandi)
        ) {
            $this->catatAman(
                $request,
                'Login gagal',
                'Autentikasi',
                'Percobaan login gagal. Kredensial tidak sesuai.',
                'gagal',
                null,
                $validated['email']
            );

            throw ValidationException::withMessages([
                'email' => ['Kredensial atau kata sandi yang Anda masukkan salah.'],
            ]);
        }

        $this->catatAman(
            $request,
            'Login berhasil',
            'Autentikasi',
            'Pengguna berhasil masuk ke sistem.',
            'berhasil',
            $pengguna
        );

        $token = $pengguna->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'data' => $pengguna,
        ]);
    }

    public function logout(Request $request)
    {
        $pengguna = $request->user();

        $this->catatAman(
            $request,
            'Logout',
            'Autentikasi',
            'Pengguna keluar dari sistem.',
            'berhasil',
            $pengguna
        );

        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Berhasil logout',
        ]);
    }

    public function updatePrivacy(Request $request)
    {
        $validated = $request->validate([
            'anonim_default' => 'required|boolean',
        ]);

        $pengguna = $request->user();

        $pengguna->update([
            'anonim_default' => $validated['anonim_default'],
        ]);

        return response()->json([
            'message' => 'Pengaturan privasi berhasil diperbarui.',
            'data' => [
                'anonim_default' => (bool) $pengguna->anonim_default,
            ],
        ]);
    }

    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'kata_sandi_lama' => 'required|string',
            'kata_sandi_baru' => 'required|string|min:8|confirmed',
        ]);

        $pengguna = $request->user();

        if (! Hash::check($validated['kata_sandi_lama'], $pengguna->kata_sandi)) {
            throw ValidationException::withMessages([
                'kata_sandi_lama' => ['Kata sandi saat ini tidak sesuai.'],
            ]);
        }

        $pengguna->update([
            'kata_sandi' => Hash::make($validated['kata_sandi_baru']),
        ]);

        return response()->json([
            'message' => 'Kata sandi berhasil diperbarui.',
        ]);
    }
}
