
import { useState } from 'react';
import {
    UserRound,
    Mail,
    ShieldCheck,
    LockKeyhole,
    Bell,
    Save,
    Eye,
    EyeOff,
    KeyRound,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';

export default function AkunSuperAdmin() {
    const { user } = useAuth();

    const [profil, setProfil] = useState({
        nama: user?.nama || 'Super Administrator',
        email: user?.email || 'superadmin@sikap.id',
    });

    const [password, setPassword] = useState({
        lama: '',
        baru: '',
        konfirmasi: '',
    });

    const [notifikasi, setNotifikasi] = useState({
        aktivitasSistem: true,
        laporanMasuk: true,
        keamananAkun: true,
        pembaruanSistem: false,
    });

    const [showPassword, setShowPassword] = useState({
        lama: false,
        baru: false,
        konfirmasi: false,
    });

    const [pesan, setPesan] = useState('');
    const [jenisPesan, setJenisPesan] = useState('success');

    const tampilkanPesan = (teks, jenis = 'success') => {
        setPesan(teks);
        setJenisPesan(jenis);

        setTimeout(() => {
            setPesan('');
        }, 3000);
    };

    const handleProfilChange = (e) => {
        const { name, value } = e.target;

        setProfil((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSimpanProfil = (e) => {
        e.preventDefault();

        if (!profil.nama.trim() || !profil.email.trim()) {
            tampilkanPesan('Nama dan email wajib diisi.', 'error');
            return;
        }

        tampilkanPesan(
            'Perubahan profil berhasil disimulasikan.'
        );
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPassword((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleGantiPassword = (e) => {
        e.preventDefault();

        if (!password.lama || !password.baru || !password.konfirmasi) {
            tampilkanPesan('Lengkapi semua kolom kata sandi.', 'error');
            return;
        }

        if (password.baru.length < 8) {
            tampilkanPesan(
                'Kata sandi baru minimal 8 karakter.',
                'error'
            );
            return;
        }

        if (password.baru !== password.konfirmasi) {
            tampilkanPesan(
                'Konfirmasi kata sandi tidak cocok.',
                'error'
            );
            return;
        }

        setPassword({
            lama: '',
            baru: '',
            konfirmasi: '',
        });

        tampilkanPesan(
            'Perubahan kata sandi berhasil disimulasikan.'
        );
    };

    const handleNotifikasi = (key) => {
        setNotifikasi((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const togglePassword = (key) => {
        setShowPassword((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const inputPassword = (label, name, placeholder) => (
        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <div className="relative">
                <input
                    type={showPassword[name] ? 'text' : 'password'}
                    name={name}
                    value={password[name]}
                    onChange={handlePasswordChange}
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                    type="button"
                    onClick={() => togglePassword(name)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                    {showPassword[name] ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>
        </div>
    );

    const daftarNotifikasi = [
        {
            key: 'aktivitasSistem',
            judul: 'Aktivitas Sistem',
            deskripsi: 'Pemberitahuan aktivitas penting dalam sistem.',
        },
        {
            key: 'laporanMasuk',
            judul: 'Laporan Masuk',
            deskripsi: 'Notifikasi ketika terdapat laporan baru dari pengguna.',
        },
        {
            key: 'keamananAkun',
            judul: 'Keamanan Akun',
            deskripsi: 'Peringatan ketika terjadi aktivitas mencurigakan.',
        },
        {
            key: 'pembaruanSistem',
            judul: 'Pembaruan Sistem',
            deskripsi: 'Informasi pembaruan dan pemeliharaan sistem.',
        },
    ];

    return (
        <DashboardLayout
            title="Akun Saya"
            subtitle="Kelola informasi profil dan keamanan akun Super Admin"
        >
            <div className="space-y-6">

                {pesan && (
                    <div
                        className={`flex items-center gap-3 rounded-xl border p-4 ${
                            jenisPesan === 'success'
                                ? 'border-green-200 bg-green-50 text-green-700'
                                : 'border-red-200 bg-red-50 text-red-700'
                        }`}
                    >
                        {jenisPesan === 'success' ? (
                            <CheckCircle2 size={20} />
                        ) : (
                            <AlertCircle size={20} />
                        )}

                        <p className="text-sm font-medium">{pesan}</p>
                    </div>
                )}

                {/* PROFIL */}
                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                                <UserRound size={22} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-800">
                                    Informasi Profil
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Informasi dasar akun administrator.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSimpanProfil} className="p-5 sm:p-6">
                        <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
                                {profil.nama?.charAt(0)?.toUpperCase() || 'S'}
                            </div>

                            <div className="text-center sm:text-left">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {profil.nama}
                                </h3>

                                <div className="mt-1 flex items-center justify-center gap-1.5 text-sm text-blue-700 sm:justify-start">
                                    <ShieldCheck size={16} />
                                    Super Administrator
                                </div>

                                <p className="mt-1 text-xs text-gray-400">
                                    Hak akses tertinggi sistem SIKAP
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Nama Lengkap
                                </label>

                                <div className="relative">
                                    <UserRound
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        name="nama"
                                        value={profil.nama}
                                        onChange={handleProfilChange}
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        placeholder="Masukkan nama lengkap"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Alamat Email
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        value={profil.email}
                                        onChange={handleProfilChange}
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        placeholder="Masukkan email"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800"
                            >
                                <Save size={17} />
                                Simpan Profil
                            </button>
                        </div>
                    </form>
                </section>

                {/* KEAMANAN */}
                <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                                <LockKeyhole size={22} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-800">
                                    Keamanan Akun
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Perbarui kata sandi untuk menjaga keamanan akun.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleGantiPassword}
                        className="space-y-5 p-5 sm:p-6"
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            {inputPassword(
                                'Kata Sandi Saat Ini',
                                'lama',
                                'Masukkan kata sandi saat ini'
                            )}

                            {inputPassword(
                                'Kata Sandi Baru',
                                'baru',
                                'Minimal 8 karakter'
                            )}

                            {inputPassword(
                                'Konfirmasi Kata Sandi Baru',
                                'konfirmasi',
                                'Ulangi kata sandi baru'
                            )}
                        </div>

                        <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                            <KeyRound size={18} className="mt-0.5 shrink-0" />
                            <p>
                                Gunakan kata sandi minimal 8 karakter
                                dengan kombinasi huruf dan angka.
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800"
                            >
                                <LockKeyhole size={17} />
                                Ubah Kata Sandi
                            </button>
                        </div>
                    </form>
                </section>

                {/* NOTIFIKASI */}
                <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                                <Bell size={22} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-800">
                                    Preferensi Notifikasi
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Atur pemberitahuan yang ingin diterima.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="divide-y divide-gray-100 px-5 sm:px-6">
                        {daftarNotifikasi.map((item) => (
                            <div
                                key={item.key}
                                className="flex items-center justify-between gap-4 py-5"
                            >
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        {item.judul}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {item.deskripsi}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleNotifikasi(item.key)}
                                    aria-pressed={notifikasi[item.key]}
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                                        notifikasi[item.key]
                                            ? 'bg-blue-700'
                                            : 'bg-gray-300'
                                    }`}
                                >
                                    <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                                            notifikasi[item.key]
                                                ? 'left-6'
                                                : 'left-1'
                                        }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end border-t border-gray-100 p-5 sm:px-6">
                        <button
                            type="button"
                            onClick={() =>
                                tampilkanPesan(
                                    'Preferensi notifikasi berhasil disimulasikan.'
                                )
                            }
                            className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800"
                        >
                            <Save size={17} />
                            Simpan Preferensi
                        </button>
                    </div>
                </section>

                {/* INFORMASI AKUN */}
                <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <ShieldCheck
                            size={22}
                            className="mt-0.5 shrink-0 text-blue-700"
                        />

                        <div>
                            <h3 className="font-semibold text-blue-900">
                                Perlindungan Akun Super Admin
                            </h3>

                            <p className="mt-1 text-sm leading-relaxed text-blue-800">
                                Akun Super Admin memiliki hak akses tertinggi
                                untuk mengelola sistem SIKAP. Pastikan informasi
                                login tidak dibagikan kepada pihak lain dan
                                gunakan kata sandi yang kuat.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </DashboardLayout>
    );
}
