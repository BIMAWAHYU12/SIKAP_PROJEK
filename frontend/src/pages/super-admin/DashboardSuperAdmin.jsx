
import { useEffect, useState } from 'react';
import {
    Users,
    ShieldCheck,
    UserCog,
    FileText,
    AlertTriangle,
    Activity,
    Settings,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    UserPlus,
    ClipboardList,
    TrendingUp,
    Megaphone,
    MessageSquare,
    CalendarDays,
    Vote,
    RefreshCw,
    LoaderCircle,
    Info,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

// Mengambil array dari berbagai kemungkinan response Laravel.
const extractList = (response) => {
    const data = response?.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.data)) return data.data.data;

    return [];
};

const formatNumber = (value) => {
    if (value === null || value === undefined) return '—';

    return new Intl.NumberFormat('id-ID').format(value);
};

// Menu manajemen sistem
const managementMenus = [
    {
        title: 'Manajemen Pengguna',
        description: 'Lihat dan kelola akun masyarakat yang terdaftar.',
        icon: Users,
        color: 'blue',
        path: '/super-admin/pengguna',
    },
    {
        title: 'Manajemen Admin',
        description: 'Tambah dan kelola akun administrator.',
        icon: UserCog,
        color: 'orange',
        path: '/super-admin/admin',
    },
    {
        title: 'Hak Akses',
        description: 'Kelola peran dan hak akses pengguna sistem.',
        icon: ShieldCheck,
        color: 'green',
        path: '/super-admin/hak-akses',
    },
    {
        title: 'Monitoring Aktivitas',
        description: 'Pantau aktivitas pengguna dalam sistem.',
        icon: Activity,
        color: 'purple',
        path: '/super-admin/aktivitas',
    },
    {
        title: 'Laporan Sistem',
        description: 'Pantau laporan dan perkembangan sistem.',
        icon: ClipboardList,
        color: 'red',
        path: '/super-admin/laporan',
    },
    {
        title: 'Pengaturan Sistem',
        description: 'Kelola konfigurasi dan pengaturan aplikasi.',
        icon: Settings,
        color: 'slate',
        path: '/super-admin/pengaturan',
    },
    {
        title: 'Kelola Highlight Banner',
        description: 'Atur banner utama yang tampil di Beranda warga.',
        icon: Megaphone,
        color: 'orange',
        path: '/super-admin/banner',
    },
];

// Data grafik masih simulasi.
const activityChart = [
    { hari: 'Sen', aktivitas: 32 },
    { hari: 'Sel', aktivitas: 45 },
    { hari: 'Rab', aktivitas: 38 },
    { hari: 'Kam', aktivitas: 60 },
    { hari: 'Jum', aktivitas: 52 },
    { hari: 'Sab', aktivitas: 75 },
    { hari: 'Min', aktivitas: 65 },
];

// Data aktivitas masih simulasi.
const recentActivities = [
    {
        title: 'Pengguna baru terdaftar',
        description: 'Akun masyarakat baru berhasil dibuat.',
        time: 'Contoh aktivitas',
        status: 'Berhasil',
    },
    {
        title: 'Administrator ditambahkan',
        description: 'Akun administrator baru dibuat.',
        time: 'Contoh aktivitas',
        status: 'Berhasil',
    },
    {
        title: 'Laporan masyarakat diterima',
        description: 'Terdapat laporan baru yang perlu diperiksa.',
        time: 'Contoh aktivitas',
        status: 'Menunggu',
    },
    {
        title: 'Informasi resmi diperbarui',
        description: 'Data informasi publik berhasil diperbarui.',
        time: 'Contoh aktivitas',
        status: 'Berhasil',
    },
];

function StatisticCard({ item }) {
    const Icon = item.icon;

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        orange: 'bg-orange-50 text-orange-600',
        red: 'bg-red-50 text-red-600',
        purple: 'bg-purple-50 text-purple-600',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {item.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-slate-800">
                        {formatNumber(item.value)}
                    </h3>
                </div>

                <div className={`rounded-xl p-3 ${colorClasses[item.color]}`}>
                    <Icon size={23} />
                </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
                {item.description}
            </p>
        </div>
    );
}

function ManagementCard({ item }) {
    const Icon = item.icon;

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        orange: 'bg-orange-50 text-orange-600',
        green: 'bg-green-50 text-green-600',
        purple: 'bg-purple-50 text-purple-600',
        red: 'bg-red-50 text-red-600',
        slate: 'bg-slate-100 text-slate-600',
    };

    return (
        <Link
            to={item.path}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
        >
            <div className="flex items-start justify-between">
                <div className={`rounded-xl p-3 ${colorClasses[item.color]}`}>
                    <Icon size={23} />
                </div>

                <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:text-blue-600"
                />
            </div>

            <h3 className="mt-4 font-semibold text-slate-800">
                {item.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {item.description}
            </p>
        </Link>
    );
}

export default function DashboardSuperAdmin() {
    const { user } = useAuth();

    const [statistics, setStatistics] = useState({
        konten: null,
        postingan: null,
        petisi: null,
        polling: null,
        aksi: null,
        laporan: null,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const namaAdmin = user?.nama || 'Super Admin';

    const fetchStatistics = async () => {
        setLoading(true);
        setError('');

        const endpoints = [
            { key: 'konten', url: '/konten' },
            { key: 'postingan', url: '/postingan' },
            { key: 'petisi', url: '/petisi' },
            { key: 'polling', url: '/polling' },
            { key: 'aksi', url: '/aksi' },
            { key: 'laporan', url: '/laporan' },
        ];

        const results = await Promise.allSettled(
            endpoints.map((item) => api.get(item.url))
        );

        const updatedStatistics = {};

        let successCount = 0;

        results.forEach((result, index) => {
            const key = endpoints[index].key;

            if (result.status === 'fulfilled') {
                const list = extractList(result.value);

                updatedStatistics[key] = list.length;
                successCount++;
            } else {
                updatedStatistics[key] = null;

                console.error(
                    `Gagal mengambil data ${key}:`,
                    result.reason
                );
            }
        });

        setStatistics(updatedStatistics);

        if (successCount === 0) {
            setError(
                'Data dashboard gagal dimuat. Periksa koneksi backend dan hak akses akun.'
            );
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchStatistics();
    }, []);

    const statisticCards = [
        {
            title: 'Total Konten Resmi',
            value: statistics.konten,
            description: 'Berita dan informasi resmi',
            icon: FileText,
            color: 'blue',
        },
        {
            title: 'Total Postingan',
            value: statistics.postingan,
            description: 'Postingan warga dan admin',
            icon: MessageSquare,
            color: 'green',
        },
        {
            title: 'Total Petisi',
            value: statistics.petisi,
            description: 'Petisi yang tersedia dalam sistem',
            icon: ClipboardList,
            color: 'orange',
        },
        {
            title: 'Total Polling',
            value: statistics.polling,
            description: 'Polling yang tersedia dalam sistem',
            icon: Vote,
            color: 'purple',
        },
        {
            title: 'Agenda Aksi',
            value: statistics.aksi,
            description: 'Seluruh agenda panggung aksi',
            icon: CalendarDays,
            color: 'blue',
        },
        {
            title: 'Laporan Masuk',
            value: statistics.laporan,
            description: 'Laporan dari masyarakat',
            icon: AlertTriangle,
            color: 'red',
        },
    ];

    return (
        <DashboardLayout
            title="Dashboard Super Admin"
            subtitle="Pusat kendali dan monitoring keseluruhan sistem SIKAP."
        >
            <div className="space-y-8">

                {/* WELCOME BANNER */}
                <section className="relative overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="relative z-10 max-w-2xl">
                        <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                            Super Administrator
                        </span>

                        <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                            Selamat Datang, {namaAdmin}!
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-blue-100 md:text-base">
                            Kelola seluruh pengguna, administrator, dan
                            aktivitas sistem SIKAP melalui satu pusat kendali.
                        </p>

                        <Link
                            to="/super-admin/admin"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                        >
                            <UserPlus size={18} />
                            Kelola Administrator
                        </Link>
                    </div>

                    <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border-[30px] border-white/5" />

                    <div className="absolute -bottom-20 right-32 h-52 w-52 rounded-full border-[30px] border-white/5" />
                </section>

                {/* STATISTIK */}
                <section>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Ringkasan Sistem
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Gambaran umum data sistem SIKAP.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={fetchStatistics}
                            disabled={loading}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                        >
                            {loading ? (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                            ) : (
                                <RefreshCw size={16} />
                            )}
                            Refresh
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                            <AlertTriangle
                                size={18}
                                className="mt-0.5 shrink-0"
                            />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {statisticCards.map((item) => (
                            <StatisticCard
                                key={item.title}
                                item={{
                                    ...item,
                                    value: loading ? null : item.value,
                                }}
                            />
                        ))}
                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                        Statistik diambil dari data API SIKAP. Tanda —
                        menunjukkan data belum tersedia atau gagal dimuat.
                    </p>
                </section>

                {/* GRAFIK AKTIVITAS */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="mb-6">
                        <h2 className="font-bold text-slate-800">
                            Aktivitas Sistem
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Gambaran aktivitas selama tujuh hari terakhir.
                        </p>
                    </div>

                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activityChart}>
                                <defs>
                                    <linearGradient
                                        id="activityGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#2563eb"
                                            stopOpacity={0.2}
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#2563eb"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="hari"
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    width={35}
                                />

                                <Tooltip />

                                <Area
                                    type="monotone"
                                    dataKey="aktivitas"
                                    stroke="#2563eb"
                                    strokeWidth={3}
                                    fill="url(#activityGradient)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                        Grafik masih menggunakan data simulasi. Belum
                        terhubung dengan log aktivitas sistem.
                    </p>
                </section>

                {/* MANAJEMEN SISTEM */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Manajemen Sistem
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Akses seluruh pengaturan dan pengelolaan sistem.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {managementMenus.map((item) => (
                            <ManagementCard
                                key={item.title}
                                item={item}
                            />
                        ))}
                    </div>
                </section>

                {/* AKTIVITAS TERBARU */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-slate-800">
                                Aktivitas Sistem Terbaru
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Contoh riwayat aktivitas pengguna dan admin.
                            </p>
                        </div>

                        <Clock size={21} className="text-slate-400" />
                    </div>

                    <div className="divide-y divide-slate-100">
                        {recentActivities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        {activity.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {activity.description}
                                    </p>

                                    <p className="mt-2 text-xs text-slate-400">
                                        {activity.time}
                                    </p>
                                </div>

                                <span
                                    className={`inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                                        activity.status === 'Berhasil'
                                            ? 'bg-green-50 text-green-700'
                                            : 'bg-orange-50 text-orange-700'
                                    }`}
                                >
                                    {activity.status === 'Berhasil' && (
                                        <CheckCircle2 size={13} />
                                    )}

                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                        <Info size={16} className="mt-0.5 shrink-0" />
                        Riwayat aktivitas di atas hanya contoh tampilan dan
                        belum diambil dari database.
                    </div>
                </section>

                {/* INFORMASI HAK AKSES */}
                <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <div className="flex items-start gap-3">
                        <ShieldCheck
                            size={22}
                            className="mt-0.5 shrink-0 text-blue-600"
                        />

                        <div>
                            <h3 className="text-sm font-semibold text-blue-900">
                                Hak Akses Super Admin
                            </h3>

                            <p className="mt-1 text-sm leading-relaxed text-blue-700">
                                Super Admin memiliki wewenang tertinggi dalam
                                pengelolaan SIKAP, termasuk mengelola akun
                                administrator, pengguna, serta pengaturan sistem.
                                Gunakan akses ini secara bertanggung jawab.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </DashboardLayout>
    );
}
