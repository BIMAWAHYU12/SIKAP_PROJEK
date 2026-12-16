<<<<<<< HEAD

import { useCallback, useEffect, useMemo, useState } from 'react';
=======
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
import {
    Search,
    Newspaper,
    FileText,
    Vote,
    CalendarDays,
    Clock3,
    X,
    CheckCircle2,
    PenLine,
    Users,
    ChevronRight,
    RefreshCw,
<<<<<<< HEAD
} from 'lucide-react';

=======
    LockKeyhole,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

const categories = [
    { value: 'Semua', label: 'Semua' },
    { value: 'pendidikan', label: 'Pendidikan' },
    { value: 'hukum', label: 'Hukum' },
    { value: 'lingkungan', label: 'Lingkungan' },
    { value: 'ekonomi', label: 'Ekonomi' },
    { value: 'fasilitas_umum', label: 'Fasilitas Umum' },
];

<<<<<<< HEAD
const categoryLabel = (value) => {
    return categories.find((item) => item.value === value)?.label || value || '-';
};
=======
const categoryLabel = (value) =>
    categories.find((item) => item.value === value)?.label || value || '-';
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

const formatDate = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

<<<<<<< HEAD
const formatNumber = (value) => {
    return Number(value || 0).toLocaleString('id-ID');
};

export default function InformasiResmi() {
=======
const formatNumber = (value) =>
    Number(value || 0).toLocaleString('id-ID');

export default function InformasiResmi() {
    const { isAuthenticated } = useAuth();

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const [activeTab, setActiveTab] = useState('berita');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Semua');

    const [articles, setArticles] = useState([]);
    const [petitions, setPetitions] = useState([]);
    const [polls, setPolls] = useState([]);

    const [selectedArticle, setSelectedArticle] = useState(null);
<<<<<<< HEAD
=======
    const [showAuthPrompt, setShowAuthPrompt] = useState(false);
    const [authPromptMessage, setAuthPromptMessage] = useState('');
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

    const [anonymous, setAnonymous] = useState(false);
    const [signedPetitions, setSignedPetitions] = useState([]);

    const [selectedOptions, setSelectedOptions] = useState({});
    const [votedPolls, setVotedPolls] = useState([]);
    const [pollResults, setPollResults] = useState({});

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    // ==========================================
<<<<<<< HEAD
    // LOAD DATA DARI API
=======
    // LOAD DATA
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    // ==========================================

    const loadData = useCallback(async (showLoading = true) => {
        if (showLoading) setLoading(true);

        setError('');

        try {
            const results = await Promise.allSettled([
                api.get('/konten', {
                    params: { jenis: 'berita' },
                }),
                api.get('/petisi'),
                api.get('/polling', {
                    params: { jenis: 'tematik' },
                }),
            ]);

            const [articleResult, petitionResult, pollResult] = results;
<<<<<<< HEAD

=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            const errors = [];

            if (articleResult.status === 'fulfilled') {
                setArticles(articleResult.value.data.data || []);
            } else {
                setArticles([]);
                errors.push('Berita');
                console.error('Gagal memuat berita:', articleResult.reason);
            }

            if (petitionResult.status === 'fulfilled') {
                setPetitions(petitionResult.value.data.data || []);
            } else {
                setPetitions([]);
                errors.push('Petisi');
                console.error('Gagal memuat petisi:', petitionResult.reason);
            }

            if (pollResult.status === 'fulfilled') {
<<<<<<< HEAD
                setPolls(pollResult.value.data.data || []);
            } else {
                setPolls([]);
=======
                const loadedPolls = pollResult.value.data.data || [];

                setPolls(loadedPolls);

                // Ambil hasil polling untuk ditampilkan kepada semua pengunjung.
                const detailResults = await Promise.allSettled(
                    loadedPolls.map((poll) =>
                        api.get(`/polling/${poll.id}`)
                    )
                );

                const resultsByPoll = {};

                detailResults.forEach((result, index) => {
                    if (result.status === 'fulfilled') {
                        const detail = result.value.data.data;

                        resultsByPoll[loadedPolls[index].id] =
                            detail.hasil_suara || [];
                    } else {
                        console.error(
                            'Gagal mengambil hasil polling:',
                            result.reason
                        );
                    }
                });

                setPollResults(resultsByPoll);
            } else {
                setPolls([]);
                setPollResults({});
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                errors.push('Polling');
                console.error('Gagal memuat polling:', pollResult.reason);
            }

            if (errors.length > 0) {
                setError(
                    `Sebagian data gagal dimuat: ${errors.join(', ')}. Periksa koneksi API.`
                );
            }
        } catch (err) {
            console.error('Gagal memuat Informasi Resmi:', err);
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            setError(
                err.response?.data?.message ||
                'Terjadi kesalahan saat mengambil data dari server.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleRefresh = () => {
        setRefreshing(true);
        loadData(false);
    };

    // ==========================================
<<<<<<< HEAD
=======
    // AUTH PROMPT
    // ==========================================

    const requireLogin = (message) => {
        if (isAuthenticated) return true;

        setAuthPromptMessage(message);
        setShowAuthPrompt(true);

        return false;
    };

    // ==========================================
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    // FILTER BERITA
    // ==========================================

    const filteredArticles = useMemo(() => {
<<<<<<< HEAD
=======
        const keyword = search.toLowerCase().trim();

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        return articles.filter((article) => {
            const matchesCategory =
                category === 'Semua' || article.kategori === category;

<<<<<<< HEAD
            const keyword = search.toLowerCase();

=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            const matchesSearch =
                (article.judul || '').toLowerCase().includes(keyword) ||
                (article.isi || '').toLowerCase().includes(keyword);

            return matchesCategory && matchesSearch;
        });
    }, [articles, search, category]);

    // ==========================================
    // TANDA TANGAN PETISI
    // ==========================================

    const handleSignPetition = async (id) => {
<<<<<<< HEAD
=======
        if (!requireLogin(
            'Masuk atau daftar terlebih dahulu untuk memberikan dukungan pada petisi publik.'
        )) {
            return;
        }

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        if (signedPetitions.includes(id)) return;

        setActionLoading(`petisi-${id}`);
        setSuccessMessage('');

        try {
            const response = await api.post(`/petisi/${id}/sign`, {
                anonim: anonymous,
            });

            setSignedPetitions((current) => [...current, id]);

            await loadData(false);

            setSuccessMessage(
                response.data.message || 'Berhasil menandatangani petisi.'
            );
        } catch (err) {
            console.error('Gagal menandatangani petisi:', err);

            const message =
                err.response?.data?.message ||
                'Gagal menandatangani petisi. Silakan coba lagi.';

            alert(message);
        } finally {
            setActionLoading(null);
        }
    };

    // ==========================================
    // VOTING POLLING
    // ==========================================

    const handleVote = async (poll) => {
<<<<<<< HEAD
=======
        if (!requireLogin(
            'Masuk atau daftar terlebih dahulu untuk memberikan suara pada polling.'
        )) {
            return;
        }

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        const selected = selectedOptions[poll.id];

        if (!selected || votedPolls.includes(poll.id)) return;

        setActionLoading(`poll-${poll.id}`);
        setSuccessMessage('');

        try {
            const response = await api.post(`/polling/${poll.id}/vote`, {
                pilihan: selected,
            });

            setVotedPolls((current) => [...current, poll.id]);

<<<<<<< HEAD
            // Ambil hasil polling terbaru dari backend
            const detailResponse = await api.get(`/polling/${poll.id}`);

            const hasilSuara =
                detailResponse.data.data.hasil_suara || [];

            setPollResults((current) => ({
                ...current,
                [poll.id]: hasilSuara,
=======
            const detailResponse = await api.get(`/polling/${poll.id}`);

            setPollResults((current) => ({
                ...current,
                [poll.id]: detailResponse.data.data.hasil_suara || [],
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            }));

            await loadData(false);

            setSuccessMessage(
                response.data.message || 'Suara berhasil diberikan.'
            );
        } catch (err) {
            console.error('Gagal mengirim suara:', err);

            const message =
                err.response?.data?.message ||
                'Gagal mengirim suara. Silakan coba lagi.';

            alert(message);
        } finally {
            setActionLoading(null);
        }
    };

    // ==========================================
    // RINGKASAN PETISI
    // ==========================================

    const totalPetitions = petitions.length;

    const sentPetitions = petitions.filter(
        (item) => item.status === 'terkirim'
    ).length;

    const collectingPetitions = petitions.filter(
        (item) => item.status === 'pengumpulan'
    ).length;

    // ==========================================
    // TAMPILAN
    // ==========================================

    return (
        <DashboardLayout
            title="Informasi Resmi"
            subtitle="Berita, kebijakan, petisi, dan polling publik"
        >
            <div className="space-y-7">

                {/* HEADER */}
                <section className="rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="max-w-2xl">
                        <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                            Pusat Informasi SIKAP
                        </span>

                        <h1 className="mt-3 text-2xl font-bold md:text-3xl">
                            Informasi untuk Masyarakat
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-blue-100">
                            Temukan informasi resmi, ikuti perkembangan
                            kebijakan, dukung petisi, dan sampaikan suara
                            melalui polling publik.
                        </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 text-xs">
                        <span className="rounded-lg bg-white/10 px-3 py-2">
                            <Newspaper size={14} className="mr-1 inline" />
                            Berita & Analisis
                        </span>

                        <span className="rounded-lg bg-white/10 px-3 py-2">
                            <FileText size={14} className="mr-1 inline" />
                            Petisi Publik
                        </span>

                        <span className="rounded-lg bg-white/10 px-3 py-2">
                            <Vote size={14} className="mr-1 inline" />
                            Polling Tematik
                        </span>
                    </div>
                </section>

                {/* NOTIFIKASI */}
                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {successMessage && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                        <CheckCircle2 size={18} />
                        {successMessage}
                    </div>
                )}

                {/* TAB NAVIGASI */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div className="flex flex-wrap gap-2">
                        <TabButton
                            active={activeTab === 'berita'}
                            onClick={() => setActiveTab('berita')}
                            icon={Newspaper}
                        >
                            Berita & Analisis
                        </TabButton>

                        <TabButton
                            active={activeTab === 'petisi'}
                            onClick={() => setActiveTab('petisi')}
                            icon={FileText}
                        >
                            Petisi Publik
                        </TabButton>

                        <TabButton
                            active={activeTab === 'polling'}
                            onClick={() => setActiveTab('polling')}
                            icon={Vote}
                        >
                            Polling Tematik
                        </TabButton>
                    </div>

                    <button
                        onClick={handleRefresh}
                        disabled={refreshing}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={15}
                            className={refreshing ? 'animate-spin' : ''}
                        />
                        Muat Ulang
                    </button>
                </div>

                {loading ? (
                    <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
<<<<<<< HEAD
                        <RefreshCw className="mx-auto animate-spin text-blue-700" size={30} />
=======
                        <RefreshCw
                            className="mx-auto animate-spin text-blue-700"
                            size={30}
                        />

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        <p className="mt-4 text-sm text-slate-500">
                            Memuat informasi dari server...
                        </p>
                    </div>
                ) : (
                    <>
<<<<<<< HEAD
                        {/* ================================== */}
                        {/* BERITA */}
                        {/* ================================== */}

=======
                        {/* BERITA */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        {activeTab === 'berita' && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        Berita & Analisis Kebijakan
                                    </h2>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-sm text-slate-500">
                                        Informasi dan perkembangan isu publik.
                                    </p>
                                </div>

<<<<<<< HEAD
                                {/* PENCARIAN */}
=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                <div className="flex flex-col gap-3 lg:flex-row">
                                    <div className="relative flex-1">
                                        <Search
                                            size={19}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Cari berita atau informasi..."
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>

                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
                                    >
                                        {categories.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

<<<<<<< HEAD
                                {/* KATEGORI */}
=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                <div className="flex flex-wrap gap-2">
                                    {categories.map((item) => (
                                        <button
                                            key={item.value}
                                            onClick={() => setCategory(item.value)}
                                            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                                                category === item.value
                                                    ? 'bg-blue-700 text-white'
                                                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>

                                <p className="text-xs text-slate-500">
                                    Menampilkan {filteredArticles.length} informasi
                                </p>

                                {filteredArticles.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {filteredArticles.map((article) => (
                                            <article
                                                key={article.id}
                                                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                        {categoryLabel(article.kategori)}
                                                    </span>

                                                    <span className="text-[11px] text-slate-400">
                                                        {formatDate(article.dibuat_pada)}
                                                    </span>
                                                </div>

                                                <span className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-orange-600">
                                                    Berita Resmi
                                                </span>

                                                <h3 className="mt-2 text-base font-bold leading-snug text-slate-800">
                                                    {article.judul}
                                                </h3>

                                                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                                                    {article.isi || 'Belum ada deskripsi informasi.'}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                                    <span className="text-xs text-slate-400">
                                                        {article.penulis?.nama || 'Redaksi SIKAP'}
                                                    </span>

                                                    <button
                                                        onClick={() => setSelectedArticle(article)}
                                                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
                                                    >
                                                        Baca selengkapnya
                                                        <ChevronRight size={15} />
                                                    </button>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                ) : (
                                    <EmptyState
                                        title="Informasi belum tersedia"
                                        description="Belum ada berita yang sesuai dengan pencarian atau kategori ini."
                                    />
                                )}
                            </section>
                        )}

<<<<<<< HEAD
                        {/* ================================== */}
                        {/* PETISI */}
                        {/* ================================== */}

=======
                        {/* PETISI */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        {activeTab === 'petisi' && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        Petisi Publik
                                    </h2>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-sm text-slate-500">
                                        Dukung aspirasi masyarakat melalui petisi resmi.
                                    </p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    <SummaryCard
                                        label="Total Petisi"
                                        value={totalPetitions}
                                        icon={FileText}
                                        color="blue"
                                    />

                                    <SummaryCard
                                        label="Petisi Terkirim"
                                        value={sentPetitions}
                                        icon={CheckCircle2}
                                        color="green"
                                    />

                                    <SummaryCard
                                        label="Petisi Pengumpulan"
                                        value={collectingPetitions}
                                        icon={Users}
                                        color="orange"
                                    />
                                </div>

<<<<<<< HEAD
                                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            Privasi tanda tangan
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Sembunyikan nama Anda pada daftar dukungan.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setAnonymous(!anonymous)}
                                        className={`relative h-6 w-11 rounded-full transition ${
                                            anonymous ? 'bg-blue-700' : 'bg-slate-300'
                                        }`}
                                        aria-label="Aktifkan tanda tangan anonim"
                                    >
                                        <span
                                            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                                                anonymous ? 'left-6' : 'left-1'
                                            }`}
                                        />
                                    </button>
                                </div>
=======
                                {isAuthenticated && (
                                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">
                                                Privasi tanda tangan
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Sembunyikan nama Anda pada daftar dukungan.
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setAnonymous(!anonymous)}
                                            className={`relative h-6 w-11 rounded-full transition ${
                                                anonymous ? 'bg-blue-700' : 'bg-slate-300'
                                            }`}
                                            aria-label="Aktifkan tanda tangan anonim"
                                        >
                                            <span
                                                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                                                    anonymous ? 'left-6' : 'left-1'
                                                }`}
                                            />
                                        </button>
                                    </div>
                                )}

                                {!isAuthenticated && (
                                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
                                        <LockKeyhole size={16} className="mr-2 inline" />
                                        Masuk atau daftar untuk ikut memberikan dukungan pada petisi.
                                    </div>
                                )}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

                                {petitions.length > 0 ? (
                                    <div className="space-y-4">
                                        {petitions.map((petition) => {
                                            const signatures = Number(
                                                petition.tanda_tangan_count || 0
                                            );

                                            const target = Number(
                                                petition.target_tanda_tangan || 0
                                            );

                                            const progress = target > 0
                                                ? Math.min((signatures / target) * 100, 100)
                                                : 0;

                                            const signed = signedPetitions.includes(
                                                petition.id
                                            );

                                            return (
                                                <article
                                                    key={petition.id}
                                                    className="rounded-2xl border border-slate-200 bg-white p-5"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                            {categoryLabel(petition.kategori)}
                                                        </span>

                                                        <StatusBadge status={petition.status} />
                                                    </div>

                                                    <h3 className="mt-4 text-base font-bold text-slate-800">
                                                        {petition.judul}
                                                    </h3>

                                                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
<<<<<<< HEAD
                                                        {petition.deskripsi}
=======
                                                        {petition.deskripsi || petition.isi || 'Belum ada deskripsi petisi.'}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                    </p>

                                                    <div className="mt-5">
                                                        <div className="mb-2 flex justify-between text-xs">
                                                            <span className="font-semibold text-slate-700">
                                                                Progres dukungan
                                                            </span>

                                                            <span className="font-bold text-blue-700">
                                                                {Math.round(progress)}%
                                                            </span>
                                                        </div>

                                                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                                                            <div
                                                                className="h-full rounded-full bg-blue-600 transition-all"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        </div>

                                                        <div className="mt-2 flex justify-between text-xs text-slate-400">
                                                            <span>
                                                                {formatNumber(signatures)} tanda tangan
                                                            </span>

                                                            <span>
                                                                Target {formatNumber(target)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                                        <span className="text-xs text-slate-500">
                                                            <CalendarDays
                                                                size={14}
                                                                className="mr-1 inline"
                                                            />
                                                            Dibuat: {formatDate(petition.dibuat_pada)}
                                                        </span>

                                                        <button
                                                            onClick={() => handleSignPetition(petition.id)}
                                                            disabled={
                                                                signed ||
                                                                actionLoading === `petisi-${petition.id}` ||
                                                                petition.status !== 'pengumpulan'
                                                            }
                                                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                                                                signed
                                                                    ? 'cursor-not-allowed bg-emerald-50 text-emerald-700'
                                                                    : 'bg-blue-700 text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300'
                                                            }`}
                                                        >
                                                            {actionLoading === `petisi-${petition.id}` ? (
                                                                'Memproses...'
                                                            ) : signed ? (
                                                                <>
                                                                    <CheckCircle2 size={15} />
                                                                    Sudah Ditandatangani
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <PenLine size={15} />
                                                                    Tanda Tangani
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>

                                                    {signed && anonymous && (
                                                        <p className="mt-3 text-xs text-emerald-700">
                                                            Tanda tangan Anda dikirim dengan status anonim.
                                                        </p>
                                                    )}
                                                </article>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <EmptyState
                                        title="Belum ada petisi"
                                        description="Petisi publik yang tersedia akan ditampilkan di sini."
                                    />
                                )}
                            </section>
                        )}

<<<<<<< HEAD
                        {/* ================================== */}
                        {/* POLLING */}
                        {/* ================================== */}

=======
                        {/* POLLING */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        {activeTab === 'polling' && (
                            <section className="space-y-5">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        Polling Tematik
                                    </h2>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                    <p className="mt-1 text-sm text-slate-500">
                                        Sampaikan pendapat Anda melalui polling publik.
                                    </p>
                                </div>

                                {polls.length > 0 ? (
                                    polls.map((poll) => {
                                        const options = Array.isArray(poll.opsi)
                                            ? poll.opsi
                                            : [];

<<<<<<< HEAD
                                        const totalVotes = Number(poll.suara_count || 0);
                                        const hasVoted = votedPolls.includes(poll.id);
                                        const results = pollResults[poll.id] || [];

=======
                                        const results = pollResults[poll.id] || [];

                                        const totalVotes = results.reduce(
                                            (total, item) =>
                                                total + Number(item.total || 0),
                                            0
                                        );

                                        const hasVoted = votedPolls.includes(poll.id);

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                        const isExpired =
                                            poll.berakhir_pada &&
                                            new Date(poll.berakhir_pada) < new Date();

                                        return (
                                            <article
                                                key={poll.id}
                                                className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                                                        {categoryLabel(poll.kategori)}
                                                    </span>

                                                    <span className="text-xs text-slate-400">
                                                        <Clock3
                                                            size={14}
                                                            className="mr-1 inline"
                                                        />
                                                        Berakhir {formatDate(poll.berakhir_pada)}
                                                    </span>
                                                </div>

                                                <h3 className="mt-4 text-base font-bold text-slate-800">
                                                    {poll.pertanyaan}
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-500">
<<<<<<< HEAD
                                                    Pilih salah satu jawaban berikut.
=======
                                                    {hasVoted
                                                        ? 'Terima kasih atas partisipasi Anda.'
                                                        : 'Pilih salah satu jawaban berikut.'}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                </p>

                                                <div className="mt-5 space-y-3">
                                                    {options.map((option, index) => {
                                                        const result = results.find(
                                                            (item) => item.pilihan === option
                                                        );

                                                        const votes = Number(result?.total || 0);

                                                        const percentage = totalVotes > 0
                                                            ? (votes / totalVotes) * 100
                                                            : 0;

                                                        return (
                                                            <button
                                                                key={`${poll.id}-${index}`}
                                                                onClick={() => {
                                                                    if (!hasVoted && !isExpired) {
                                                                        setSelectedOptions((current) => ({
                                                                            ...current,
                                                                            [poll.id]: option,
                                                                        }));
                                                                    }
                                                                }}
                                                                disabled={hasVoted || isExpired}
                                                                className={`w-full rounded-xl border p-3 text-left transition ${
                                                                    selectedOptions[poll.id] === option
                                                                        ? 'border-blue-500 bg-blue-50'
                                                                        : 'border-slate-200 hover:border-blue-200'
                                                                }`}
                                                            >
                                                                <div className="flex items-center justify-between gap-3">
                                                                    <span className="text-sm font-medium text-slate-700">
                                                                        {option}
                                                                    </span>

<<<<<<< HEAD
                                                                    {hasVoted && (
                                                                        <span className="text-xs font-bold text-blue-700">
                                                                            {Math.round(percentage)}%
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                {hasVoted && (
                                                                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                                                        <div
                                                                            className="h-full rounded-full bg-blue-600 transition-all"
                                                                            style={{
                                                                                width: `${percentage}%`,
                                                                            }}
                                                                        />
                                                                    </div>
=======
                                                                    <span className="text-xs font-bold text-slate-500">
                                                                        {formatNumber(votes)} suara
                                                                    </span>
                                                                </div>

                                                                {(hasVoted || isExpired) && (
                                                                    <>
                                                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                                                            <div
                                                                                className="h-full rounded-full bg-blue-600 transition-all"
                                                                                style={{
                                                                                    width: `${percentage}%`,
                                                                                }}
                                                                            />
                                                                        </div>

                                                                        <p className="mt-1 text-right text-xs text-slate-500">
                                                                            {percentage.toFixed(1)}%
                                                                        </p>
                                                                    </>
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                                                )}
                                                            </button>
                                                        );
                                                    })}
                                                </div>

                                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                                    <span className="text-xs text-slate-400">
                                                        {formatNumber(totalVotes)} suara masuk
                                                    </span>

                                                    {hasVoted ? (
                                                        <span className="text-xs font-semibold text-emerald-700">
                                                            <CheckCircle2
                                                                size={15}
                                                                className="mr-1 inline"
                                                            />
                                                            Suara berhasil diberikan
                                                        </span>
                                                    ) : isExpired ? (
                                                        <span className="text-xs font-semibold text-red-600">
                                                            Polling telah berakhir
                                                        </span>
                                                    ) : (
                                                        <button
                                                            onClick={() => handleVote(poll)}
                                                            disabled={
                                                                !selectedOptions[poll.id] ||
                                                                actionLoading === `poll-${poll.id}`
                                                            }
                                                            className="rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                                                        >
                                                            {actionLoading === `poll-${poll.id}`
                                                                ? 'Mengirim...'
                                                                : 'Kirim Suara'}
                                                        </button>
                                                    )}
                                                </div>
<<<<<<< HEAD
=======

                                                {!isAuthenticated && !isExpired && (
                                                    <p className="mt-3 text-xs text-blue-700">
                                                        <LockKeyhole size={13} className="mr-1 inline" />
                                                        Login atau daftar untuk ikut voting.
                                                    </p>
                                                )}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                            </article>
                                        );
                                    })
                                ) : (
                                    <EmptyState
                                        title="Belum ada polling"
                                        description="Polling tematik yang tersedia akan ditampilkan di sini."
                                    />
                                )}
                            </section>
                        )}
                    </>
                )}

                {/* FOOTER */}
                <footer className="border-t border-slate-200 py-6 text-center">
                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} SIKAP — Sistem Informasi
                        Kebijakan dan Aspirasi Publik
                    </p>
                </footer>
            </div>

            {/* MODAL DETAIL BERITA */}
            {selectedArticle && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
                    onClick={() => setSelectedArticle(null)}
                >
                    <div
                        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl md:p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                {categoryLabel(selectedArticle.kategori)}
                            </span>

                            <button
                                onClick={() => setSelectedArticle(null)}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Tutup detail berita"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <span className="mt-6 block text-xs font-semibold uppercase tracking-wide text-orange-600">
                            Berita Resmi
                        </span>

                        <h2 className="mt-2 text-xl font-bold leading-snug text-slate-800 md:text-2xl">
                            {selectedArticle.judul}
                        </h2>

                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                            <span>
                                {selectedArticle.penulis?.nama || 'Redaksi SIKAP'}
                            </span>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                            <span>{formatDate(selectedArticle.dibuat_pada)}</span>
                        </div>

                        <div className="my-6 border-t border-slate-100" />

                        <p className="whitespace-pre-line text-sm leading-8 text-slate-600">
                            {selectedArticle.isi || 'Belum ada isi informasi.'}
                        </p>

                        <button
                            onClick={() => setSelectedArticle(null)}
                            className="mt-7 w-full rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            )}
<<<<<<< HEAD
=======

            {/* MODAL LOGIN / DAFTAR */}
            {showAuthPrompt && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4"
                    onClick={() => setShowAuthPrompt(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="auth-prompt-title"
                        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowAuthPrompt(false)}
                            aria-label="Tutup modal"
                            className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                        >
                            <X size={19} />
                        </button>

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                            <LockKeyhole size={25} />
                        </div>

                        <h2
                            id="auth-prompt-title"
                            className="mt-4 text-center text-xl font-bold text-slate-800"
                        >
                            Masuk untuk Berpartisipasi
                        </h2>

                        <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
                            {authPromptMessage}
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

// ==========================================
// KOMPONEN TAB
// ==========================================

function TabButton({ active, onClick, icon: Icon, children }) {
    return (
        <button
            onClick={onClick}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                active
                    ? 'bg-blue-700 text-white'
                    : 'bg-white text-slate-500 hover:bg-slate-100'
            }`}
        >
            <Icon size={17} />
            {children}
        </button>
    );
}

// ==========================================
// KARTU RINGKASAN
// ==========================================

function SummaryCard({ label, value, icon: Icon, color }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700',
        green: 'bg-emerald-50 text-emerald-700',
        orange: 'bg-orange-50 text-orange-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}>
                <Icon size={20} />
            </div>

<<<<<<< HEAD
            <p className="mt-4 text-xs text-slate-500">{label}</p>
=======
            <p className="mt-4 text-xs text-slate-500">
                {label}
            </p>

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            <p className="mt-1 text-2xl font-bold text-slate-800">
                {formatNumber(value)}
            </p>
        </div>
    );
}

// ==========================================
// STATUS PETISI
// ==========================================

function StatusBadge({ status }) {
    const styles = {
        pengumpulan: 'bg-orange-50 text-orange-700',
        terkirim: 'bg-blue-50 text-blue-700',
        diterima: 'bg-emerald-50 text-emerald-700',
        ditolak: 'bg-red-50 text-red-700',
    };

    const labels = {
        pengumpulan: 'Pengumpulan',
        terkirim: 'Terkirim',
        diterima: 'Diterima',
        ditolak: 'Ditolak',
    };

    return (
        <span
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                styles[status] || 'bg-slate-100 text-slate-600'
            }`}
        >
            {labels[status] || status}
        </span>
    );
}

// ==========================================
// EMPTY STATE
// ==========================================

function EmptyState({ title, description }) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
            <Newspaper size={32} className="mx-auto text-slate-300" />

            <h3 className="mt-4 font-semibold text-slate-700">
                {title}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
                {description}
            </p>
        </div>
    );
}
