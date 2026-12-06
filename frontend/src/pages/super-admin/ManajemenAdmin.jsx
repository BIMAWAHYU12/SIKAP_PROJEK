
import React, { useMemo, useState } from 'react';
import {
    Users,
    UserPlus,
    Search,
    ShieldCheck,
    Mail,
    MoreVertical,
    Pencil,
    Power,
    Eye,
    X,
    CheckCircle2,
    Clock,
    Filter,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const dataAwal = [
    {
        id: 1,
        nama: 'Andi Saputra',
        email: 'andi@sikap.id',
        status: 'Aktif',
        tanggal: '2026-10-12',
    },
    {
        id: 2,
        nama: 'Siti Rahmawati',
        email: 'siti@sikap.id',
        status: 'Aktif',
        tanggal: '2026-10-18',
    },
    {
        id: 3,
        nama: 'Budi Santoso',
        email: 'budi@sikap.id',
        status: 'Nonaktif',
        tanggal: '2026-11-02',
    },
    {
        id: 4,
        nama: 'Dewi Anggraini',
        email: 'dewi@sikap.id',
        status: 'Aktif',
        tanggal: '2026-11-15',
    },
    {
        id: 5,
        nama: 'Rizky Pratama',
        email: 'rizky@sikap.id',
        status: 'Aktif',
        tanggal: '2026-11-20',
    },
];

const formAwal = {
    nama: '',
    email: '',
};

function StatusBadge({ status }) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                status === 'Aktif'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-slate-100 text-slate-600'
            }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${
                    status === 'Aktif' ? 'bg-green-500' : 'bg-slate-400'
                }`}
            />
            {status}
        </span>
    );
}

function AdminModal({ open, onClose, onSave, initialData }) {
    const [form, setForm] = useState(initialData || formAwal);
    const [error, setError] = useState('');

    React.useEffect(() => {
        if (open) {
            setForm(initialData || formAwal);
            setError('');
        }
    }, [open, initialData]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.nama.trim() || !form.email.trim()) {
            setError('Nama dan email wajib diisi.');
            return;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

        if (!emailValid) {
            setError('Format email tidak valid.');
            return;
        }

        onSave({
            ...form,
            nama: form.nama.trim(),
            email: form.email.trim().toLowerCase(),
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            {initialData ? 'Edit Administrator' : 'Tambah Administrator'}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Lengkapi informasi akun administrator.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Nama Lengkap
                        </label>
                        <input
                            type="text"
                            value={form.nama}
                            onChange={(e) =>
                                setForm({ ...form, nama: e.target.value })
                            }
                            placeholder="Masukkan nama lengkap"
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Alamat Email
                        </label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            placeholder="nama@sikap.id"
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {error && (
                        <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function DetailModal({ admin, onClose }) {
    if (!admin) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-800">
                        Detail Administrator
                    </h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mt-6 flex flex-col items-center border-b border-slate-100 pb-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                        {admin.nama.charAt(0).toUpperCase()}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-800">
                        {admin.nama}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        Administrator SIKAP
                    </p>
                    <div className="mt-3">
                        <StatusBadge status={admin.status} />
                    </div>
                </div>

                <div className="mt-5 space-y-4">
                    <div className="flex items-center gap-3">
                        <Mail className="text-slate-400" size={19} />
                        <div>
                            <p className="text-xs text-slate-400">Email</p>
                            <p className="break-all text-sm font-medium text-slate-700">
                                {admin.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <ShieldCheck className="text-slate-400" size={19} />
                        <div>
                            <p className="text-xs text-slate-400">Peran</p>
                            <p className="text-sm font-medium text-slate-700">
                                Administrator
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Clock className="text-slate-400" size={19} />
                        <div>
                            <p className="text-xs text-slate-400">Tanggal Terdaftar</p>
                            <p className="text-sm font-medium text-slate-700">
                                {admin.tanggal}
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="mt-6 w-full rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                    Tutup
                </button>
            </div>
        </div>
    );
}

export default function ManajemenAdmin() {
    const [admins, setAdmins] = useState(dataAwal);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('Semua');
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState(null);
    const [detailAdmin, setDetailAdmin] = useState(null);
    const [menuTerbuka, setMenuTerbuka] = useState(null);
    const [notifikasi, setNotifikasi] = useState('');

    const filteredAdmins = useMemo(() => {
        return admins.filter((admin) => {
            const cocokSearch =
                admin.nama.toLowerCase().includes(search.toLowerCase()) ||
                admin.email.toLowerCase().includes(search.toLowerCase());

            const cocokStatus =
                filterStatus === 'Semua' || admin.status === filterStatus;

            return cocokSearch && cocokStatus;
        });
    }, [admins, search, filterStatus]);

    const totalAktif = admins.filter((a) => a.status === 'Aktif').length;
    const totalNonaktif = admins.filter((a) => a.status === 'Nonaktif').length;

    const bukaTambah = () => {
        setSelectedAdmin(null);
        setModalOpen(true);
    };

    const bukaEdit = (admin) => {
        setSelectedAdmin(admin);
        setModalOpen(true);
        setMenuTerbuka(null);
    };

    const simpanAdmin = (form) => {
        const emailDipakai = admins.some(
            (admin) =>
                admin.email.toLowerCase() === form.email.toLowerCase() &&
                admin.id !== selectedAdmin?.id
        );

        if (emailDipakai) {
            setNotifikasi('Email tersebut sudah digunakan administrator lain.');
            setTimeout(() => setNotifikasi(''), 3000);
            return;
        }

        if (selectedAdmin) {
            setAdmins((prev) =>
                prev.map((admin) =>
                    admin.id === selectedAdmin.id
                        ? { ...admin, ...form }
                        : admin
                )
            );
            setNotifikasi('Data administrator berhasil diperbarui.');
        } else {
            setAdmins((prev) => [
                {
                    id: Date.now(),
                    ...form,
                    status: 'Aktif',
                    tanggal: new Date().toISOString().slice(0, 10),
                },
                ...prev,
            ]);
            setNotifikasi('Administrator berhasil ditambahkan.');
        }

        setModalOpen(false);
        setSelectedAdmin(null);
        setTimeout(() => setNotifikasi(''), 3000);
    };

    const toggleStatus = (id) => {
        setAdmins((prev) =>
            prev.map((admin) =>
                admin.id === id
                    ? {
                          ...admin,
                          status: admin.status === 'Aktif' ? 'Nonaktif' : 'Aktif',
                      }
                    : admin
            )
        );

        setMenuTerbuka(null);
        setNotifikasi('Status administrator berhasil diperbarui.');
        setTimeout(() => setNotifikasi(''), 3000);
    };

    return (
        <DashboardLayout
            title="Manajemen Admin"
            subtitle="Kelola akun administrator yang memiliki akses ke sistem SIKAP."
        >
            <div className="space-y-6">

                {/* Notifikasi */}
                {notifikasi && (
                    <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                        <CheckCircle2 size={18} />
                        {notifikasi}
                    </div>
                )}

                {/* Statistik */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">Total Admin</p>
                            <Users className="text-blue-600" size={22} />
                        </div>
                        <h3 className="mt-3 text-3xl font-bold text-slate-800">
                            {admins.length}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                            Seluruh administrator terdaftar
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">Admin Aktif</p>
                            <CheckCircle2 className="text-green-600" size={22} />
                        </div>
                        <h3 className="mt-3 text-3xl font-bold text-slate-800">
                            {totalAktif}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                            Akun yang dapat mengakses sistem
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">Admin Nonaktif</p>
                            <Power className="text-slate-500" size={22} />
                        </div>
                        <h3 className="mt-3 text-3xl font-bold text-slate-800">
                            {totalNonaktif}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                            Akun yang dinonaktifkan
                        </p>
                    </div>
                </section>

                {/* Daftar Admin */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="font-bold text-slate-800">
                                Daftar Administrator
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Kelola seluruh akun administrator SIKAP.
                            </p>
                        </div>

                        <button
                            onClick={bukaTambah}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            <UserPlus size={18} />
                            Tambah Admin
                        </button>
                    </div>

                    {/* Search dan Filter */}
                    <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row">
                        <div className="relative flex-1">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama atau email administrator..."
                                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="relative sm:w-48">
                            <Filter
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="Semua">Semua Status</option>
                                <option value="Aktif">Aktif</option>
                                <option value="Nonaktif">Nonaktif</option>
                            </select>
                        </div>
                    </div>

                    {/* Tabel */}
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left">
                            <thead className="bg-slate-50">
                                <tr className="text-xs uppercase tracking-wide text-slate-500">
                                    <th className="px-5 py-4 font-semibold">Administrator</th>
                                    <th className="px-5 py-4 font-semibold">Peran</th>
                                    <th className="px-5 py-4 font-semibold">Tanggal Terdaftar</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                    <th className="px-5 py-4 text-right font-semibold">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredAdmins.map((admin) => (
                                    <tr key={admin.id} className="hover:bg-slate-50/70">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                    {admin.nama.charAt(0).toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {admin.nama}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {admin.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                                                <ShieldCheck size={16} className="text-blue-600" />
                                                Admin
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-slate-600">
                                            {admin.tanggal}
                                        </td>

                                        <td className="px-5 py-4">
                                            <StatusBadge status={admin.status} />
                                        </td>

                                        <td className="px-5 py-4 text-right">
                                            <div className="relative inline-block">
                                                <button
                                                    onClick={() =>
                                                        setMenuTerbuka(
                                                            menuTerbuka === admin.id
                                                                ? null
                                                                : admin.id
                                                        )
                                                    }
                                                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                                                >
                                                    <MoreVertical size={19} />
                                                </button>

                                                {menuTerbuka === admin.id && (
                                                    <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-slate-200 bg-white p-2 text-left shadow-xl">
                                                        <button
                                                            onClick={() => {
                                                                setDetailAdmin(admin);
                                                                setMenuTerbuka(null);
                                                            }}
                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                                                        >
                                                            <Eye size={16} />
                                                            Lihat Detail
                                                        </button>

                                                        <button
                                                            onClick={() => bukaEdit(admin)}
                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                                                        >
                                                            <Pencil size={16} />
                                                            Edit Data
                                                        </button>

                                                        <button
                                                            onClick={() => toggleStatus(admin.id)}
                                                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${
                                                                admin.status === 'Aktif'
                                                                    ? 'text-red-600'
                                                                    : 'text-green-600'
                                                            }`}
                                                        >
                                                            <Power size={16} />
                                                            {admin.status === 'Aktif'
                                                                ? 'Nonaktifkan'
                                                                : 'Aktifkan'}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredAdmins.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="px-5 py-12 text-center">
                                            <Users
                                                size={35}
                                                className="mx-auto text-slate-300"
                                            />
                                            <p className="mt-3 font-semibold text-slate-700">
                                                Administrator tidak ditemukan
                                            </p>
                                            <p className="mt-1 text-sm text-slate-400">
                                                Coba ubah kata kunci atau filter pencarian.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
                        Menampilkan {filteredAdmins.length} dari {admins.length} administrator
                    </div>
                </section>

                <p className="text-xs text-slate-400">
                    Catatan: Data administrator pada halaman ini masih berupa
                    simulasi. Penambahan, pengeditan, dan perubahan status belum
                    tersimpan ke database.
                </p>
            </div>

            <AdminModal
                open={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setSelectedAdmin(null);
                }}
                onSave={simpanAdmin}
                initialData={selectedAdmin}
            />

            <DetailModal
                admin={detailAdmin}
                onClose={() => setDetailAdmin(null)}
            />
        </DashboardLayout>
    );
}
