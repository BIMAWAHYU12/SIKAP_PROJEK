
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Newspaper,
    MessageSquareText,
    Vote,
    LifeBuoy,
    Megaphone,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    TrendingUp,
    Users,
    FileText,
<<<<<<< HEAD
    CheckCircle2,
=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    Clock3,
    MapPin,
    ThumbsUp,
    Minus,
    ThumbsDown,
    BarChart3,
    RefreshCw,
    AlertCircle,
<<<<<<< HEAD
=======
    X,
    CheckCircle2,
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import DashboardLayout from '../../layouts/DashboardLayout';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';

const API_STORAGE_URL = 'http://127.0.0.1:8000/storage/';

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

<<<<<<< HEAD
function getImageUrl(path) {
    if (!path) return null;

    if (path.startsWith('http')) {
        return path;
    }
=======
const barometerOptions = [
    {
        value: 'puas',
        label: 'Puas',
        description: 'Pelayanan sudah baik',
        icon: ThumbsUp,
        color: 'emerald',
    },
    {
        value: 'cukup',
        label: 'Cukup Puas',
        description: 'Pelayanan cukup baik',
        icon: Minus,
        color: 'blue',
    },
    {
        value: 'tidak_puas',
        label: 'Tidak Puas',
        description: 'Pelayanan perlu diperbaiki',
        icon: ThumbsDown,
        color: 'orange',
    },
];

function getImageUrl(path) {
    if (!path) return null;

    if (path.startsWith('http')) return path;
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

    return `${API_STORAGE_URL}${path.replace(/^\/+/, '')}`;
}

function formatNumber(value) {
    return Number(value || 0).toLocaleString('id-ID');
}

function formatDate(value) {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatTime(value) {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

<<<<<<< HEAD
    return date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
    }) + ' WIB';
=======
    return `${date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
    })} WIB`;
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
}

function getPetitionStatus(status) {
    const statuses = {
        pengumpulan: {
            label: 'Pengumpulan',
            color: 'text-orange-700 bg-orange-50',
        },
        terkirim: {
            label: 'Terkirim',
            color: 'text-blue-700 bg-blue-50',
        },
        diterima: {
            label: 'Diterima',
            color: 'text-emerald-700 bg-emerald-50',
        },
        ditolak: {
            label: 'Ditolak',
            color: 'text-red-700 bg-red-50',
        },
    };

    return statuses[status] || {
        label: status || 'Belum diketahui',
        color: 'text-slate-600 bg-slate-100',
    };
}

function getActionStatus(status) {
    const statuses = {
        akan_datang: {
            label: 'Akan Datang',
            color: 'text-orange-700 bg-orange-50',
        },
        berlangsung: {
            label: 'Berlangsung',
            color: 'text-emerald-700 bg-emerald-50',
        },
        selesai: {
            label: 'Selesai',
            color: 'text-slate-600 bg-slate-100',
        },
    };

    return statuses[status] || {
        label: status || 'Belum diketahui',
        color: 'text-slate-600 bg-slate-100',
    };
}

function getPollingStatus(status) {
    const statuses = {
        berjalan: {
            label: 'Berjalan',
            color: 'text-emerald-700 bg-emerald-50',
        },
        diadopsi: {
            label: 'Diadopsi',
            color: 'text-blue-700 bg-blue-50',
        },
        stagnan: {
            label: 'Belum Ditindaklanjuti',
            color: 'text-orange-700 bg-orange-50',
        },
    };

    return statuses[status] || {
        label: status || 'Belum diketahui',
        color: 'text-slate-600 bg-slate-100',
    };
}

<<<<<<< HEAD
export default function DashboardWarga() {
    const { user } = useAuth();

    const [activeSlide, setActiveSlide] = useState(0);
=======
function getMonthName(month, year) {
    if (!month || !year) return '';

    const date = new Date(Number(year), Number(month) - 1, 1);

    return date.toLocaleDateString('id-ID', {
        month: 'long',
        year: 'numeric',
    });
}

export default function DashboardWarga() {
    const { user, isAuthenticated } = useAuth();

    const [activeSlide, setActiveSlide] = useState(0);
    const [showAuthPrompt, setShowAuthPrompt] = useState(false);
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

    const [banners, setBanners] = useState([]);
    const [petitions, setPetitions] = useState([]);
    const [polls, setPolls] = useState([]);
    const [actions, setActions] = useState([]);

<<<<<<< HEAD
    const [monthlyPoll, setMonthlyPoll] = useState(null);
    const [pollResults, setPollResults] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [voteLoading, setVoteLoading] = useState(false);
    const [selectedVote, setSelectedVote] = useState('');

    const firstName = user?.nama?.split(' ')[0] || 'Warga';

=======
    // Data Barometer Kepuasan dari backend
    const [barometer, setBarometer] = useState(null);

    const [loading, setLoading] = useState(true);
    const [barometerLoading, setBarometerLoading] = useState(false);
    const [error, setError] = useState('');
    const [barometerError, setBarometerError] = useState('');
    const [voteLoading, setVoteLoading] = useState(false);

    const firstName = user?.nama?.split(' ')[0] || 'Warga';

    // Mengambil data dashboard
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const loadDashboard = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const results = await Promise.allSettled([
                api.get('/konten', {
                    params: { jenis: 'banner' },
                }),
                api.get('/petisi'),
                api.get('/polling'),
                api.get('/aksi'),
<<<<<<< HEAD
            ]);

            const [bannerResult, petitionResult, pollResult, actionResult] =
                results;
=======
                api.get('/barometer'),
            ]);

            const [
                bannerResult,
                petitionResult,
                pollResult,
                actionResult,
                barometerResult,
            ] = results;
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

            if (bannerResult.status === 'fulfilled') {
                setBanners(bannerResult.value.data.data || []);
            } else {
                setBanners([]);
                console.error('Gagal mengambil banner:', bannerResult.reason);
            }

            if (petitionResult.status === 'fulfilled') {
                setPetitions(petitionResult.value.data.data || []);
            } else {
                setPetitions([]);
                console.error('Gagal mengambil petisi:', petitionResult.reason);
            }

            if (pollResult.status === 'fulfilled') {
<<<<<<< HEAD
                const allPolls = pollResult.value.data.data || [];

                setPolls(allPolls);

                const monthly = allPolls.find(
                    (item) => item.jenis === 'bulanan'
                );

                if (monthly) {
                    try {
                        const detail = await api.get(`/polling/${monthly.id}`);

                        const detailData = detail.data.data;

                        setMonthlyPoll(detailData.polling || monthly);
                        setPollResults(detailData.hasil_suara || []);
                    } catch (err) {
                        console.error('Gagal mengambil detail polling:', err);
                        setMonthlyPoll(monthly);
                        setPollResults([]);
                    }
                } else {
                    setMonthlyPoll(null);
                    setPollResults([]);
                }
            } else {
                setPolls([]);
                setMonthlyPoll(null);
                setPollResults([]);
=======
                setPolls(pollResult.value.data.data || []);
            } else {
                setPolls([]);
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                console.error('Gagal mengambil polling:', pollResult.reason);
            }

            if (actionResult.status === 'fulfilled') {
                setActions(actionResult.value.data.data || []);
            } else {
                setActions([]);
                console.error('Gagal mengambil aksi:', actionResult.reason);
            }

<<<<<<< HEAD
            if (
                results.every((result) => result.status === 'rejected')
            ) {
=======
            if (barometerResult.status === 'fulfilled') {
                setBarometer(barometerResult.value.data.data || null);
                setBarometerError('');
            } else {
                setBarometer(null);
                setBarometerError(
                    'Gagal mengambil data Barometer Kepuasan Publik.'
                );
                console.error(
                    'Gagal mengambil Barometer:',
                    barometerResult.reason
                );
            }

            const mainResults = results.slice(0, 4);

            if (mainResults.every((result) => result.status === 'rejected')) {
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                setError(
                    'Tidak dapat mengambil data dari server. Periksa koneksi backend.'
                );
            }
        } catch (err) {
            console.error('Kesalahan dashboard:', err);
            setError('Terjadi kesalahan saat mengambil data dashboard.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

<<<<<<< HEAD
    const handleVote = async (choice) => {
        if (!monthlyPoll || voteLoading) return;

        setVoteLoading(true);
        setError('');

        try {
            await api.post(`/polling/${monthlyPoll.id}/vote`, {
                pilihan: choice,
            });

            setSelectedVote(choice);

            const detail = await api.get(`/polling/${monthlyPoll.id}`);
            const detailData = detail.data.data;

            setMonthlyPoll(detailData.polling || monthlyPoll);
            setPollResults(detailData.hasil_suara || []);

            await loadDashboard();
        } catch (err) {
=======
    // Mengirim penilaian Barometer ke backend
    const handleBarometerVote = async (choice) => {
        if (!isAuthenticated) {
            setShowAuthPrompt(true);
            return;
        }

        if (voteLoading || barometer?.sudah_mengisi) return;

        setVoteLoading(true);
        setBarometerError('');

        try {
            await api.post('/barometer', {
                penilaian: choice,
            });

            // Ambil kembali hasil terbaru dari database
            const response = await api.get('/barometer');

            setBarometer(response.data.data || null);
        } catch (err) {
            console.error('Gagal mengirim penilaian:', err);

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            const message =
                err.response?.data?.message ||
                'Gagal mengirim penilaian. Silakan coba lagi.';

<<<<<<< HEAD
            setError(message);
=======
            setBarometerError(message);

            // Jika server menyatakan sudah mengisi,
            // sinkronkan kembali status dengan database.
            if (err.response?.status === 422) {
                try {
                    const response = await api.get('/barometer');
                    setBarometer(response.data.data || null);
                } catch (refreshError) {
                    console.error(
                        'Gagal memperbarui data Barometer:',
                        refreshError
                    );
                }
            }
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        } finally {
            setVoteLoading(false);
        }
    };

    const nextSlide = () => {
<<<<<<< HEAD
        if (banners.length === 0) return;
=======
        if (!banners.length) return;
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

        setActiveSlide((prev) => (prev + 1) % banners.length);
    };

    const prevSlide = () => {
<<<<<<< HEAD
        if (banners.length === 0) return;
=======
        if (!banners.length) return;
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

        setActiveSlide(
            (prev) => (prev - 1 + banners.length) % banners.length
        );
    };

    const currentBanner = banners[activeSlide];

<<<<<<< HEAD
=======
    // Perhitungan statistik
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const totalSignatures = petitions.reduce(
        (total, petition) =>
            total + Number(petition.tanda_tangan_count || 0),
        0
    );

    const activePetitions = petitions.filter(
        (petition) => petition.status === 'pengumpulan'
    );

    const activePolls = polls.filter(
        (poll) => poll.status_tindak_lanjut === 'berjalan'
    );

    const availableActions = actions.filter(
        (action) => action.status !== 'selesai'
    );

<<<<<<< HEAD
    const totalVotes = polls.reduce(
        (total, poll) => total + Number(poll.suara_count || 0),
        0
    );

=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const totalRsvp = actions.reduce(
        (total, action) => total + Number(action.rsvp_count || 0),
        0
    );

<<<<<<< HEAD
    const totalInteractions = totalSignatures + totalVotes + totalRsvp;

    const totalMonthlyVotes = pollResults.reduce(
        (total, item) => total + Number(item.total || 0),
        0
    );

=======
    const totalVotes = polls.reduce(
        (total, poll) => total + Number(poll.suara_count || 0),
        0
    );

    const totalInteractions = totalSignatures + totalVotes + totalRsvp;

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const firstThreePetitions = petitions.slice(0, 3);
    const firstTwoPolls = polls.slice(0, 2);
    const firstTwoActions = actions.slice(0, 2);

<<<<<<< HEAD
=======
    const barometerResults = barometer?.hasil || {};
    const barometerPercentages = barometer?.persentase || {};

    const totalBarometerVotes = Number(
        barometer?.total_partisipasi || 0
    );

    const barometerPeriod = barometer?.periode;

    const barometerMonth = getMonthName(
        barometerPeriod?.bulan,
        barometerPeriod?.tahun
    );

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    return (
        <DashboardLayout
            title="Beranda"
            subtitle="Ringkasan aktivitas dan partisipasi publik"
        >
            <div className="space-y-8">

                <WelcomeBanner name={firstName} />

<<<<<<< HEAD
                {/* ERROR */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={19} className="mt-0.5 shrink-0" />
                        <div className="flex-1">{error}</div>
=======
                {/* ERROR DASHBOARD */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={19} className="mt-0.5 shrink-0" />

                        <div className="flex-1">{error}</div>

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        <button
                            onClick={loadDashboard}
                            className="font-semibold underline"
                        >
                            Coba lagi
                        </button>
                    </div>
                )}

<<<<<<< HEAD
                {/* HIGHLIGHT */}
=======
                {/* HIGHLIGHT INFORMASI */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                <section>
                    <SectionHeading
                        title="Highlight Informasi"
                        subtitle="Informasi dan pengumuman penting untuk masyarakat."
                    />

                    {loading ? (
                        <LoadingCard />
                    ) : currentBanner ? (
                        <div
                            className="relative min-h-64 overflow-hidden rounded-2xl bg-blue-800 bg-cover bg-center p-6 text-white md:p-8"
                            style={
                                currentBanner.gambar
                                    ? {
<<<<<<< HEAD
                                          backgroundImage: `linear-gradient(90deg, rgba(15, 45, 85, 0.94), rgba(15, 45, 85, 0.55)), url("${getImageUrl(currentBanner.gambar)}")`,
                                      }
=======
                                        backgroundImage: `linear-gradient(90deg, rgba(15, 45, 85, 0.94), rgba(15, 45, 85, 0.55)), url("${getImageUrl(currentBanner.gambar)}")`,
                                    }
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    : {}
                            }
                        >
                            <div className="relative z-10 max-w-2xl">
                                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-wide">
                                    {currentBanner.kategori || 'PENGUMUMAN'}
                                </span>

                                <h2 className="mt-5 text-xl font-bold leading-snug md:text-2xl">
                                    {currentBanner.judul}
                                </h2>

                                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
                                    {currentBanner.isi || 'Informasi resmi dari SIKAP.'}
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
                                        {formatDate(currentBanner.dibuat_pada)}
                                    </span>
                                </div>
                            </div>

                            {banners.length > 1 && (
                                <>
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

                                    <div className="absolute bottom-7 left-6 z-10 flex gap-1.5">
                                        {banners.map((banner, index) => (
                                            <button
                                                key={banner.id}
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
                                </>
                            )}
                        </div>
                    ) : (
                        <EmptyState message="Belum ada banner informasi yang tersedia." />
                    )}
                </section>

                {/* STATISTIK */}
                <section>
                    <SectionHeading
                        title="Ringkasan Partisipasi"
                        subtitle="Gambaran aktivitas publik dalam SIKAP berdasarkan data database."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            icon={Users}
                            title="Total Interaksi"
                            value={formatNumber(totalInteractions)}
                            description="Tanda tangan, suara, dan RSVP"
                            color="blue"
                        />

                        <StatCard
                            icon={FileText}
                            title="Petisi Aktif"
                            value={formatNumber(activePetitions.length)}
                            description="Petisi dalam pengumpulan"
                            color="orange"
                        />

                        <StatCard
                            icon={BarChart3}
                            title="Polling Berjalan"
                            value={formatNumber(activePolls.length)}
                            description="Polling yang sedang berjalan"
                            color="green"
                        />

                        <StatCard
                            icon={CalendarDays}
                            title="Kegiatan Publik"
                            value={formatNumber(availableActions.length)}
                            description="Agenda belum selesai"
                            color="purple"
                        />
                    </div>
                </section>

<<<<<<< HEAD
                {/* BAROMETER */}
                <section>
                    <SectionHeading
                        title="Barometer Kepuasan Publik"
                        subtitle="Pantau hasil penilaian masyarakat terhadap pelayanan publik."
                    />

                    <div className="grid gap-5 xl:grid-cols-3">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
                            <h3 className="font-bold text-slate-800">
                                Hasil Polling Kepuasan Bulanan
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Hasil suara pada polling bulanan yang tersedia.
                            </p>

                            {monthlyPoll ? (
                                <>
                                    <h4 className="mt-5 text-sm font-semibold text-slate-700">
                                        {monthlyPoll.pertanyaan}
                                    </h4>

                                    <div className="mt-5 space-y-4">
                                        {monthlyPoll.opsi?.map((option) => {
                                            const result = pollResults.find(
                                                (item) => item.pilihan === option
                                            );

                                            const count = Number(result?.total || 0);
                                            const percentage =
                                                totalMonthlyVotes > 0
                                                    ? (count / totalMonthlyVotes) * 100
                                                    : 0;

                                            return (
                                                <div key={option}>
                                                    <div className="mb-2 flex justify-between gap-3 text-sm">
                                                        <span className="font-medium text-slate-700">
                                                            {option}
                                                        </span>
                                                        <span className="font-bold text-slate-800">
                                                            {percentage.toFixed(1)}%
                                                        </span>
                                                    </div>

                                                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                                        <div
                                                            className="h-full rounded-full bg-blue-600"
                                                            style={{
                                                                width: `${percentage}%`,
=======
                {/* BAROMETER KEPUASAN PUBLIK */}
                <section>
                    <SectionHeading
                        title="Barometer Kepuasan Publik"
                        subtitle="Penilaian masyarakat terhadap pelayanan publik yang diperbarui setiap bulan."
                    />

                    <div className="grid gap-5 xl:grid-cols-3">

                        {/* HASIL BAROMETER */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Hasil Penilaian Bulanan
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {barometerMonth
                                            ? `Periode ${barometerMonth}`
                                            : 'Periode bulan berjalan'}
                                    </p>
                                </div>

                                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                    <CalendarDays size={14} />
                                    Bulanan
                                </span>
                            </div>

                            {barometerError ? (
                                <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                                    <div className="flex items-start gap-2">
                                        <AlertCircle size={17} className="mt-0.5 shrink-0" />
                                        <span>{barometerError}</span>
                                    </div>

                                    <button
                                        onClick={loadDashboard}
                                        className="mt-3 text-xs font-semibold underline"
                                    >
                                        Muat ulang data
                                    </button>
                                </div>
                            ) : loading && !barometer ? (
                                <div className="mt-5">
                                    <LoadingCard />
                                </div>
                            ) : barometer ? (
                                <>
                                    <div className="mt-6 grid grid-cols-2 gap-3">
                                        <div className="rounded-xl bg-blue-50 p-4">
                                            <p className="text-xs text-blue-700">
                                                Total Partisipasi
                                            </p>

                                            <p className="mt-1 text-2xl font-bold text-blue-900">
                                                {formatNumber(totalBarometerVotes)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-emerald-50 p-4">
                                            <p className="text-xs text-emerald-700">
                                                Penilaian Puas
                                            </p>

                                            <p className="mt-1 text-2xl font-bold text-emerald-900">
                                                {Number(barometerPercentages.puas || 0).toLocaleString('id-ID')}%
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-6 space-y-5">
                                        {barometerOptions.map((option) => {
                                            const count = Number(
                                                barometerResults[option.value] || 0
                                            );

                                            const percentage = Number(
                                                barometerPercentages[option.value] || 0
                                            );

                                            const Icon = option.icon;

                                            const barColor = {
                                                puas: 'bg-emerald-500',
                                                cukup: 'bg-blue-500',
                                                tidak_puas: 'bg-orange-500',
                                            }[option.value];

                                            return (
                                                <div key={option.value}>
                                                    <div className="mb-2 flex items-center justify-between gap-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                                                <Icon size={16} />
                                                            </div>

                                                            <span className="text-sm font-semibold text-slate-700">
                                                                {option.label}
                                                            </span>
                                                        </div>

                                                        <span className="text-sm font-bold text-slate-800">
                                                            {percentage.toLocaleString('id-ID')}%
                                                        </span>
                                                    </div>

                                                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                                            style={{
                                                                width: `${Math.min(percentage, 100)}%`,
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                            }}
                                                        />
                                                    </div>

<<<<<<< HEAD
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {formatNumber(count)} suara
=======
                                                    <p className="mt-1.5 text-xs text-slate-500">
                                                        {formatNumber(count)} penilaian
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>

<<<<<<< HEAD
                                    <p className="mt-5 text-xs text-slate-500">
                                        Total suara: {formatNumber(totalMonthlyVotes)}
                                    </p>
                                </>
                            ) : (
                                <div className="mt-6">
                                    <EmptyState message="Belum ada polling kepuasan bulanan di database." />
=======
                                    <div className="mt-6 border-t border-slate-100 pt-4">
                                        <p className="text-xs leading-relaxed text-slate-500">
                                            Hasil diperbarui berdasarkan penilaian warga pada bulan berjalan.
                                            Setiap akun hanya dapat memberikan satu penilaian dalam satu bulan.
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <div className="mt-5">
                                    <EmptyState message="Data Barometer belum tersedia." />
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                </div>
                            )}
                        </div>

<<<<<<< HEAD
=======
                        {/* TOP 3 SEKTOR PENGADUAN */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h3 className="font-bold text-slate-800">
                                Top 3 Sektor Pengaduan
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                Ringkasan sektor keluhan masyarakat.
                            </p>

                            <div className="mt-6">
                                <EmptyState message="Statistik sektor pengaduan akan ditampilkan setelah endpoint agregasi tersedia." />
                            </div>
                        </div>
                    </div>

<<<<<<< HEAD
                    {/* VOTING */}
                    <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 md:p-6">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Bagaimana penilaian Anda terhadap pelayanan publik?
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Suara Anda akan direkam pada polling bulanan.
                                </p>
                            </div>

                            {selectedVote ? (
                                <div className="rounded-xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800">
                                    <CheckCircle2 size={17} className="mr-2 inline" />
                                    Terima kasih atas penilaian Anda!
                                </div>
                            ) : monthlyPoll?.opsi?.length ? (
                                <div className="flex flex-wrap gap-2">
                                    {monthlyPoll.opsi.map((option) => {
                                        const normalized = option.toLowerCase();

                                        let Icon = Minus;

                                        if (
                                            normalized.includes('puas') &&
                                            !normalized.includes('tidak')
                                        ) {
                                            Icon = ThumbsUp;
                                        } else if (
                                            normalized.includes('tidak') ||
                                            normalized.includes('kurang')
                                        ) {
                                            Icon = ThumbsDown;
                                        }

                                        return (
                                            <VoteButton
                                                key={option}
                                                icon={Icon}
                                                label={option}
                                                disabled={voteLoading}
                                                onClick={() => handleVote(option)}
                                            />
                                        );
                                    })}
                                </div>
                            ) : (
                                <span className="text-sm text-slate-500">
                                    Polling belum tersedia.
                                </span>
                            )}
                        </div>

                        {voteLoading && (
                            <p className="mt-3 text-xs text-blue-700">
                                Mengirim penilaian...
=======
                    {/* FORM PENILAIAN BAROMETER */}
                    <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 md:p-6">
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-slate-800">
                                Bagaimana penilaian Anda terhadap pelayanan publik?
                            </h3>

                            <p className="text-sm text-slate-500">
                                Pilih salah satu penilaian. Suara Anda akan direkam untuk periode bulan berjalan.
                            </p>
                        </div>

                        {barometerError && (
                            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                {barometerError}
                            </div>
                        )}

                        {barometer?.sudah_mengisi ? (
                            <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                                <CheckCircle2
                                    size={21}
                                    className="mt-0.5 shrink-0 text-emerald-600"
                                />

                                <div>
                                    <p className="text-sm font-bold text-emerald-800">
                                        Terima kasih atas partisipasi Anda!
                                    </p>

                                    <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                                        Anda sudah memberikan penilaian untuk periode ini.
                                        Anda dapat kembali berpartisipasi pada bulan berikutnya.
                                    </p>
                                </div>
                            </div>
                        ) : isAuthenticated ? (
                            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                                {barometerOptions.map((option) => {
                                    const Icon = option.icon;

                                    const styles = {
                                        puas: 'border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-400',
                                        cukup: 'border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-400',
                                        tidak_puas: 'border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-400',
                                    };

                                    return (
                                        <button
                                            key={option.value}
                                            type="button"
                                            disabled={voteLoading || !barometer}
                                            onClick={() => handleBarometerVote(option.value)}
                                            className={`flex items-center gap-3 rounded-xl border bg-white p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[option.value]}`}
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50">
                                                <Icon size={20} />
                                            </div>

                                            <div>
                                                <p className="text-sm font-bold">
                                                    {option.label}
                                                </p>

                                                <p className="mt-1 text-[11px] text-slate-500">
                                                    {option.description}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-blue-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-slate-600">
                                    Login terlebih dahulu untuk memberikan penilaian.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setShowAuthPrompt(true)}
                                    className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    Masuk untuk Menilai
                                </button>
                            </div>
                        )}

                        {voteLoading && (
                            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-700">
                                <RefreshCw size={14} className="animate-spin" />
                                Mengirim penilaian dan memperbarui hasil...
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                            </p>
                        )}
                    </div>
                </section>

<<<<<<< HEAD
                {/* PETISI DAN POLLING */}
=======
                {/* TRANSPARANSI PARTISIPASI */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                <section>
                    <SectionHeading
                        title="Transparansi Partisipasi"
                        subtitle="Lihat perkembangan petisi dan hasil polling masyarakat."
                    />

                    <div className="grid gap-5 xl:grid-cols-2">
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        {/* PETISI */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Transparansi Petisi
                                    </h3>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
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
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-2xl font-bold text-blue-900">
                                        {formatNumber(petitions.length)}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-orange-50 p-4">
                                    <p className="text-xs text-orange-700">
                                        Total Dukungan
                                    </p>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-2xl font-bold text-orange-900">
                                        {formatNumber(totalSignatures)}
                                    </p>
                                </div>
                            </div>

                            {loading ? (
                                <LoadingCard />
                            ) : firstThreePetitions.length > 0 ? (
                                <div className="space-y-5">
                                    {firstThreePetitions.map((petition) => {
                                        const signatures = Number(
                                            petition.tanda_tangan_count || 0
                                        );

                                        const target = Number(
                                            petition.target_tanda_tangan || 0
                                        );

                                        const progress = target > 0
                                            ? Math.min((signatures / target) * 100, 100)
                                            : 0;

                                        const status = getPetitionStatus(
                                            petition.status
                                        );

                                        return (
                                            <div key={petition.id}>
                                                <div className="flex flex-wrap items-start justify-between gap-2">
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {petition.judul}
                                                    </p>

                                                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.color}`}>
                                                        {status.label}
                                                    </span>
                                                </div>

                                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                                                    <div
                                                        className="h-full rounded-full bg-blue-600"
                                                        style={{
                                                            width: `${progress}%`,
                                                        }}
                                                    />
                                                </div>

                                                <div className="mt-2 flex justify-between text-xs text-slate-500">
                                                    <span>
                                                        {formatNumber(signatures)} dukungan
                                                    </span>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                    <span>
                                                        Target {formatNumber(target)}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <EmptyState message="Belum ada petisi yang tersedia." />
                            )}

                            <Link
                                to="/informasi"
                                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                Lihat Petisi
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>

<<<<<<< HEAD
                        {/* POLLING */}
=======
                        {/* POLLING BIASA */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Transparansi Polling
                                    </h3>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-xs text-slate-500">
                                        Hasil dan tindak lanjut polling publik
                                    </p>
                                </div>

                                <BarChart3 className="text-orange-500" size={22} />
                            </div>

                            {loading ? (
                                <LoadingCard />
                            ) : firstTwoPolls.length > 0 ? (
                                <div className="mt-6 space-y-6">
                                    {firstTwoPolls.map((poll) => {
                                        const status = getPollingStatus(
                                            poll.status_tindak_lanjut
                                        );

                                        const total = Number(poll.suara_count || 0);

                                        return (
                                            <div key={poll.id}>
                                                <p className="text-sm font-semibold leading-relaxed text-slate-800">
                                                    {poll.pertanyaan}
                                                </p>

                                                <div className="mt-3 flex items-center justify-between gap-2">
                                                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.color}`}>
                                                        {status.label}
                                                    </span>

                                                    <span className="text-sm font-bold text-slate-700">
                                                        {formatNumber(total)} suara
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="mt-6">
                                    <EmptyState message="Belum ada polling yang tersedia." />
                                </div>
                            )}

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

<<<<<<< HEAD
                {/* MONITOR AKSI */}
=======
                {/* MONITOR AKSI PUBLIK */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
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

                    {loading ? (
                        <LoadingCard />
                    ) : firstTwoActions.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2">
                            {firstTwoActions.map((action) => {
                                const status = getActionStatus(action.status);

                                return (
                                    <div
                                        key={action.id}
                                        className="rounded-2xl border border-slate-200 bg-white p-5"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                                <Megaphone size={21} />
                                            </div>

                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                                                {status.label}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 font-bold text-slate-800">
                                            {action.judul}
                                        </h3>

                                        <div className="mt-4 space-y-2 text-xs text-slate-500">
                                            <p className="flex items-center gap-2">
                                                <MapPin size={15} />
                                                {action.titik_kumpul}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <Clock3 size={15} />
                                                {formatDate(action.waktu_mulai)} · {formatTime(action.waktu_mulai)}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <Users size={15} />
                                                {formatNumber(action.rsvp_count)} peserta RSVP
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
                                );
                            })}
                        </div>
                    ) : (
                        <EmptyState message="Belum ada agenda aksi publik." />
                    )}
                </section>

<<<<<<< HEAD
                {/* LAYANAN */}
=======
                {/* LAYANAN SIKAP */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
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
<<<<<<< HEAD
=======

            {/* MODAL LOGIN / DAFTAR UNTUK GUEST */}
            {showAuthPrompt && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setShowAuthPrompt(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="auth-prompt-title"
                        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowAuthPrompt(false)}
                            aria-label="Tutup modal"
                            className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                            <X size={19} />
                        </button>

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                            <Vote size={26} />
                        </div>

                        <h2
                            id="auth-prompt-title"
                            className="mt-4 text-center text-xl font-bold text-slate-800"
                        >
                            Masuk untuk Berpartisipasi
                        </h2>

                        <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
                            Kamu bisa melihat hasil Barometer dan polling secara bebas.
                            Namun, untuk memberikan penilaian dan berpartisipasi,
                            silakan masuk atau buat akun terlebih dahulu.
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <Link
                                to="/login"
                                className="rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800"
                            >
                                Masuk
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-xl border border-blue-200 px-4 py-3 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                Daftar
                            </Link>
                        </div>

                        <button
                            onClick={() => setShowAuthPrompt(false)}
                            className="mt-3 w-full rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100"
                        >
                            Nanti saja
                        </button>
                    </div>
                </div>
            )}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        </DashboardLayout>
    );
}

<<<<<<< HEAD
=======
// Judul setiap bagian
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
function SectionHeading({ title, subtitle }) {
    return (
        <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-800">
                {title}
            </h2>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            <p className="mt-1 text-sm text-slate-500">
                {subtitle}
            </p>
        </div>
    );
}

<<<<<<< HEAD
=======
// Kartu statistik
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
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

<<<<<<< HEAD
            <p className="mt-5 text-sm text-slate-500">{title}</p>
=======
            <p className="mt-5 text-sm text-slate-500">
                {title}
            </p>
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

            <p className="mt-1 text-2xl font-bold text-slate-800">
                {value}
            </p>

            <p className="mt-1 text-xs text-slate-400">
                {description}
            </p>
        </div>
    );
}

<<<<<<< HEAD
function VoteButton({ icon: Icon, label, onClick, disabled }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-500 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
            <Icon size={17} />
            {label}
        </button>
    );
}

=======
// Tampilan loading
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
function LoadingCard() {
    return (
        <div className="flex min-h-28 items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
            <RefreshCw size={17} className="mr-2 animate-spin" />
            Mengambil data dari server...
        </div>
    );
}

<<<<<<< HEAD
=======
// Tampilan ketika data kosong
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
function EmptyState({ message }) {
    return (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
            {message}
        </div>
    );
}
