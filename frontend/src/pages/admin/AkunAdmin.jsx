
import React, { useState } from 'react';
import {
    UserRound,
    ShieldCheck,
    Bell,
    LockKeyhole,
    Activity,
    Save,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

export default function AkunAdmin() {
    const { user } = useAuth();

    const [notifikasi, setNotifikasi] = useState({
        laporanWarga: true,
        aktivitasSistem: true,
        informasiBaru: false,
    });

    const [password, setPassword] = useState({
        lama: '',
        baru: '',
        konfirmasi: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loadingPassword, setLoadingPassword] = useState(false);
    const [pesan, setPesan] = useState({
        tipe: '',
        teks: '',
    });

    const aktivitas = [
        {
            judul: 'Mengelola informasi resmi',
            deskripsi: 'Memperbarui konten informasi publik',
            waktu: 'Hari ini',
        },
        {
            judul: 'Moderasi media sosial',
            deskripsi: 'Meninjau laporan postingan warga',
            waktu: 'Kemarin',
        },
        {
            judul: 'Mengelola panggung aksi',
            deskripsi: 'Memperbarui agenda kegiatan publik',
            waktu: '2 hari lalu',
        },
    ];

    const handlePassword = async (e) => {
        e.preventDefault();

        setPesan({
            tipe: '',
            teks: '',
        });

        if (!password.lama || !password.baru || !password.konfirmasi) {
            setPesan({
                tipe: 'error',
                teks: 'Semua kolom kata sandi wajib diisi.',
            });
            return;
        }

        if (password.baru.length < 8) {
            setPesan({
                tipe: 'error',
                teks: 'Kata sandi baru minimal 8 karakter.',
            });
            return;
        }

        if (password.baru !== password.konfirmasi) {
            setPesan({
                tipe: 'error',
                teks: 'Konfirmasi kata sandi tidak cocok.',
            });
            return;
        }

        if (password.lama === password.baru) {
            setPesan({
                tipe: 'error',
                teks: 'Kata sandi baru harus berbeda dari kata sandi lama.',
            });
            return;
        }

        setLoadingPassword(true);

        try {
            const response = await api.put('/akun/kata-sandi', {
                kata_sandi_lama: password.lama,
                kata_sandi_baru: password.baru,
                kata_sandi_baru_confirmation: password.konfirmasi,
            });

            setPesan({
                tipe: 'success',
                teks: response.data.message || 'Kata sandi berhasil diperbarui.',
            });

            setPassword({
                lama: '',
                baru: '',
                konfirmasi: '',
            });
        } catch (error) {
            const errors = error.response?.data?.errors;

            let errorMessage =
                error.response?.data?.message ||
                'Gagal memperbarui kata sandi. Silakan coba lagi.';

            if (errors?.kata_sandi_lama) {
                errorMessage = errors.kata_sandi_lama[0];
            } else if (errors?.kata_sandi_baru) {
                errorMessage = errors.kata_sandi_baru[0];
            }

            setPesan({
                tipe: 'error',
                teks: errorMessage,
            });
        } finally {
            setLoadingPassword(false);
        }
    };

    const toggleNotifikasi = (key) => {
        setNotifikasi((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const daftarNotifikasi = [
        {
            key: 'laporanWarga',
            title: 'Laporan Warga',
            desc: 'Pemberitahuan ketika terdapat laporan baru.',
        },
        {
            key: 'aktivitasSistem',
            title: 'Aktivitas Sistem',
            desc: 'Pemberitahuan terkait aktivitas administrasi.',
        },
        {
            key: 'informasiBaru',
            title: 'Informasi Baru',
            desc: 'Pemberitahuan ketika ada informasi baru.',
        },
    ];

    const daftarPassword = [
        { key: 'lama', label: 'Kata Sandi Lama' },
        { key: 'baru', label: 'Kata Sandi Baru' },
        { key: 'konfirmasi', label: 'Konfirmasi Kata Sandi' },
    ];

    return (
        <DashboardLayout
            title="Akun Admin"
            subtitle="Kelola informasi akun dan preferensi administrator"
        >
            <div className="space-y-6">

                {/* INFORMASI PROFIL */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                            <UserRound size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-800">
                                Informasi Profil
                            </h2>
                            <p className="text-sm text-slate-500">
                                Informasi akun administrator SIKAP
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
                            {user?.nama?.charAt(0)?.toUpperCase() || 'A'}
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="text-xl font-bold text-slate-800">
                                {user?.nama || 'Administrator'}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                {user?.email || 'Email tidak tersedia'}
                            </p>

                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                <ShieldCheck size={15} />
                                Administrator
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                        <div>
                            <p className="text-xs font-medium text-slate-500">
                                Nama Lengkap
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {user?.nama || '-'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium text-slate-500">
                                Email
                            </p>
                            <p className="mt-1 break-all font-semibold text-slate-800">
                                {user?.email || '-'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium text-slate-500">
                                Peran Akun
                            </p>
                            <p className="mt-1 font-semibold capitalize text-slate-800">
                                {user?.peran || 'admin'}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium text-slate-500">
                                Status Akun
                            </p>
                            <span className="mt-1 inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                Aktif
                            </span>
                        </div>
                    </div>
                </section>

                {/* PREFERENSI NOTIFIKASI */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                            <Bell size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-800">
                                Preferensi Notifikasi
                            </h2>
                            <p className="text-sm text-slate-500">
                                Atur pemberitahuan yang ingin diterima
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {daftarNotifikasi.map((item) => (
                            <div
                                key={item.key}
                                className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                            >
                                <div>
                                    <p className="font-semibold text-slate-800">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {item.desc}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => toggleNotifikasi(item.key)}
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                                        notifikasi[item.key]
                                            ? 'bg-blue-700'
                                            : 'bg-slate-300'
                                    }`}
                                    aria-label={`Ubah notifikasi ${item.title}`}
                                >
                                    <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                                            notifikasi[item.key]
                                                ? 'left-6'
                                                : 'left-1'
                                        }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>

                    <p className="mt-5 text-xs text-slate-400">
                        Pengaturan notifikasi masih bersifat sementara dan
                        belum disimpan ke database.
                    </p>
                </section>

                {/* KEAMANAN AKUN */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                            <LockKeyhole size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-800">
                                Keamanan Akun
                            </h2>
                            <p className="text-sm text-slate-500">
                                Perbarui kata sandi akun administrator
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handlePassword} className="space-y-4">
                        {daftarPassword.map((item) => (
                            <div key={item.key}>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    {item.label}
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password[item.key]}
                                        onChange={(e) => {
                                            setPassword((prev) => ({
                                                ...prev,
                                                [item.key]: e.target.value,
                                            }));

                                            setPesan({
                                                tipe: '',
                                                teks: '',
                                            });
                                        }}
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        placeholder={`Masukkan ${item.label.toLowerCase()}`}
                                        autoComplete="new-password"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        aria-label="Tampilkan atau sembunyikan kata sandi"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}

                        {pesan.teks && (
                            <div
                                className={`flex items-start gap-2 rounded-xl p-3 text-sm ${
                                    pesan.tipe === 'success'
                                        ? 'bg-green-50 text-green-700'
                                        : 'bg-red-50 text-red-700'
                                }`}
                            >
                                {pesan.tipe === 'success' ? (
                                    <CheckCircle2
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                    />
                                ) : (
                                    <AlertCircle
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                    />
                                )}

                                <p>{pesan.teks}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loadingPassword}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loadingPassword ? (
                                <>
                                    <LoaderCircle
                                        size={17}
                                        className="animate-spin"
                                    />
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <Save size={17} />
                                    Simpan Perubahan
                                </>
                            )}
                        </button>
                    </form>
                </section>

                {/* RIWAYAT AKTIVITAS */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-green-700">
                            <Activity size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-800">
                                Riwayat Aktivitas
                            </h2>
                            <p className="text-sm text-slate-500">
                                Contoh aktivitas administrator
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        {aktivitas.map((item, index) => (
                            <div key={index} className="flex gap-4">
                                <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-blue-600" />

                                <div className="flex-1 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-semibold text-slate-800">
                                            {item.judul}
                                        </p>

                                        <span className="text-xs text-slate-400">
                                            {item.waktu}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {item.deskripsi}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                        Riwayat aktivitas masih menggunakan data simulasi.
                    </p>
                </section>
            </div>
        </DashboardLayout>
    );
}
