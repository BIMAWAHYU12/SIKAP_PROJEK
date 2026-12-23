
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Activity,
    Search,
    RefreshCw,
    CalendarDays,
    UserRound,
    ShieldCheck,
    CheckCircle2,
    XCircle,
    Clock3,
    Eye,
    X,
    ChevronLeft,
    ChevronRight,
    Filter,
    AlertCircle,
    LoaderCircle,
    Globe,
    Mail,
    Monitor,
    FileText,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const formatTanggalSingkat = (tanggal) => {
    if (!tanggal) return '-';

    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const labelRole = (role) => {
    const roles = {
        super_admin: 'Super Admin',
        admin: 'Administrator',
        user: 'Warga',
    };

    return roles[role] || role || 'Tidak diketahui';
};

const labelStatus = (status) => {
    if (status === 'berhasil') return 'Berhasil';
    if (status === 'gagal') return 'Gagal';

    return status || 'Tidak diketahui';
};

const getRoleStyle = (role) => {
    switch (role) {
        case 'super_admin':
            return 'bg-purple-50 text-purple-700 border-purple-200';
        case 'admin':
            return 'bg-blue-50 text-blue-700 border-blue-200';
        case 'user':
            return 'bg-slate-100 text-slate-600 border-slate-200';
        default:
            return 'bg-gray-100 text-gray-600 border-gray-200';
    }
};

const getStatusStyle = (status) => {
    if (status === 'berhasil') {
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }

    if (status === 'gagal') {
        return 'bg-red-50 text-red-700 border-red-200';
    }

    return 'bg-gray-100 text-gray-600 border-gray-200';
};

const normalisasiAktivitas = (item) => ({
    id: item.id,
    nama: item.nama_pengguna || item.nama || 'Pengguna tidak diketahui',
    email: item.email_pengguna || item.email || '-',
    role: item.peran || item.role || null,
    aktivitas: item.aktivitas || '-',
    kategori: item.kategori || 'Lainnya',
    detail: item.detail || '-',
    waktu: item.created_at || item.waktu || item.dibuat_pada || null,
    status: item.status || 'berhasil',
    ip: item.ip_address || item.ip || '-',
    userAgent: item.user_agent || '-',
});

export default function MonitoringAktivitas() {
    const [aktivitas, setAktivitas] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        hari_ini: 0,
        berhasil: 0,
        gagal: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    const [search, setSearch] = useState('');
    const [filterRole, setFilterRole] = useState('');
    const [filterKategori, setFilterKategori] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterTanggal, setFilterTanggal] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [totalData, setTotalData] = useState(0);

    const [selectedAktivitas, setSelectedAktivitas] = useState(null);

    const ambilAktivitas = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError('');

            const response = await api.get('/super-admin/aktivitas', {
                params: {
                    page: currentPage,
                    q: search || undefined,
                    role: filterRole || undefined,
                    kategori: filterKategori || undefined,
                    status: filterStatus || undefined,
                    tanggal: filterTanggal || undefined,
                },
            });

            const hasil = response.data;

            // Mendukung format Laravel paginator:
            // { data: { data: [...], current_page, last_page, total }, stats: {...} }
            const paginator = hasil.data;

            let daftarData = [];

            if (Array.isArray(paginator)) {
                daftarData = paginator;
            } else if (Array.isArray(paginator?.data)) {
                daftarData = paginator.data;
            } else if (Array.isArray(hasil.data)) {
                daftarData = hasil.data;
            } else if (Array.isArray(hasil)) {
                daftarData = hasil;
            }

            setAktivitas(daftarData.map(normalisasiAktivitas));

            setCurrentPage(
                Number(paginator?.current_page || currentPage)
            );

            setLastPage(
                Number(paginator?.last_page || 1)
            );

            setTotalData(
                Number(paginator?.total ?? daftarData.length)
            );

            if (hasil.stats) {
                setStats({
                    total: Number(hasil.stats.total || 0),
                    hari_ini: Number(
                        hasil.stats.hari_ini || hasil.stats.hari_ini_total || 0
                    ),
                    berhasil: Number(hasil.stats.berhasil || 0),
                    gagal: Number(hasil.stats.gagal || 0),
                });
            } else {
                setStats({
                    total: Number(paginator?.total || daftarData.length),
                    hari_ini: 0,
                    berhasil: 0,
                    gagal: 0,
                });
            }
        } catch (err) {
            console.error('Gagal mengambil aktivitas:', err);

            setError(
                err.response?.data?.message ||
                'Gagal mengambil data aktivitas. Periksa koneksi API dan coba lagi.'
            );

            setAktivitas([]);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [
        currentPage,
        search,
        filterRole,
        filterKategori,
        filterStatus,
        filterTanggal,
    ]);

    useEffect(() => {
        ambilAktivitas();
    }, [ambilAktivitas]);

    const ubahFilter = (setter, value) => {
        setter(value);
        setCurrentPage(1);
    };

    const resetFilter = () => {
        setSearch('');
        setFilterRole('');
        setFilterKategori('');
        setFilterStatus('');
        setFilterTanggal('');
        setCurrentPage(1);
    };

    const adaFilter = useMemo(() => {
        return Boolean(
            search ||
            filterRole ||
            filterKategori ||
            filterStatus ||
            filterTanggal
        );
    }, [
        search,
        filterRole,
        filterKategori,
        filterStatus,
        filterTanggal,
    ]);

    const gantiHalaman = (page) => {
        if (page < 1 || page > lastPage) return;
        setCurrentPage(page);
    };

    const statistik = [
        {
            label: 'Total Aktivitas',
            value: stats.total,
            icon: Activity,
            color: 'bg-blue-50 text-blue-600',
            description: 'Seluruh aktivitas tercatat',
        },
        {
            label: 'Aktivitas Hari Ini',
            value: stats.hari_ini,
            icon: CalendarDays,
            color: 'bg-orange-50 text-orange-600',
            description: 'Aktivitas pada hari ini',
        },
        {
            label: 'Berhasil',
            value: stats.berhasil,
            icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-600',
            description: 'Aktivitas yang berhasil',
        },
        {
            label: 'Gagal',
            value: stats.gagal,
            icon: XCircle,
            color: 'bg-red-50 text-red-600',
            description: 'Aktivitas yang gagal',
        },
    ];

    return (
        <DashboardLayout
            title="Monitoring Aktivitas"
            subtitle="Pantau dan tinjau aktivitas pengguna dalam sistem SIKAP."
        >
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Riwayat Aktivitas Sistem
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Data aktivitas yang tercatat dari penggunaan aplikasi.
                        </p>
                    </div>

                    <button
                        onClick={() => ambilAktivitas(true)}
                        disabled={loading || refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? 'animate-spin' : ''}
                        />
                        Muat Ulang
                    </button>
                </div>

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statistik.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">
                                            {item.label}
                                        </p>

                                        <h3 className="mt-2 text-2xl font-bold text-slate-800">
                                            {loading ? '...' : item.value.toLocaleString('id-ID')}
                                        </h3>
                                    </div>

                                    <div className={`rounded-xl p-3 ${item.color}`}>
                                        <Icon size={21} />
                                    </div>
                                </div>

                                <p className="mt-3 text-xs text-slate-400">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* INFORMASI */}
                <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <ShieldCheck
                        size={20}
                        className="mt-0.5 shrink-0 text-blue-600"
                    />

                    <div>
                        <p className="text-sm font-semibold text-blue-800">
                            Informasi Monitoring
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-blue-700">
                            Halaman ini menampilkan aktivitas yang berhasil dicatat
                            oleh sistem, termasuk aktivitas akun dan perubahan data.
                            Aktivitas sebelum fitur pencatatan diterapkan tidak
                            otomatis muncul di sini.
                        </p>
                    </div>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-2">
                            <AlertCircle
                                size={19}
                                className="mt-0.5 shrink-0 text-red-600"
                            />
                            <p className="text-sm text-red-700">
                                {error}
                            </p>
                        </div>

                        <button
                            onClick={() => ambilAktivitas(true)}
                            className="shrink-0 text-sm font-semibold text-red-700 hover:underline"
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}

                {/* FILTER DAN TABEL */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b border-slate-100 p-5">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <Filter size={18} className="text-slate-500" />
                                <h3 className="font-bold text-slate-800">
                                    Filter Aktivitas
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">

                                {/* PENCARIAN */}
                                <div className="relative xl:col-span-2">
                                    <Search
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) =>
                                            ubahFilter(setSearch, e.target.value)
                                        }
                                        placeholder="Cari nama, email, aktivitas..."
                                        className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* ROLE */}
                                <select
                                    value={filterRole}
                                    onChange={(e) =>
                                        ubahFilter(setFilterRole, e.target.value)
                                    }
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
                                >
                                    <option value="">Semua Role</option>
                                    <option value="user">Warga</option>
                                    <option value="admin">Administrator</option>
                                    <option value="super_admin">Super Admin</option>
                                </select>

                                {/* KATEGORI */}
                                <select
                                    value={filterKategori}
                                    onChange={(e) =>
                                        ubahFilter(setFilterKategori, e.target.value)
                                    }
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
                                >
                                    <option value="">Semua Kategori</option>
                                    <option value="Autentikasi">Autentikasi</option>
                                    <option value="Akun">Akun</option>
                                    <option value="Informasi">Informasi</option>
                                    <option value="Partisipasi">Partisipasi</option>
                                    <option value="Media Sosial">Media Sosial</option>
                                    <option value="Moderasi">Moderasi</option>
                                    <option value="Manajemen Pengguna">Manajemen Pengguna</option>
                                    <option value="Sistem">Sistem</option>
                                </select>

                                {/* STATUS */}
                                <select
                                    value={filterStatus}
                                    onChange={(e) =>
                                        ubahFilter(setFilterStatus, e.target.value)
                                    }
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
                                >
                                    <option value="">Semua Status</option>
                                    <option value="berhasil">Berhasil</option>
                                    <option value="gagal">Gagal</option>
                                </select>

                                {/* TANGGAL */}
                                <div className="relative">
                                    <CalendarDays
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="date"
                                        value={filterTanggal}
                                        onChange={(e) =>
                                            ubahFilter(setFilterTanggal, e.target.value)
                                        }
                                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-2 text-sm text-slate-600 outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {adaFilter && (
                                <div className="flex justify-end">
                                    <button
                                        onClick={resetFilter}
                                        className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                                    >
                                        Reset Filter
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* HEADER TABEL */}
                    <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="font-bold text-slate-800">
                                Daftar Aktivitas
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Menampilkan {aktivitas.length} data pada halaman ini
                                dari {totalData.toLocaleString('id-ID')} aktivitas.
                            </p>
                        </div>
                    </div>

                    {/* ISI TABEL */}
                    <div className="overflow-x-auto">

                        {loading ? (
                            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                                <LoaderCircle
                                    size={32}
                                    className="animate-spin text-blue-600"
                                />
                                <p className="text-sm text-slate-500">
                                    Mengambil data aktivitas...
                                </p>
                            </div>
                        ) : aktivitas.length === 0 ? (
                            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                                <div className="mb-3 rounded-full bg-slate-100 p-4">
                                    <Activity size={28} className="text-slate-400" />
                                </div>

                                <h4 className="font-semibold text-slate-700">
                                    Belum Ada Aktivitas
                                </h4>

                                <p className="mt-1 max-w-sm text-sm text-slate-500">
                                    Belum ada data aktivitas yang sesuai dengan
                                    pencarian atau filter yang digunakan.
                                </p>
                            </div>
                        ) : (
                            <table className="w-full min-w-[900px] text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        <th className="px-5 py-4">Pengguna</th>
                                        <th className="px-5 py-4">Aktivitas</th>
                                        <th className="px-5 py-4">Kategori</th>
                                        <th className="px-5 py-4">Waktu</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4 text-center">Detail</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {aktivitas.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-slate-50"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                                        <UserRound size={18} />
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-semibold text-slate-800">
                                                            {item.nama}
                                                        </p>

                                                        <p className="mt-0.5 text-xs text-slate-500">
                                                            {item.email}
                                                        </p>

                                                        <span className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getRoleStyle(item.role)}`}>
                                                            {labelRole(item.role)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-semibold text-slate-700">
                                                    {item.aktivitas}
                                                </p>

                                                <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                                                    {item.detail}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                    {item.kategori}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Clock3 size={15} className="text-slate-400" />
                                                    {formatTanggalSingkat(item.waktu)}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(item.status)}`}>
                                                    {item.status === 'berhasil' ? (
                                                        <CheckCircle2 size={13} />
                                                    ) : (
                                                        <XCircle size={13} />
                                                    )}
                                                    {labelStatus(item.status)}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-center">
                                                <button
                                                    onClick={() => setSelectedAktivitas(item)}
                                                    title="Lihat detail"
                                                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <Eye size={17} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>

                    {/* PAGINATION */}
                    {!loading && aktivitas.length > 0 && (
                        <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-slate-500">
                                Halaman {currentPage} dari {lastPage}
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => gantiHalaman(currentPage - 1)}
                                    disabled={currentPage <= 1}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={16} />
                                    Sebelumnya
                                </button>

                                <button
                                    onClick={() => gantiHalaman(currentPage + 1)}
                                    disabled={currentPage >= lastPage}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Selanjutnya
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL DETAIL */}
            {selectedAktivitas && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
                    onClick={() => setSelectedAktivitas(null)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">
                                    Detail Aktivitas
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Informasi lengkap aktivitas pengguna.
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedAktivitas(null)}
                                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-5 p-6">

                            {/* PENGGUNA */}
                            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                    <UserRound size={22} />
                                </div>

                                <div className="min-w-0">
                                    <p className="font-bold text-slate-800">
                                        {selectedAktivitas.nama}
                                    </p>
                                    <p className="mt-0.5 break-all text-sm text-slate-500">
                                        {selectedAktivitas.email}
                                    </p>
                                    <span className={`mt-2 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${getRoleStyle(selectedAktivitas.role)}`}>
                                        {labelRole(selectedAktivitas.role)}
                                    </span>
                                </div>
                            </div>

                            {/* INFORMASI AKTIVITAS */}
                            <div className="space-y-4">
                                <div>
                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Aktivitas
                                    </p>
                                    <p className="text-sm font-semibold text-slate-800">
                                        {selectedAktivitas.aktivitas}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Detail
                                    </p>
                                    <div className="rounded-xl border border-slate-200 bg-white p-3">
                                        <div className="flex items-start gap-2">
                                            <FileText size={17} className="mt-0.5 shrink-0 text-slate-400" />
                                            <p className="text-sm leading-relaxed text-slate-600">
                                                {selectedAktivitas.detail}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            Kategori
                                        </p>
                                        <p className="text-sm font-medium text-slate-700">
                                            {selectedAktivitas.kategori}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            Status
                                        </p>
                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(selectedAktivitas.status)}`}>
                                            {selectedAktivitas.status === 'berhasil' ? (
                                                <CheckCircle2 size={13} />
                                            ) : (
                                                <XCircle size={13} />
                                            )}
                                            {labelStatus(selectedAktivitas.status)}
                                        </span>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            Waktu
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-slate-700">
                                            <CalendarDays size={15} className="text-slate-400" />
                                            {formatTanggal(selectedAktivitas.waktu)}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            Alamat IP
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-slate-700">
                                            <Globe size={15} className="text-slate-400" />
                                            {selectedAktivitas.ip}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        User Agent
                                    </p>
                                    <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3">
                                        <Monitor size={16} className="mt-0.5 shrink-0 text-slate-400" />
                                        <p className="break-all text-xs leading-relaxed text-slate-600">
                                            {selectedAktivitas.userAgent}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-slate-100 px-6 py-4">
                            <button
                                onClick={() => setSelectedAktivitas(null)}
                                className="w-full rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
