<?php

namespace Database\Seeders;

use App\Models\Pengguna;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PenggunaSeeder extends Seeder
{
    public function run(): void
    {
        $akun = [
            [
                'nama' => 'Super Admin SIKAP',
                'email' => 'superadmin@sikap.id',
                'kata_sandi' => Hash::make('password123'),
                'peran' => 'super_admin',
                'anonim_default' => false,
            ],
            [
                'nama' => 'Admin SIKAP',
                'email' => 'admin@sikap.id',
                'kata_sandi' => Hash::make('password123'),
                'peran' => 'admin',
                'anonim_default' => false,
            ],
            [
                'nama' => 'Bima Warga',
                'email' => 'user@sikap.id',
                'kata_sandi' => Hash::make('password123'),
                'peran' => 'user',
                'anonim_default' => false,
            ],
        ];

        foreach ($akun as $data) {
            Pengguna::updateOrCreate(
                ['email' => $data['email']],
                $data
            );
        }
    }
}