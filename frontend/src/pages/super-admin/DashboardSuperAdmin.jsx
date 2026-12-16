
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

const statistics = [
    {
        title: 'Total Pengguna',
        value: '1.250',
        description: 'Seluruh akun terdaftar',
        icon: Users,
        color: 'blue',
        trend: '+12 bulan ini',
    },
    {
        title: 'Total Administrator',
        value: '12',
        description: 'Admin aktif dalam sistem',
        icon: ShieldCheck,
        color: 'green',
        trend: 'Seluruh admin',
    },
    {
        title: 'Total Informasi',
        value: '86',
        description: 'Informasi telah diterbitkan',
        icon: FileText,
        color: 'orange',
        trend: '+8 bulan ini',
    },
    {
        title: 'Laporan Masuk',
        value: '18',
        description: 'Laporan dari masyarakat',
        icon: AlertTriangle,
        color: 'red',
        trend: '5 perlu ditinjau',
    },
];

const managementMenus = [
    {
        title: 'Manajemen Pengguna',
        description: 'Lihat, kelola, dan pantau akun masyarakat.',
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
        description: 'Atur peran dan hak akses pengguna sistem.',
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

const recentActivities = [
    {
        title: 'Pengguna baru terdaftar',
        description: 'Akun masyarakat baru berhasil dibuat.',
        time: '10 menit lalu',
        status: 'Berhasil',
    },
    {
        title: 'Administrator ditambahkan',
        description: 'Akun administrator baru dibuat.',
        time: '1 jam lalu',
        status: 'Berhasil',
    },
    {
        title: 'Laporan masyarakat diterima',
        description: 'Terdapat laporan baru yang perlu diperiksa.',
        time: '2 jam lalu',
        status: 'Menunggu',
    },
    {
        title: 'Informasi resmi diperbarui',
        description: 'Data informasi publik berhasil diperbarui.',
        time: '4 jam lalu',
        status: 'Berhasil',
    },
];

const activityChart = [
    { hari: 'Sen', aktivitas: 32 },
    { hari: 'Sel', aktivitas: 45 },
    { hari: 'Rab', aktivitas: 38 },
    { hari: 'Kam', aktivitas: 60 },
    { hari: 'Jum', aktivitas: 52 },
    { hari: 'Sab', aktivitas: 75 },
    { hari: 'Min', aktivitas: 65 },
];

function StatisticCard({ item }) {
    const Icon = item.icon;

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        orange: 'bg-orange-50 text-orange-600',
        red: 'bg-red-50 text-red-600',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {item.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-slate-800">
                        {item.value}
                    </h3>
                </div>

                <div className={`rounded-xl p-3 ${colorClasses[item.color]}`}>
                    <Icon size={23} />
                </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
                {item.description}
            </p>

            <p className="mt-3 flex items-center gap-1 text-xs font-medium text-blue-700">
                <TrendingUp size={14} />
                {item.trend}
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

    const namaAdmin = user?.nama || 'Super Admin';

    return (
        <DashboardLayout
            title="Dashboard Super Admin"
            subtitle="Pusat kendali dan monitoring keseluruhan sistem SIKAP."
        >
            <div className="space-y-8">

                {/* Welcome Banner */}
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

                {/* Statistics */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Ringkasan Sistem
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Gambaran umum data dan aktivitas sistem SIKAP.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {statistics.map((item) => (
                            <StatisticCard
                                key={item.title}
                                item={item}
                            />
                        ))}
                    </div>
                </section>

                {/* Activity Chart */}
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
                        Data grafik masih berupa simulasi.
                    </p>
                </section>

                {/* Management */}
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

                {/* Recent Activities */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-slate-800">
                                Aktivitas Sistem Terbaru
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Riwayat aktivitas pengguna dan administrator.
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
                </section>

                {/* System Information */}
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
