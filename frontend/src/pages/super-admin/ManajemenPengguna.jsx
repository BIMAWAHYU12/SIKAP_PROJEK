
import { useMemo, useState } from 'react';

import {
    Search,
    Users,
    UserCheck,
    UserX,
    ShieldCheck,
    Eye,
    Ban,
    CheckCircle,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    Filter,
    Mail,
    CalendarDays,
    Phone,
    MapPin,
    Clock,
    UserRound,
    AlertCircle,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

// ========================================
// DATA MOCK PENGGUNA
// ========================================

const penggunaAwal = [
    {
        id: 1,
        nama: 'Andi Pratama',
        email: 'andi.pratama@email.com',
        telepon: '081234567890',
        jenis: 'Masyarakat Umum',
        status: 'aktif',
        verifikasi: 'terverifikasi',
        tanggal: '2026-11-20',
        lokasi: 'Bogor',
    },
    {
        id: 2,
        nama: 'Siti Rahmawati',
        email: 'siti.rahmawati@email.com',
        telepon: '081298765432',
        jenis: 'Mahasiswa',
        status: 'aktif',
        verifikasi: 'terverifikasi',
        tanggal: '2026-11-22',
        lokasi: 'Depok',
    },
    {
        id: 3,
        nama: 'Budi Santoso',
        email: 'budi.santoso@email.com',
        telepon: '082112223344',
        jenis: 'Masyarakat Umum',
        status: 'nonaktif',
        verifikasi: 'belum',
        tanggal: '2026-11-24',
        lokasi: 'Jakarta',
    },
    {
        id: 4,
        nama: 'Dewi Anggraini',
        email: 'dewi.anggraini@email.com',
        telepon: '085612345678',
        jenis: 'Mahasiswa',
        status: 'aktif',
        verifikasi: 'terverifikasi',
        tanggal: '2026-11-25',
        lokasi: 'Bogor',
    },
    {
        id: 5,
        nama: 'Rizky Maulana',
        email: 'rizky.maulana@email.com',
        telepon: '087812345678',
        jenis: 'Masyarakat Umum',
        status: 'aktif',
        verifikasi: 'belum',
        tanggal: '2026-11-26',
        lokasi: 'Depok',
    },
    {
        id: 6,
        nama: 'Nadia Putri',
        email: 'nadia.putri@email.com',
        telepon: '081345678901',
        jenis: 'Mahasiswa',
        status: 'aktif',
        verifikasi: 'terverifikasi',
        tanggal: '2026-11-27',
        lokasi: 'Bandung',
    },
    {
        id: 7,
        nama: 'Fajar Hidayat',
        email: 'fajar.hidayat@email.com',
        telepon: '082234567890',
        jenis: 'Masyarakat Umum',
        status: 'nonaktif',
        verifikasi: 'belum',
        tanggal: '2026-11-28',
        lokasi: 'Cibinong',
    },
    {
        id: 8,
        nama: 'Putri Amelia',
        email: 'putri.amelia@email.com',
        telepon: '085723456789',
        jenis: 'Mahasiswa',
        status: 'aktif',
        verifikasi: 'terverifikasi',
        tanggal: '2026-11-29',
        lokasi: 'Depok',
    },
];

// ========================================
// HELPER
// ========================================

function formatTanggal(tanggal) {
    return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function StatusBadge({ status }) {
    const styles = {
        aktif: 'bg-green-50 text-green-700 ring-green-200',
        nonaktif: 'bg-red-50 text-red-700 ring-red-200',
    };

    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status]}`}>
            {status === 'aktif' ? 'Aktif' : 'Nonaktif'}
        </span>
    );
}

function VerificationBadge({ status }) {
    return status === 'terverifikasi' ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200">
            <ShieldCheck size={13} />
            Terverifikasi
        </span>
    ) : (
        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200">
            Belum Verifikasi
        </span>
    );
}

function Avatar({ nama, size = 'normal' }) {
    const ukuran = size === 'large'
        ? 'h-16 w-16 text-xl'
        : 'h-10 w-10 text-sm';

    const inisial = nama
        .split(' ')
        .slice(0, 2)
        .map((kata) => kata[0])
        .join('')
        .toUpperCase();

    return (
        <div className={`${ukuran} flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-[#173F75]`}>
            {inisial}
        </div>
    );
}

// ========================================
// MODAL DETAIL PENGGUNA
// ========================================

function DetailModal({ pengguna, onClose, onToggleStatus, onDelete }) {
    if (!pengguna) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Detail Pengguna
                        </h2>
                        <p className="text-sm text-slate-500">
                            Informasi akun pengguna SIKAP
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex flex-col items-center border-b border-slate-100 pb-6 text-center">
                        <Avatar nama={pengguna.nama} size="large" />

                        <h3 className="mt-3 text-lg font-bold text-slate-800">
                            {pengguna.nama}
                        </h3>

                        <p className="text-sm text-slate-500">
                            {pengguna.jenis}
                        </p>

                        <div className="mt-3 flex flex-wrap justify-center gap-2">
                            <StatusBadge status={pengguna.status} />
                            <VerificationBadge status={pengguna.verifikasi} />
                        </div>
                    </div>

                    <div className="space-y-4 py-5">
                        <DetailItem
                            icon={Mail}
                            label="Email"
                            value={pengguna.email}
                        />

                        <DetailItem
                            icon={Phone}
                            label="Nomor Telepon"
                            value={pengguna.telepon}
                        />

                        <DetailItem
                            icon={MapPin}
                            label="Lokasi"
                            value={pengguna.lokasi}
                        />

                        <DetailItem
                            icon={CalendarDays}
                            label="Tanggal Bergabung"
                            value={formatTanggal(pengguna.tanggal)}
                        />

                        <DetailItem
                            icon={UserRound}
                            label="Jenis Pengguna"
                            value={pengguna.jenis}
                        />
                    </div>

                    <div className="flex flex-col gap-2 border-t border-slate-100 pt-5 sm:flex-row">
                        <button
                            onClick={() => onToggleStatus(pengguna.id)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
                                pengguna.status === 'aktif'
                                    ? 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                            }`}
                        >
                            {pengguna.status === 'aktif'
                                ? <><Ban size={16} /> Nonaktifkan</>
                                : <><CheckCircle size={16} /> Aktifkan</>}
                        </button>

                        <button
                            onClick={() => onDelete(pengguna.id)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
                        >
                            <Trash2 size={16} />
                            Hapus Pengguna
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DetailItem({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                <Icon size={17} />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="break-words text-sm font-medium text-slate-700">
                    {value}
                </p>
            </div>
        </div>
    );
}

// ========================================
// KARTU STATISTIK
// ========================================

function StatCard({ title, value, description, icon: Icon, color }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700',
        green: 'bg-green-50 text-green-700',
        red: 'bg-red-50 text-red-700',
        orange: 'bg-orange-50 text-orange-700',
    };

    return (
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <h3 className="mt-2 text-2xl font-extrabold text-slate-800">
                        {value}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                        {description}
                    </p>
                </div>

                <div className={`rounded-xl p-3 ${colors[color]}`}>
                    <Icon size={22} />
                </div>
            </div>
        </div>
    );
}

// ========================================
// HALAMAN MANAJEMEN PENGGUNA
// ========================================

export default function ManajemenPengguna() {
    const [pengguna, setPengguna] = useState(penggunaAwal);

    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('semua');
    const [filterJenis, setFilterJenis] = useState('semua');
    const [filterVerifikasi, setFilterVerifikasi] = useState('semua');

    const [selectedPengguna, setSelectedPengguna] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [notifikasi, setNotifikasi] = useState('');

    // ====================================
    // STATISTIK
    // ====================================

    const totalPengguna = pengguna.length;

    const totalAktif = pengguna.filter(
        (item) => item.status === 'aktif'
    ).length;

    const totalNonaktif = pengguna.filter(
        (item) => item.status === 'nonaktif'
    ).length;

    const totalTerverifikasi = pengguna.filter(
        (item) => item.verifikasi === 'terverifikasi'
    ).length;

    // ====================================
    // FILTER DAN SEARCH
    // ====================================

    const filteredPengguna = useMemo(() => {
        return pengguna.filter((item) => {
            const cocokSearch =
                item.nama.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase());

            const cocokStatus =
                filterStatus === 'semua' ||
                item.status === filterStatus;

            const cocokJenis =
                filterJenis === 'semua' ||
                item.jenis === filterJenis;

            const cocokVerifikasi =
                filterVerifikasi === 'semua' ||
                item.verifikasi === filterVerifikasi;

            return (
                cocokSearch &&
                cocokStatus &&
                cocokJenis &&
                cocokVerifikasi
            );
        });
    }, [
        pengguna,
        search,
        filterStatus,
        filterJenis,
        filterVerifikasi,
    ]);

    // ====================================
    // PAGINATION
    // ====================================

    const totalPages = Math.ceil(
        filteredPengguna.length / itemsPerPage
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const displayedPengguna = filteredPengguna.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // ====================================
    // UBAH STATUS
    // ====================================

    function toggleStatus(id) {
        const target = pengguna.find((item) => item.id === id);

        if (!target) return;

        const statusBaru =
            target.status === 'aktif' ? 'nonaktif' : 'aktif';

        setPengguna((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status: statusBaru }
                    : item
            )
        );

        setSelectedPengguna((prev) =>
            prev?.id === id
                ? { ...prev, status: statusBaru }
                : prev
        );

        setNotifikasi(
            statusBaru === 'aktif'
                ? 'Pengguna berhasil diaktifkan.'
                : 'Pengguna berhasil dinonaktifkan.'
        );

        setTimeout(() => setNotifikasi(''), 3000);
    }

    // ====================================
    // HAPUS PENGGUNA
    // ====================================

    function deletePengguna(id) {
        const konfirmasi = window.confirm(
            'Apakah lu yakin ingin menghapus pengguna ini?'
        );

        if (!konfirmasi) return;

        setPengguna((prev) =>
            prev.filter((item) => item.id !== id)
        );

        setSelectedPengguna(null);

        setNotifikasi('Pengguna berhasil dihapus.');

        setTimeout(() => setNotifikasi(''), 3000);
    }

    // ====================================
    // RESET HALAMAN SAAT FILTER BERUBAH
    // ====================================

    function handleSearch(value) {
        setSearch(value);
        setCurrentPage(1);
    }

    function handleFilterStatus(value) {
        setFilterStatus(value);
        setCurrentPage(1);
    }

    function handleFilterJenis(value) {
        setFilterJenis(value);
        setCurrentPage(1);
    }

    function handleFilterVerifikasi(value) {
        setFilterVerifikasi(value);
        setCurrentPage(1);
    }

    // ====================================
    // RENDER
    // ====================================

    return (
        <DashboardLayout
            title="Manajemen Pengguna"
            subtitle="Kelola akun, status, dan verifikasi pengguna SIKAP."
        >
            <div className="space-y-6">

                {/* HEADER */}

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Data Pengguna
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Pantau dan kelola seluruh akun pengguna platform SIKAP.
                        </p>
                    </div>
                </div>


                {/* NOTIFIKASI */}

                {notifikasi && (
                    <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                        <CheckCircle size={18} />
                        {notifikasi}
                    </div>
                )}


                {/* STATISTIK */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <StatCard
                        title="Total Pengguna"
                        value={totalPengguna}
                        description="Seluruh akun terdaftar"
                        icon={Users}
                        color="blue"
                    />

                    <StatCard
                        title="Pengguna Aktif"
                        value={totalAktif}
                        description="Akun yang aktif"
                        icon={UserCheck}
                        color="green"
                    />

                    <StatCard
                        title="Pengguna Nonaktif"
                        value={totalNonaktif}
                        description="Akun yang dinonaktifkan"
                        icon={UserX}
                        color="red"
                    />

                    <StatCard
                        title="Terverifikasi"
                        value={totalTerverifikasi}
                        description="Pengguna dengan verifikasi"
                        icon={ShieldCheck}
                        color="orange"
                    />

                </div>


                {/* INFORMASI PENGELOLAAN */}

                <div className="flex gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                    <div className="shrink-0 text-blue-700">
                        <AlertCircle size={21} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-blue-900">
                            Informasi Manajemen Pengguna
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-blue-700">
                            Super Admin dapat memantau data pengguna, memeriksa status verifikasi,
                            serta mengaktifkan atau menonaktifkan akun. Perubahan saat ini masih
                            menggunakan data simulasi frontend.
                        </p>
                    </div>
                </div>


                {/* TABEL DAN FILTER */}

                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

                    {/* HEADER TABEL */}

                    <div className="border-b border-slate-100 p-5">
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Daftar Pengguna
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    {filteredPengguna.length} pengguna ditemukan
                                </p>
                            </div>

                            <div className="relative w-full lg:max-w-xs">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    placeholder="Cari nama atau email..."
                                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                        </div>


                        {/* FILTER */}

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Filter size={17} />
                                Filter:
                            </div>

                            <select
                                value={filterStatus}
                                onChange={(e) => handleFilterStatus(e.target.value)}
                                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
                            >
                                <option value="semua">Semua Status</option>
                                <option value="aktif">Aktif</option>
                                <option value="nonaktif">Nonaktif</option>
                            </select>

                            <select
                                value={filterJenis}
                                onChange={(e) => handleFilterJenis(e.target.value)}
                                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
                            >
                                <option value="semua">Semua Jenis</option>
                                <option value="Mahasiswa">Mahasiswa</option>
                                <option value="Masyarakat Umum">Masyarakat Umum</option>
                            </select>

                            <select
                                value={filterVerifikasi}
                                onChange={(e) => handleFilterVerifikasi(e.target.value)}
                                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
                            >
                                <option value="semua">Semua Verifikasi</option>
                                <option value="terverifikasi">Terverifikasi</option>
                                <option value="belum">Belum Verifikasi</option>
                            </select>

                        </div>
                    </div>


                    {/* TABEL */}

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">

                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Pengguna
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Jenis
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Verifikasi
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Status
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Bergabung
                                    </th>

                                    <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wide text-slate-500">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {displayedPengguna.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="transition hover:bg-slate-50/70"
                                    >

                                        {/* PENGGUNA */}

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <Avatar nama={item.nama} />

                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {item.nama}
                                                    </p>

                                                    <p className="text-xs text-slate-500">
                                                        {item.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* JENIS */}

                                        <td className="px-5 py-4">
                                            <span className="text-sm text-slate-600">
                                                {item.jenis}
                                            </span>
                                        </td>

                                        {/* VERIFIKASI */}

                                        <td className="px-5 py-4">
                                            <VerificationBadge status={item.verifikasi} />
                                        </td>

                                        {/* STATUS */}

                                        <td className="px-5 py-4">
                                            <StatusBadge status={item.status} />
                                        </td>

                                        {/* TANGGAL */}

                                        <td className="px-5 py-4">
                                            <span className="text-sm text-slate-600">
                                                {formatTanggal(item.tanggal)}
                                            </span>
                                        </td>

                                        {/* AKSI */}

                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => setSelectedPengguna(item)}
                                                    title="Lihat detail"
                                                    className="rounded-lg bg-blue-50 p-2 text-blue-700 transition hover:bg-blue-100"
                                                >
                                                    <Eye size={17} />
                                                </button>

                                                <button
                                                    onClick={() => toggleStatus(item.id)}
                                                    title={item.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                                                    className={`rounded-lg p-2 transition ${
                                                        item.status === 'aktif'
                                                            ? 'bg-orange-50 text-orange-600 hover:bg-orange-100'
                                                            : 'bg-green-50 text-green-600 hover:bg-green-100'
                                                    }`}
                                                >
                                                    {item.status === 'aktif'
                                                        ? <Ban size={17} />
                                                        : <CheckCircle size={17} />}
                                                </button>

                                                <button
                                                    onClick={() => deletePengguna(item.id)}
                                                    title="Hapus pengguna"
                                                    className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {displayedPengguna.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-5 py-14 text-center"
                                        >
                                            <div className="flex flex-col items-center">
                                                <Users
                                                    size={35}
                                                    className="text-slate-300"
                                                />

                                                <p className="mt-3 text-sm font-semibold text-slate-600">
                                                    Pengguna tidak ditemukan
                                                </p>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    Coba ubah kata kunci atau filter pencarian.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>


                    {/* PAGINATION */}

                    <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">

                        <p className="text-xs text-slate-500">
                            Menampilkan{' '}
                            {filteredPengguna.length === 0 ? 0 : startIndex + 1}
                            {' '}-{' '}
                            {Math.min(startIndex + itemsPerPage, filteredPengguna.length)}
                            {' '}dari {filteredPengguna.length} pengguna
                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage <= 1}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={17} />
                            </button>

                            <span className="px-3 text-sm font-semibold text-slate-600">
                                {totalPages === 0 ? 0 : currentPage} / {totalPages}
                            </span>

                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage >= totalPages}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={17} />
                            </button>

                        </div>
                    </div>

                </div>

            </div>


            {/* MODAL DETAIL */}

            <DetailModal
                pengguna={selectedPengguna}
                onClose={() => setSelectedPengguna(null)}
                onToggleStatus={toggleStatus}
                onDelete={deletePengguna}
            />

        </DashboardLayout>
    );
}
