
import React, { useEffect, useMemo, useState } from 'react';
import {
    Users,
    UserPlus,
    Search,
    ShieldCheck,
    Mail,
    MoreVertical,
    Pencil,
    Eye,
    X,
    CheckCircle2,
    LoaderCircle,
    LockKeyhole,
    CalendarDays,
    Trash2,
    AlertCircle,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

// ==========================================
// KONFIGURASI FORM
// ==========================================

const formAwal = {
    nama: '',
    email: '',
    kata_sandi: '',
};

// ==========================================
// HELPER
// ==========================================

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

const ambilPesanError = (error) => {
    const data = error.response?.data;

    if (data?.errors) {
        return Object.values(data.errors).flat().join(' ');
    }

    return data?.message || 'Terjadi kesalahan. Silakan coba kembali.';
};

// ==========================================
// MODAL TAMBAH / EDIT ADMIN
// ==========================================

function AdminModal({ admin, onClose, onSave }) {
    const isEdit = Boolean(admin);

    const [form, setForm] = useState({
        ...formAwal,
        nama: admin?.nama || '',
        email: admin?.email || '',
    });

    const [loading, setLoading] = useState(false);
    const [errorForm, setErrorForm] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorForm('');

        if (!form.nama.trim() || !form.email.trim()) {
            setErrorForm('Nama dan email wajib diisi.');
            return;
        }

        if (!isEdit && form.kata_sandi.length < 8) {
            setErrorForm('Kata sandi minimal 8 karakter.');
            return;
        }

        setLoading(true);

        try {
            await onSave(form);
            onClose();
        } catch (error) {
            setErrorForm(ambilPesanError(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            {isEdit ? 'Edit Administrator' : 'Tambah Administrator'}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            {isEdit
                                ? 'Perbarui informasi akun administrator.'
                                : 'Buat akun administrator baru untuk sistem SIKAP.'}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">

                    {errorForm && (
                        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                            <AlertCircle size={18} className="mt-0.5 shrink-0" />
                            <span>{errorForm}</span>
                        </div>
                    )}

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Nama Lengkap
                        </label>

                        <div className="relative">
                            <Users
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                name="nama"
                                value={form.nama}
                                onChange={handleChange}
                                placeholder="Masukkan nama lengkap"
                                maxLength={100}
                                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="admin@email.com"
                                maxLength={150}
                                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                required
                            />
                        </div>
                    </div>

                    {!isEdit && (
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Kata Sandi
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="password"
                                    name="kata_sandi"
                                    value={form.kata_sandi}
                                    onChange={handleChange}
                                    placeholder="Minimal 8 karakter"
                                    minLength={8}
                                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>

                            <p className="mt-2 text-xs text-slate-400">
                                Kata sandi digunakan oleh administrator untuk login.
                            </p>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading && (
                                <LoaderCircle size={16} className="animate-spin" />
                            )}

                            {isEdit ? 'Simpan Perubahan' : 'Tambah Admin'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ==========================================
// MODAL DETAIL ADMIN
// ==========================================

function DetailModal({ admin, onClose }) {
    if (!admin) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Detail Administrator
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Informasi lengkap akun administrator.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-6 flex flex-col items-center text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <ShieldCheck size={38} />
                        </div>

                        <h3 className="mt-4 text-xl font-bold text-slate-800">
                            {admin.nama}
                        </h3>

                        <span className="mt-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            Administrator
                        </span>
                    </div>

                    <div className="space-y-4">

                        <div className="rounded-xl border border-slate-100 p-4">
                            <div className="mb-2 flex items-center gap-2 text-slate-400">
                                <Mail size={16} />
                                <span className="text-xs font-semibold uppercase tracking-wide">
                                    Email
                                </span>
                            </div>

                            <p className="break-all text-sm font-medium text-slate-700">
                                {admin.email}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 p-4">
                            <div className="mb-2 flex items-center gap-2 text-slate-400">
                                <ShieldCheck size={16} />
                                <span className="text-xs font-semibold uppercase tracking-wide">
                                    Hak Akses
                                </span>
                            </div>

                            <p className="text-sm font-medium text-slate-700">
                                Administrator
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 p-4">
                            <div className="mb-2 flex items-center gap-2 text-slate-400">
                                <CalendarDays size={16} />
                                <span className="text-xs font-semibold uppercase tracking-wide">
                                    Tanggal Dibuat
                                </span>
                            </div>

                            <p className="text-sm font-medium text-slate-700">
                                {formatTanggal(admin.dibuat_pada)}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="mt-6 w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}

// ==========================================
// HALAMAN MANAJEMEN ADMIN
// ==========================================

export default function ManajemenAdmin() {
    const [admins, setAdmins] = useState([]);
    const [search, setSearch] = useState('');

    const [loading, setLoading] = useState(true);
    const [errorData, setErrorData] = useState('');

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState(null);
    const [detailAdmin, setDetailAdmin] = useState(null);

    const [menuTerbuka, setMenuTerbuka] = useState(null);
    const [notifikasi, setNotifikasi] = useState('');

    // ======================================
    // NOTIFIKASI
    // ======================================

    const tampilkanNotifikasi = (pesan) => {
        setNotifikasi(pesan);

        window.setTimeout(() => {
            setNotifikasi('');
        }, 3500);
    };

    // ======================================
    // AMBIL DATA ADMIN
    // ======================================

    const ambilAdmin = async () => {
        setLoading(true);
        setErrorData('');

        try {
            const response = await api.get('/super-admin/admin');

            setAdmins(response.data.data || []);
        } catch (error) {
            setErrorData(ambilPesanError(error));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        ambilAdmin();
    }, []);

    // ======================================
    // FILTER PENCARIAN
    // ======================================

    const adminTerfilter = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        if (!keyword) return admins;

        return admins.filter((admin) =>
            admin.nama?.toLowerCase().includes(keyword) ||
            admin.email?.toLowerCase().includes(keyword)
        );
    }, [admins, search]);

    // ======================================
    // TAMBAH / EDIT ADMIN
    // ======================================

    const simpanAdmin = async (form) => {
        if (selectedAdmin) {
            await api.put(
                `/super-admin/admin/${selectedAdmin.id}`,
                {
                    nama: form.nama,
                    email: form.email,
                }
            );

            tampilkanNotifikasi('Data administrator berhasil diperbarui.');
        } else {
            await api.post('/super-admin/admin', {
                nama: form.nama,
                email: form.email,
                kata_sandi: form.kata_sandi,
            });

            tampilkanNotifikasi('Akun administrator berhasil ditambahkan.');
        }

        setModalOpen(false);
        setSelectedAdmin(null);

        await ambilAdmin();
    };

    const bukaTambahAdmin = () => {
        setSelectedAdmin(null);
        setModalOpen(true);
    };

    const bukaEditAdmin = (admin) => {
        setSelectedAdmin(admin);
        setModalOpen(true);
        setMenuTerbuka(null);
    };

    // ======================================
    // DETAIL ADMIN
    // ======================================

    const bukaDetail = async (admin) => {
        setMenuTerbuka(null);

        try {
            const response = await api.get(
                `/super-admin/admin/${admin.id}`
            );

            setDetailAdmin(response.data.data);
        } catch (error) {
            tampilkanNotifikasi(ambilPesanError(error));
        }
    };

    // ======================================
    // HAPUS ADMIN
    // ======================================

    const hapusAdmin = async (admin) => {
        const yakin = window.confirm(
            `Yakin ingin menghapus akun administrator "${admin.nama}"?\n\nAkun ini akan dihapus secara permanen dan tidak dapat dikembalikan.`
        );

        if (!yakin) return;

        try {
            await api.delete(`/super-admin/admin/${admin.id}`);

            setMenuTerbuka(null);

            tampilkanNotifikasi('Akun administrator berhasil dihapus.');

            await ambilAdmin();
        } catch (error) {
            tampilkanNotifikasi(ambilPesanError(error));
        }
    };

    // ======================================
    // TAMPILAN
    // ======================================

    return (
        <DashboardLayout>
            <div className="space-y-6">

                {/* HEADER */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
                            <span>Super Admin</span>
                            <span>/</span>
                            <span className="font-medium text-blue-600">
                                Manajemen Admin
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Manajemen Administrator
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Kelola akun administrator yang memiliki akses ke sistem SIKAP.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={bukaTambahAdmin}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        <UserPlus size={18} />
                        Tambah Admin
                    </button>
                </div>

                {/* STATISTIK */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    Total Administrator
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                    {loading ? '-' : admins.length}
                                </h2>

                                <p className="mt-1 text-xs text-slate-400">
                                    Akun dengan hak akses admin
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <Users size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    Hasil Pencarian
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                    {adminTerfilter.length}
                                </h2>

                                <p className="mt-1 text-xs text-slate-400">
                                    Admin yang sesuai pencarian
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                                <Search size={24} />
                            </div>
                        </div>
                    </div>

                </div>

                {/* TABEL ADMIN */}

                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

                    <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-bold text-slate-800">
                                Daftar Administrator
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Daftar seluruh akun administrator yang terdaftar.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama atau email..."
                                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    {/* ERROR */}

                    {errorData && (
                        <div className="m-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                            <AlertCircle size={19} className="mt-0.5 shrink-0" />

                            <div>
                                <p className="font-semibold">
                                    Gagal mengambil data administrator
                                </p>

                                <p className="mt-1">{errorData}</p>

                                <button
                                    type="button"
                                    onClick={ambilAdmin}
                                    className="mt-2 font-semibold underline"
                                >
                                    Coba lagi
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left">

                            <thead className="bg-slate-50">
                                <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    <th className="px-6 py-4">Administrator</th>
                                    <th className="px-6 py-4">Hak Akses</th>
                                    <th className="px-6 py-4">Tanggal Dibuat</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center">
                                                <LoaderCircle
                                                    size={28}
                                                    className="animate-spin text-blue-600"
                                                />

                                                <p className="mt-3 text-sm text-slate-500">
                                                    Memuat data administrator...
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : errorData ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-400">
                                            Data belum dapat ditampilkan.
                                        </td>
                                    </tr>
                                ) : adminTerfilter.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                                    <Users size={26} />
                                                </div>

                                                <p className="mt-3 font-semibold text-slate-700">
                                                    Administrator tidak ditemukan
                                                </p>

                                                <p className="mt-1 text-sm text-slate-400">
                                                    {search
                                                        ? 'Coba gunakan kata kunci pencarian lain.'
                                                        : 'Belum ada akun administrator yang terdaftar.'}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    adminTerfilter.map((admin) => (
                                        <tr
                                            key={admin.id}
                                            className="transition hover:bg-slate-50/70"
                                        >
                                            {/* IDENTITAS */}

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                                                        {admin.nama
                                                            ?.charAt(0)
                                                            ?.toUpperCase() || 'A'}
                                                    </div>

                                                    <div>
                                                        <p className="font-semibold text-slate-800">
                                                            {admin.nama}
                                                        </p>

                                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                                            <Mail size={13} />
                                                            {admin.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* HAK AKSES */}

                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                    <ShieldCheck size={14} />
                                                    Administrator
                                                </span>
                                            </td>

                                            {/* TANGGAL */}

                                            <td className="px-6 py-4">
                                                <p className="text-sm text-slate-600">
                                                    {formatTanggal(admin.dibuat_pada)}
                                                </p>
                                            </td>

                                            {/* AKSI */}

                                            <td className="relative px-6 py-4 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setMenuTerbuka(
                                                            menuTerbuka === admin.id
                                                                ? null
                                                                : admin.id
                                                        )
                                                    }
                                                    className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                                >
                                                    <MoreVertical size={20} />
                                                </button>

                                                {menuTerbuka === admin.id && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            aria-label="Tutup menu"
                                                            className="fixed inset-0 z-10 cursor-default"
                                                            onClick={() => setMenuTerbuka(null)}
                                                        />

                                                        <div className="absolute right-10 top-12 z-20 w-48 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 text-left shadow-xl">

                                                            <button
                                                                type="button"
                                                                onClick={() => bukaDetail(admin)}
                                                                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                                                            >
                                                                <Eye size={16} />
                                                                Lihat Detail
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => bukaEditAdmin(admin)}
                                                                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                                                            >
                                                                <Pencil size={16} />
                                                                Edit Data
                                                            </button>

                                                            <div className="my-1 border-t border-slate-100" />

                                                            <button
                                                                type="button"
                                                                onClick={() => hapusAdmin(admin)}
                                                                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                                            >
                                                                <Trash2 size={16} />
                                                                Hapus Admin
                                                            </button>

                                                        </div>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}

                            </tbody>
                        </table>
                    </div>

                    {/* FOOTER TABEL */}

                    {!loading && !errorData && (
                        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
                            <p>
                                Menampilkan {adminTerfilter.length} dari {admins.length} administrator
                            </p>

                            <p>
                                Data administrator sistem SIKAP
                            </p>
                        </div>
                    )}
                </div>

            </div>

            {/* MODAL TAMBAH / EDIT */}

            {modalOpen && (
                <AdminModal
                    admin={selectedAdmin}
                    onClose={() => {
                        setModalOpen(false);
                        setSelectedAdmin(null);
                    }}
                    onSave={simpanAdmin}
                />
            )}

            {/* MODAL DETAIL */}

            {detailAdmin && (
                <DetailModal
                    admin={detailAdmin}
                    onClose={() => setDetailAdmin(null)}
                />
            )}

            {/* NOTIFIKASI */}

            {notifikasi && (
                <div className="fixed bottom-5 right-5 z-[70] flex max-w-sm items-center gap-3 rounded-xl bg-slate-800 px-5 py-4 text-sm font-medium text-white shadow-xl">
                    <CheckCircle2 size={19} className="shrink-0 text-green-400" />
                    <span>{notifikasi}</span>
                </div>
            )}
        </DashboardLayout>
    );
}
