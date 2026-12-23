<?php

namespace App\Http\Middleware;


use App\Models\LogAktivitas;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

class LogAktivitasMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // Hanya catat request yang mengubah data.
        if (! in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'])) {
            return $next($request);
        }

        // Jangan mencatat login di sini karena login publik
        // ditangani langsung oleh AuthController.
        if (in_array($request->path(), ['api/login', 'api/register'])) {
            return $next($request);
        }

        try {
            $response = $next($request);

            $this->catat(
                $request,
                $response->getStatusCode() < 400 ? 'berhasil' : 'gagal'
            );

            return $response;
        } catch (Throwable $exception) {
            $this->catat($request, 'gagal');

            throw $exception;
        }
    }

    private function catat(Request $request, string $status): void
    {
        try {
            $pengguna = $request->user();

            [$aktivitas, $kategori] = $this->identifikasi(
                $request->method(),
                $request->path()
            );

            LogAktivitas::create([
                'pengguna_id' => $pengguna?->id,
                'nama' => $pengguna?->nama,
                'email' => $pengguna?->email,
                'role' => $pengguna?->peran,
                'aktivitas' => $aktivitas,
                'kategori' => $kategori,
                'detail' => $request->method() . ' ' . $request->path(),
                'status' => $status,
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);
        } catch (Throwable $exception) {
            // Kegagalan pencatatan tidak boleh menggagalkan
            // proses utama aplikasi.
            report($exception);
        }
    }

    private function identifikasi(string $method, string $path): array
    {
        $path = strtolower($path);

        if (str_contains($path, 'logout')) {
            return ['Logout', 'Autentikasi'];
        }

        if (str_contains($path, 'kata-sandi')) {
            return ['Mengubah kata sandi', 'Akun'];
        }

        if (str_contains($path, 'privasi')) {
            return ['Mengubah pengaturan privasi', 'Akun'];
        }

        if (str_contains($path, 'konten')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'informasi'),
                'Informasi',
            ];
        }

        if (str_contains($path, 'postingan') || str_contains($path, 'komentar')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'postingan atau komentar'),
                'Moderasi',
            ];
        }

        if (str_contains($path, 'petisi')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'petisi'),
                'Partisipasi',
            ];
        }

        if (str_contains($path, 'polling')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'polling'),
                'Partisipasi',
            ];
        }

        if (str_contains($path, 'aksi')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'kegiatan'),
                'Panggung Aksi',
            ];
        }

        if (str_contains($path, 'laporan')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'laporan'),
                'Laporan',
            ];
        }

        if (str_contains($path, 'super-admin/admin') ||
            str_contains($path, 'super-admin/pengguna')) {
            return [
                $this->aksiBerdasarkanMethod($method, 'akun pengguna'),
                'Manajemen Pengguna',
            ];
        }

        return [
            'Melakukan perubahan data',
            'Sistem',
        ];
    }

    private function aksiBerdasarkanMethod(string $method, string $target): string
    {
        return match ($method) {
            'POST' => "Menambahkan atau membuat {$target}",
            'PUT', 'PATCH' => "Memperbarui {$target}",
            'DELETE' => "Menghapus {$target}",
            default => 'Melakukan aktivitas sistem',
        };
    }
}
