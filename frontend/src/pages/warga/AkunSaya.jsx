
import React, { useEffect, useState } from 'react';
import {
    UserRound,
    Mail,
    ShieldCheck,
    FileText,
    FileSignature,
    Vote,
    Bookmark,
    Settings,
    LockKeyhole,
    Bell,
    Eye,
    EyeOff,
    CalendarDays,
    MessageSquare,
    Clock3,
    Save,
    Shield,
    KeyRound,
    RefreshCw,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import DashboardLayout from '../../layouts/DashboardLayout';

// ==========================================
// KONFIGURASI RIWAYAT
// ==========================================

const menuRiwayat = [
    { id: 'postingan', label: 'Postingan Saya', icon: FileText },
    { id: 'petisi', label: 'Petisi Ditandatangani', icon: FileSignature },
    { id: 'polling', label: 'Polling Diikuti', icon: Vote },
    { id: 'bookmark', label: 'Artikel Tersimpan', icon: Bookmark },
];

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const getErrorMessage = (error) => {
    const errors = error.response?.data?.errors;

    if (errors) {
        const firstError = Object.values(errors)[0];
        if (Array.isArray(firstError)) return firstError[0];
    }

    return (
        error.response?.data?.message ||
        'Terjadi kesalahan. Silakan coba kembali.'
    );
};

// ==========================================
// KOMPONEN STATUS
// ==========================================

function StatusBadge({ status }) {
    const style =
        status === 'Tercapai' || status === 'Dipublikasikan'
            ? 'bg-emerald-50 text-emerald-700'
            : status === 'Berlangsung'
                ? 'bg-blue-50 text-blue-700'
                : 'bg-slate-100 text-slate-600';

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
            {status}
        </span>
    );
}

// ==========================================
// KARTU PROFIL
// ==========================================

function ProfileCard({ user }) {
    const nama = user?.nama || 'Pengguna SIKAP';
    const email = user?.email || '-';

    const roleLabel = {
        user: 'Warga',
        admin: 'Admin',
        super_admin: 'Super Admin',
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="h-28 bg-gradient-to-r from-[#173F75] to-[#2864A5]" />

            <div className="px-6 pb-6">
                <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
                    <div className="flex items-end gap-4">
                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-50 text-[#173F75] shadow-sm">
                            <UserRound size={42} />
                        </div>

                        <div className="pb-1">
                            <h2 className="text-xl font-bold text-slate-800">
                                {nama}
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                {email}
                            </p>
                        </div>
                    </div>

                    <span className="mb-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                        <Clock3 size={14} />
                        Status verifikasi belum tersedia
                    </span>
                </div>

                <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-[#173F75]">
                            <Mail size={19} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Email Akun</p>
                            <p className="text-sm font-medium text-slate-700">
                                {email}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-[#173F75]">
                            <ShieldCheck size={19} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Jenis Akun</p>
                            <p className="text-sm font-medium text-slate-700">
                                {roleLabel[user?.peran] || 'Warga'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================
// KARTU STATISTIK
// ==========================================

function StatCard({ icon: Icon, label, value, color }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon size={21} />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{label}</p>
        </div>
    );
}

// ==========================================
// KARTU RIWAYAT
// ==========================================

function RiwayatCard({ item, type }) {
    const Icon =
        type === 'postingan'
            ? FileText
            : type === 'petisi'
                ? FileSignature
                : type === 'polling'
                    ? Vote
                    : Bookmark;

    return (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center">
            <div className="flex gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                    <Icon size={19} />
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-800">
                        {item.judul}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                            <CalendarDays size={13} />
                            {item.tanggal}
                        </span>

                        {item.kategori && (
                            <>
                                <span>•</span>
                                <span>{item.kategori}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {item.status && <StatusBadge status={item.status} />}
        </div>
    );
}

// ==========================================
// HALAMAN AKUN SAYA
// ==========================================

export default function AkunSaya() {
    const { user } = useAuth();

    const [activeTab, setActiveTab] = useState('profil');
    const [activeRiwayat, setActiveRiwayat] = useState('postingan');

    // Data riwayat
    const [riwayat, setRiwayat] = useState({
        postingan: [],
        petisi: [],
        polling: [],
        bookmark: [],
    });

    const [loadingRiwayat, setLoadingRiwayat] = useState(false);

    // Privasi
    const [anonimDefault, setAnonimDefault] = useState(
        Boolean(user?.anonim_default)
    );
    const [savingPrivasi, setSavingPrivasi] = useState(false);
    const [pesanPrivasi, setPesanPrivasi] = useState('');

    // Notifikasi sementara
    const [notifikasi, setNotifikasi] = useState({
        informasi: true,
        aktivitas: true,
        tanggapan: true,
    });

    // Keamanan
    const [passwordLama, setPasswordLama] = useState('');
    const [passwordBaru, setPasswordBaru] = useState('');
    const [konfirmasiPassword, setKonfirmasiPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);
    const [pesanPassword, setPesanPassword] = useState('');
    const [passwordError, setPasswordError] = useState(false);

    // ======================================
    // AMBIL DATA PROFIL DAN PRIVASI
    // ======================================

    useEffect(() => {
        setAnonimDefault(Boolean(user?.anonim_default));
    }, [user?.anonim_default]);

    // ======================================
    // AMBIL RIWAYAT POSTINGAN
    // ======================================

    const fetchRiwayat = async () => {
        setLoadingRiwayat(true);

        try {
            const response = await api.get('/postingan');

            const daftarPostingan = response.data?.data || [];

            const postinganSaya = daftarPostingan
                .filter((post) => {
                    const pemilikId =
                        post.pengguna_id ??
                        post.penulis?.id ??
                        post.pengguna?.id;

                    return String(pemilikId) === String(user?.id);
                })
                .map((post) => ({
                    id: post.id,
                    judul: post.isi
                        ? post.isi.length > 75
                            ? `${post.isi.substring(0, 75)}...`
                            : post.isi
                        : 'Postingan tanpa judul',
                    kategori: post.jenis === 'aspirasi' ? 'Aspirasi' : 'Live Update',
                    tanggal: formatTanggal(post.dibuat_pada),
                    status: 'Dipublikasikan',
                }));

            setRiwayat((prev) => ({
                ...prev,
                postingan: postinganSaya,
            }));
        } catch (error) {
            console.error('Gagal mengambil riwayat postingan:', error);
        } finally {
            setLoadingRiwayat(false);
        }
    };

    useEffect(() => {
        if (user?.id) {
            fetchRiwayat();
        }
    }, [user?.id]);

    // ======================================
    // SIMPAN PENGATURAN PRIVASI
    // ======================================

    const handleAnonimChange = async () => {
        const nilaiBaru = !anonimDefault;

        setSavingPrivasi(true);
        setPesanPrivasi('');

        try {
            const response = await api.patch('/akun/privasi', {
                anonim_default: nilaiBaru,
            });

            setAnonimDefault(
                Boolean(response.data?.data?.anonim_default ?? nilaiBaru)
            );

            setPesanPrivasi(
                response.data?.message || 'Pengaturan privasi berhasil disimpan.'
            );
        } catch (error) {
            setPesanPrivasi(getErrorMessage(error));
        } finally {
            setSavingPrivasi(false);
        }
    };

    // ======================================
    // UBAH KATA SANDI
    // ======================================

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        setPesanPassword('');
        setPasswordError(false);

        if (!passwordLama || !passwordBaru || !konfirmasiPassword) {
            setPasswordError(true);
            setPesanPassword('Semua kolom kata sandi wajib diisi.');
            return;
        }

        if (passwordBaru.length < 8) {
            setPasswordError(true);
            setPesanPassword('Kata sandi baru minimal 8 karakter.');
            return;
        }

        if (passwordBaru !== konfirmasiPassword) {
            setPasswordError(true);
            setPesanPassword('Konfirmasi kata sandi tidak cocok.');
            return;
        }

        setSavingPassword(true);

        try {
            const response = await api.put('/akun/kata-sandi', {
                kata_sandi_lama: passwordLama,
                kata_sandi_baru: passwordBaru,
                kata_sandi_baru_confirmation: konfirmasiPassword,
            });

            setPasswordError(false);
            setPesanPassword(
                response.data?.message || 'Kata sandi berhasil diperbarui.'
            );

            setPasswordLama('');
            setPasswordBaru('');
            setKonfirmasiPassword('');
        } catch (error) {
            setPasswordError(true);
            setPesanPassword(getErrorMessage(error));
        } finally {
            setSavingPassword(false);
        }
    };

    // ======================================
    // NOTIFIKASI LOKAL
    // ======================================

    const handleNotification = (key) => {
        setNotifikasi((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    // ======================================
    // DATA STATISTIK
    // ======================================

    const totalRiwayat = {
        postingan: riwayat.postingan.length,
        petisi: riwayat.petisi.length,
        polling: riwayat.polling.length,
        bookmark: riwayat.bookmark.length,
    };

    const dataRiwayat = riwayat[activeRiwayat] || [];

    const tabs = [
        { id: 'profil', label: 'Profil Saya', icon: UserRound },
        { id: 'riwayat', label: 'Riwayat Advokasi', icon: FileText },
        { id: 'privasi', label: 'Privasi Akun', icon: Settings },
        { id: 'keamanan', label: 'Keamanan', icon: LockKeyhole },
    ];

    return (
        <DashboardLayout
            title="Akun Saya"
            subtitle="Kelola profil, aktivitas, dan pengaturan akun SIKAP."
        >
            <div className="space-y-6">
                {/* PROFILE SUMMARY */}
                <ProfileCard user={user} />

                {/* STATISTICS */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <StatCard
                        icon={MessageSquare}
                        label="Postingan"
                        value={totalRiwayat.postingan}
                        color="bg-blue-50 text-blue-700"
                    />
                    <StatCard
                        icon={FileSignature}
                        label="Petisi Ditandatangani"
                        value={totalRiwayat.petisi}
                        color="bg-orange-50 text-orange-600"
                    />
                    <StatCard
                        icon={Vote}
                        label="Polling Diikuti"
                        value={totalRiwayat.polling}
                        color="bg-violet-50 text-violet-700"
                    />
                    <StatCard
                        icon={Bookmark}
                        label="Artikel Tersimpan"
                        value={totalRiwayat.bookmark}
                        color="bg-emerald-50 text-emerald-700"
                    />
                </div>

                {/* MAIN TABS */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-4 pt-3">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                                        active
                                            ? 'border-[#173F75] text-[#173F75]'
                                            : 'border-transparent text-slate-500 hover:text-slate-800'
                                    }`}
                                >
                                    <Icon size={17} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="p-5 sm:p-6">
                        {/* ================================== */}
                        {/* PROFIL */}
                        {/* ================================== */}

                        {activeTab === 'profil' && (
                            <div>
                                <div className="mb-5">
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Informasi Profil
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Informasi dasar akun yang digunakan dalam SIKAP.
                                    </p>
                                </div>

                                <div className="grid gap-5 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600">
                                            Nama Lengkap
                                        </label>
                                        <input
                                            value={user?.nama || ''}
                                            readOnly
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600">
                                            Alamat Email
                                        </label>
                                        <input
                                            value={user?.email || ''}
                                            readOnly
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                                        />
                                    </div>
                                </div>

                              
                                <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
                                    <Shield size={14} />
                                    Data profil diambil dari akun yang sedang masuk.
                                </div>
                            </div>
                        )}

                        {/* ================================== */}
                        {/* RIWAYAT */}
                        {/* ================================== */}

                        {activeTab === 'riwayat' && (
                            <div>
                                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-800">
                                            Riwayat Advokasi
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Lihat aktivitas dan partisipasi Anda di SIKAP.
                                        </p>
                                    </div>

                                    <button
                                        onClick={fetchRiwayat}
                                        disabled={loadingRiwayat}
                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                                    >
                                        <RefreshCw
                                            size={14}
                                            className={loadingRiwayat ? 'animate-spin' : ''}
                                        />
                                        Muat ulang
                                    </button>
                                </div>

                                <div className="mb-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
                                    {menuRiwayat.map((menu) => {
                                        const Icon = menu.icon;
                                        const active = activeRiwayat === menu.id;

                                        return (
                                            <button
                                                key={menu.id}
                                                onClick={() => setActiveRiwayat(menu.id)}
                                                className={`rounded-xl border p-3 text-left transition ${
                                                    active
                                                        ? 'border-[#173F75] bg-blue-50 text-[#173F75]'
                                                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                                                }`}
                                            >
                                                <Icon size={19} />
                                                <p className="mt-2 text-xs font-semibold">
                                                    {menu.label}
                                                </p>
                                                <p className="mt-1 text-lg font-bold">
                                                    {totalRiwayat[menu.id]}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="space-y-3">
                                    {loadingRiwayat && activeRiwayat === 'postingan' ? (
                                        <div className="rounded-xl bg-slate-50 p-8 text-center">
                                            <RefreshCw
                                                size={25}
                                                className="mx-auto animate-spin text-[#173F75]"
                                            />
                                            <p className="mt-3 text-sm text-slate-500">
                                                Memuat riwayat postingan...
                                            </p>
                                        </div>
                                    ) : dataRiwayat.length > 0 ? (
                                        dataRiwayat.map((item) => (
                                            <RiwayatCard
                                                key={item.id}
                                                item={item}
                                                type={activeRiwayat}
                                            />
                                        ))
                                    ) : (
                                        <div className="rounded-xl bg-slate-50 p-8 text-center">
                                            <FileText
                                                size={32}
                                                className="mx-auto text-slate-300"
                                            />
                                            <p className="mt-3 text-sm font-medium text-slate-600">
                                                {activeRiwayat === 'postingan'
                                                    ? 'Belum ada postingan.'
                                                    : 'Riwayat belum tersedia.'}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {activeRiwayat === 'postingan'
                                                    ? 'Postingan yang Anda buat akan muncul di sini.'
                                                    : 'Backend belum menyediakan data riwayat untuk kategori ini.'}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ================================== */}
                        {/* PRIVASI */}
                        {/* ================================== */}

                        {activeTab === 'privasi' && (
                            <div>
                                <div className="mb-5">
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Pengaturan Privasi
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Atur bagaimana identitas dan notifikasi ditampilkan.
                                    </p>
                                </div>

                                <div className="divide-y divide-slate-100">
                                    <div className="flex items-start justify-between gap-4 py-5">
                                        <div className="flex gap-3">
                                            <div className="rounded-xl bg-blue-50 p-3 text-[#173F75]">
                                                <EyeOff size={20} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-slate-800">
                                                    Anonimitas Default
                                                </h4>
                                                <p className="mt-1 max-w-lg text-sm text-slate-500">
                                                    Gunakan identitas anonim secara default
                                                    saat membuat aspirasi atau postingan.
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleAnonimChange}
                                            disabled={savingPrivasi}
                                            aria-pressed={anonimDefault}
                                            className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                                anonimDefault
                                                    ? 'bg-[#173F75]'
                                                    : 'bg-slate-300'
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                                                    anonimDefault ? 'left-6' : 'left-1'
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {pesanPrivasi && (
                                        <div className="py-3">
                                            <p className="text-sm text-blue-700">
                                                {pesanPrivasi}
                                            </p>
                                        </div>
                                    )}

                                    <div className="py-5">
                                        <div className="mb-4 flex gap-3">
                                            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                                                <Bell size={20} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-slate-800">
                                                    Preferensi Notifikasi
                                                </h4>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Pilih informasi yang ingin Anda terima.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-4 pl-1 sm:pl-14">
                                            {[
                                                {
                                                    key: 'informasi',
                                                    label: 'Informasi resmi',
                                                    description: 'Berita dan kebijakan terbaru.',
                                                },
                                                {
                                                    key: 'aktivitas',
                                                    label: 'Aktivitas petisi dan polling',
                                                    description: 'Pembaruan partisipasi dan hasil kegiatan.',
                                                },
                                                {
                                                    key: 'tanggapan',
                                                    label: 'Tanggapan dan komentar',
                                                    description: 'Pemberitahuan saat ada tanggapan pada postingan.',
                                                },
                                            ].map((item) => (
                                                <label
                                                    key={item.key}
                                                    className="flex cursor-pointer items-center justify-between gap-3"
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-700">
                                                            {item.label}
                                                        </p>
                                                        <p className="mt-1 text-xs text-slate-400">
                                                            {item.description}
                                                        </p>
                                                    </div>

                                                    <input
                                                        type="checkbox"
                                                        checked={notifikasi[item.key]}
                                                        onChange={() =>
                                                            handleNotification(item.key)
                                                        }
                                                        className="h-4 w-4 accent-[#173F75]"
                                                    />
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                                    Preferensi notifikasi masih bersifat sementara
                                    dan belum disimpan ke server.
                                </div>
                            </div>
                        )}

                        {/* ================================== */}
                        {/* KEAMANAN */}
                        {/* ================================== */}

                        {activeTab === 'keamanan' && (
                            <div>
                                <div className="mb-5">
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Keamanan Akun
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Kelola keamanan dan kata sandi akun Anda.
                                    </p>
                                </div>

                                <div className="mb-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                                    <KeyRound
                                        className="shrink-0 text-[#173F75]"
                                        size={22}
                                    />
                                    <div>
                                        <h4 className="text-sm font-semibold text-[#173F75]">
                                            Gunakan kata sandi yang kuat
                                        </h4>
                                        <p className="mt-1 text-sm text-slate-600">
                                            Gunakan minimal 8 karakter dan hindari
                                            menggunakan kata sandi yang mudah ditebak.
                                        </p>
                                    </div>
                                </div>

                                <form
                                    onSubmit={handlePasswordSubmit}
                                    className="max-w-xl space-y-4"
                                >
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600">
                                            Kata Sandi Saat Ini
                                        </label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={passwordLama}
                                            onChange={(e) =>
                                                setPasswordLama(e.target.value)
                                            }
                                            autoComplete="current-password"
                                            placeholder="Masukkan kata sandi saat ini"
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#173F75] focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600">
                                            Kata Sandi Baru
                                        </label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={passwordBaru}
                                            onChange={(e) =>
                                                setPasswordBaru(e.target.value)
                                            }
                                            autoComplete="new-password"
                                            placeholder="Minimal 8 karakter"
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#173F75] focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600">
                                            Konfirmasi Kata Sandi Baru
                                        </label>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={konfirmasiPassword}
                                            onChange={(e) =>
                                                setKonfirmasiPassword(e.target.value)
                                            }
                                            autoComplete="new-password"
                                            placeholder="Ulangi kata sandi baru"
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#173F75] focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#173F75]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}
                                        {showPassword
                                            ? 'Sembunyikan kata sandi'
                                            : 'Tampilkan kata sandi'}
                                    </button>

                                    {pesanPassword && (
                                        <div
                                            className={`rounded-xl p-3 text-sm ${
                                                passwordError
                                                    ? 'bg-red-50 text-red-700'
                                                    : 'bg-emerald-50 text-emerald-700'
                                            }`}
                                        >
                                            {pesanPassword}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={savingPassword}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#102F59] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Save size={17} />
                                        {savingPassword
                                            ? 'Menyimpan...'
                                            : 'Simpan Kata Sandi'}
                                    </button>
                                </form>

                                <p className="mt-5 text-xs text-slate-400">
                                    Kata sandi baru akan langsung digunakan
                                    setelah berhasil diperbarui.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
