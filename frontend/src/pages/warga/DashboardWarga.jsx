
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Newspaper,
    MessageSquareText,
    Vote,
    Handshake,
    LifeBuoy,
    Megaphone,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    TrendingUp,
    Users,
    FileText,
    CheckCircle2,
    Clock3,
    MapPin,
    ThumbsUp,
    Minus,
    ThumbsDown,
    ClipboardList,
    BarChart3,
} from 'lucide-react';

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from 'recharts';

import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';

// DATA STATIS
const highlights = [
    {
        category: 'PENGUMUMAN',
        title: 'Partisipasi Publik untuk Lingkungan yang Lebih Baik',
        description:
            'Mari berkontribusi dalam menyampaikan aspirasi dan mengawal kebijakan publik.',
        date: '30 November 2026',
        color: 'bg-blue-700',
    },
    {
        category: 'INFORMASI PUBLIK',
        title: 'Wujudkan Pemerintahan yang Transparan',
        description:
            'Pantau perkembangan petisi, polling, dan berbagai kegiatan publik melalui SIKAP.',
        date: '28 November 2026',
        color: 'bg-[#24558B]',
    },
    {
        category: 'KEGIATAN',
        title: 'Suara Masyarakat, Dasar Perubahan',
        description:
            'Setiap aspirasi memiliki arti. Sampaikan pendapat Anda melalui platform SIKAP.',
        date: '25 November 2026',
        color: 'bg-slate-700',
    },
];

const satisfactionData = [
    { month: 'Jun', satisfaction: 62 },
    { month: 'Jul', satisfaction: 68 },
    { month: 'Agu', satisfaction: 65 },
    { month: 'Sep', satisfaction: 72 },
    { month: 'Okt', satisfaction: 76 },
    { month: 'Nov', satisfaction: 82 },
];

const complaintSectors = [
    { name: 'Pendidikan', percentage: 38, color: 'bg-blue-600' },
    { name: 'Fasilitas Umum', percentage: 27, color: 'bg-orange-500' },
    { name: 'Lingkungan', percentage: 19, color: 'bg-emerald-500' },
];

const petitions = [
    {
        title: 'Perbaikan Fasilitas Jalan Umum',
        signatures: 1250,
        target: 1500,
        status: 'Berpengaruh',
        color: 'text-emerald-700 bg-emerald-50',
    },
    {
        title: 'Peningkatan Kualitas Pendidikan',
        signatures: 680,
        target: 1200,
        status: 'Dalam Proses',
        color: 'text-orange-700 bg-orange-50',
    },
    {
        title: 'Penambahan Ruang Terbuka Hijau',
        signatures: 320,
        target: 1000,
        status: 'Belum Berdampak',
        color: 'text-slate-600 bg-slate-100',
    },
];

const polls = [
    {
        title: 'Prioritas pembangunan fasilitas publik',
        result: 'Diterima',
        percentage: 78,
        color: 'text-emerald-700 bg-emerald-50',
    },
    {
        title: 'Evaluasi layanan transportasi umum',
        result: 'Belum Ditindaklanjuti',
        percentage: 64,
        color: 'text-orange-700 bg-orange-50',
    },
];

const actions = [
    {
        title: 'Aksi Peduli Lingkungan',
        location: 'Alun-alun Kota',
        time: '09.00 - 12.00 WIB',
        participants: 120,
        status: 'Berlangsung',
    },
    {
        title: 'Diskusi Aspirasi Pendidikan',
        location: 'Gedung Serbaguna',
        time: '13.00 - 15.00 WIB',
        participants: 85,
        status: 'Akan Dimulai',
    },
];

const services = [
    {
        title: 'Informasi Resmi',
        description: 'Berita dan pengumuman resmi pemerintah.',
        icon: Newspaper,
        color: 'blue',
        path: '/informasi',
    },
    {
        title: 'Aspirasi Warga',
        description: 'Sampaikan ide, kritik, dan masukan.',
        icon: MessageSquareText,
        color: 'orange',
        path: '/media-sosial',
    },
    {
        title: 'Panggung Aksi',
        description: 'Temukan kegiatan dan aksi masyarakat.',
        icon: Vote,
        color: 'blue',
        path: '/panggung-aksi',
    },
    {
        title: 'Bantuan Darurat',
        description: 'Akses layanan bantuan dan informasi darurat.',
        icon: LifeBuoy,
        color: 'orange',
        path: '/bantuan-darurat',
    },
];

export default function DashboardWarga() {
    const { user } = useAuth();
    const [activeSlide, setActiveSlide] = useState(0);
    const [selectedVote, setSelectedVote] = useState(null);

    const firstName = user?.nama?.split(' ')[0] || 'Warga';

    const nextSlide = () => {
        setActiveSlide((prev) => (prev + 1) % highlights.length);
    };

    const prevSlide = () => {
        setActiveSlide(
            (prev) => (prev - 1 + highlights.length) % highlights.length
        );
    };

    const currentHighlight = highlights[activeSlide];

    const totalPetitions = petitions.length;
    const totalSignatures = petitions.reduce(
        (total, petition) => total + petition.signatures,
        0
    );

    return (
        <DashboardLayout
            title="Beranda"
            subtitle="Ringkasan aktivitas dan partisipasi publik"
        >
            <div className="space-y-8">

                {/* SAMBUTAN */}
                <WelcomeBanner name={firstName} />

                {/* HIGHLIGHT INFORMASI */}
                <section>
                    <SectionHeading
                        title="Highlight Informasi"
                        subtitle="Informasi dan pengumuman penting untuk masyarakat."
                    />

                    <div
                        className={`relative overflow-hidden rounded-2xl p-6 text-white md:p-8 ${currentHighlight.color}`}
                    >
                        <div className="relative z-10 max-w-2xl">
                            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-wide">
                                {currentHighlight.category}
                            </span>

                            <h2 className="mt-5 text-xl font-bold leading-snug md:text-2xl">
                                {currentHighlight.title}
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
                                {currentHighlight.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-4">
                                <Link
                                    to="/informasi"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
                                >
                                    Baca Selengkapnya
                                    <ArrowUpRight size={16} />
                                </Link>

                                <span className="text-xs text-white/70">
                                    {currentHighlight.date}
                                </span>
                            </div>
                        </div>

                        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

                        <div className="absolute bottom-5 right-6 z-10 flex items-center gap-2">
                            <button
                                onClick={prevSlide}
                                aria-label="Informasi sebelumnya"
                                className="rounded-lg border border-white/30 bg-white/10 p-2 transition hover:bg-white/20"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <button
                                onClick={nextSlide}
                                aria-label="Informasi selanjutnya"
                                className="rounded-lg border border-white/30 bg-white/10 p-2 transition hover:bg-white/20"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>

                        <div className="absolute bottom-7 left-6 z-10 flex gap-1.5 md:left-auto md:right-28">
                            {highlights.map((item, index) => (
                                <button
                                    key={item.title}
                                    onClick={() => setActiveSlide(index)}
                                    aria-label={`Pilih informasi ${index + 1}`}
                                    className={`h-1.5 rounded-full transition-all ${
                                        activeSlide === index
                                            ? 'w-7 bg-white'
                                            : 'w-2 bg-white/40'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* RINGKASAN STATISTIK */}
                <section>
                    <SectionHeading
                        title="Ringkasan Partisipasi"
                        subtitle="Gambaran aktivitas publik dalam SIKAP."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            icon={Users}
                            title="Total Partisipasi"
                            value="2.540"
                            description="Warga berpartisipasi"
                            color="blue"
                        />

                        <StatCard
                            icon={FileText}
                            title="Petisi Aktif"
                            value="12"
                            description="Petisi sedang berjalan"
                            color="orange"
                        />

                        <StatCard
                            icon={BarChart3}
                            title="Polling Aktif"
                            value="5"
                            description="Polling terbuka"
                            color="green"
                        />

                        <StatCard
                            icon={CalendarDays}
                            title="Kegiatan Publik"
                            value="8"
                            description="Agenda tersedia"
                            color="purple"
                        />
                    </div>
                </section>

                {/* BAROMETER KEPUASAN */}
                <section>
                    <SectionHeading
                        title="Barometer Kepuasan Publik"
                        subtitle="Pantau tingkat kepuasan masyarakat terhadap pelayanan publik."
                    />

                    <div className="grid gap-5 xl:grid-cols-3">

                        {/* GRAFIK */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Tingkat Kepuasan Masyarakat
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Tren kepuasan selama 6 bulan terakhir
                                    </p>
                                </div>

                                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">
                                    82% Puas
                                </span>
                            </div>

                            <div className="mt-6 h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart
                                        data={satisfactionData}
                                        margin={{
                                            top: 10,
                                            right: 10,
                                            left: -20,
                                            bottom: 0,
                                        }}
                                    >
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#E2E8F0"
                                        />

                                        <XAxis
                                            dataKey="month"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748B', fontSize: 12 }}
                                        />

                                        <YAxis
                                            domain={[0, 100]}
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#64748B', fontSize: 12 }}
                                            tickFormatter={(value) => `${value}%`}
                                        />

                                        <Tooltip
                                            formatter={(value) => [
                                                `${value}%`,
                                                'Kepuasan',
                                            ]}
                                        />

                                        <Line
                                            type="monotone"
                                            dataKey="satisfaction"
                                            stroke="#2563EB"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                                fill: '#2563EB',
                                                strokeWidth: 2,
                                                stroke: '#FFFFFF',
                                            }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* SEKTOR PENGADUAN */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h3 className="font-bold text-slate-800">
                                Top 3 Sektor Pengaduan
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Sektor yang paling banyak disoroti.
                            </p>

                            <div className="mt-6 space-y-5">
                                {complaintSectors.map((sector, index) => (
                                    <div key={sector.name}>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <span className="text-sm font-medium text-slate-700">
                                                {index + 1}. {sector.name}
                                            </span>

                                            <span className="text-sm font-bold text-slate-800">
                                                {sector.percentage}%
                                            </span>
                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className={`h-full rounded-full ${sector.color}`}
                                                style={{
                                                    width: `${sector.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-6 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
                                Data merupakan contoh statistik untuk tampilan
                                awal SIKAP.
                            </p>
                        </div>
                    </div>

                    {/* VOTING KEPUASAN */}
                    <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 md:p-6">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Bagaimana penilaian Anda terhadap pelayanan publik?
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Berikan penilaian Anda untuk periode November 2026.
                                </p>
                            </div>

                            {selectedVote ? (
                                <div className="rounded-xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800">
                                    <CheckCircle2
                                        size={17}
                                        className="mr-2 inline"
                                    />
                                    Terima kasih atas penilaian Anda!
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    <VoteButton
                                        icon={ThumbsUp}
                                        label="Puas"
                                        onClick={() => setSelectedVote('Puas')}
                                    />

                                    <VoteButton
                                        icon={Minus}
                                        label="Cukup"
                                        onClick={() => setSelectedVote('Cukup')}
                                    />

                                    <VoteButton
                                        icon={ThumbsDown}
                                        label="Tidak Puas"
                                        onClick={() => setSelectedVote('Tidak Puas')}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* TRANSPARANSI PETISI DAN POLLING */}
                <section>
                    <SectionHeading
                        title="Transparansi Partisipasi"
                        subtitle="Lihat perkembangan petisi dan hasil polling masyarakat."
                    />

                    <div className="grid gap-5 xl:grid-cols-2">

                        {/* PETISI */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Transparansi Petisi
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Perkembangan dukungan masyarakat
                                    </p>
                                </div>

                                <FileText className="text-blue-600" size={22} />
                            </div>

                            <div className="my-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-blue-50 p-4">
                                    <p className="text-xs text-blue-700">
                                        Total Petisi
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-blue-900">
                                        {totalPetitions}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-orange-50 p-4">
                                    <p className="text-xs text-orange-700">
                                        Total Dukungan
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-orange-900">
                                        {totalSignatures.toLocaleString('id-ID')}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-5">
                                {petitions.map((petition) => {
                                    const progress = Math.min(
                                        (petition.signatures / petition.target) * 100,
                                        100
                                    );

                                    return (
                                        <div key={petition.title}>
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {petition.title}
                                                </p>

                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${petition.color}`}
                                                >
                                                    {petition.status}
                                                </span>
                                            </div>

                                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                                                <div
                                                    className="h-full rounded-full bg-blue-600"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>

                                            <div className="mt-2 flex justify-between text-xs text-slate-500">
                                                <span>
                                                    {petition.signatures.toLocaleString('id-ID')} dukungan
                                                </span>
                                                <span>
                                                    Target {petition.target.toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <Link
                                to="/informasi"
                                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                Lihat Petisi
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>

                        {/* POLLING */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Transparansi Polling
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Hasil dan tindak lanjut polling publik
                                    </p>
                                </div>

                                <BarChart3 className="text-orange-500" size={22} />
                            </div>

                            <div className="mt-6 space-y-6">
                                {polls.map((poll) => (
                                    <div key={poll.title}>
                                        <p className="text-sm font-semibold leading-relaxed text-slate-800">
                                            {poll.title}
                                        </p>

                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <span
                                                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${poll.color}`}
                                            >
                                                {poll.result}
                                            </span>

                                            <span className="text-sm font-bold text-slate-700">
                                                {poll.percentage}% suara
                                            </span>
                                        </div>

                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full bg-orange-500"
                                                style={{
                                                    width: `${poll.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to="/informasi"
                                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-orange-100 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
                            >
                                Lihat Hasil Polling
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* MONITOR AKSI */}
                <section>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <SectionHeading
                            title="Monitor Aksi Publik"
                            subtitle="Pantau kegiatan dan aksi masyarakat."
                        />

                        <Link
                            to="/panggung-aksi"
                            className="mb-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900"
                        >
                            Lihat Semua
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {actions.map((action) => (
                            <div
                                key={action.title}
                                className="rounded-2xl border border-slate-200 bg-white p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                        <Megaphone size={21} />
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                            action.status === 'Berlangsung'
                                                ? 'bg-emerald-50 text-emerald-700'
                                                : 'bg-orange-50 text-orange-700'
                                        }`}
                                    >
                                        {action.status}
                                    </span>
                                </div>

                                <h3 className="mt-4 font-bold text-slate-800">
                                    {action.title}
                                </h3>

                                <div className="mt-4 space-y-2 text-xs text-slate-500">
                                    <p className="flex items-center gap-2">
                                        <MapPin size={15} />
                                        {action.location}
                                    </p>

                                    <p className="flex items-center gap-2">
                                        <Clock3 size={15} />
                                        {action.time}
                                    </p>

                                    <p className="flex items-center gap-2">
                                        <Users size={15} />
                                        Estimasi {action.participants} peserta
                                    </p>
                                </div>

                                <Link
                                    to="/panggung-aksi"
                                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                                >
                                    Lihat Kegiatan
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>

                {/* LAYANAN SIKAP */}
                <section>
                    <SectionHeading
                        title="Layanan SIKAP"
                        subtitle="Akses berbagai layanan partisipasi publik."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <Link
                                    key={service.title}
                                    to={service.path}
                                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                            service.color === 'blue'
                                                ? 'bg-blue-50 text-blue-700'
                                                : 'bg-orange-50 text-orange-600'
                                        }`}
                                    >
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-4 font-bold text-slate-800">
                                        {service.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                                        {service.description}
                                    </p>

                                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                                        Buka layanan
                                        <ArrowUpRight
                                            size={14}
                                            className="transition group-hover:translate-x-1"
                                        />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="border-t border-slate-200 py-6 text-center">
                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} SIKAP — Sistem Informasi
                        Kebijakan dan Aspirasi Publik
                    </p>
                </footer>
            </div>
        </DashboardLayout>
    );
}

// KOMPONEN JUDUL SECTION
function SectionHeading({ title, subtitle }) {
    return (
        <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-800">
                {title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
                {subtitle}
            </p>
        </div>
    );
}

// KOMPONEN STATISTIK
function StatCard({ icon: Icon, title, value, description, color }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700',
        orange: 'bg-orange-50 text-orange-600',
        green: 'bg-emerald-50 text-emerald-700',
        purple: 'bg-violet-50 text-violet-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}>
                    <Icon size={22} />
                </div>

                <TrendingUp size={17} className="text-emerald-500" />
            </div>

            <p className="mt-5 text-sm text-slate-500">
                {title}
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-800">
                {value}
            </p>

            <p className="mt-1 text-xs text-slate-400">
                {description}
            </p>
        </div>
    );
}

// KOMPONEN TOMBOL VOTING
function VoteButton({ icon: Icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-500 hover:bg-blue-100"
        >
            <Icon size={17} />
            {label}
        </button>
    );
}
