
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    Newspaper,
    FileText,
    Vote,
    CalendarDays,
    Clock3,
    ArrowUpRight,
    X,
    CheckCircle2,
    PenLine,
    Users,
    ChevronRight,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

// DATA BERITA STATIS
const articles = [
    {
        id: 1,
        category: 'Pendidikan',
        title: 'Peningkatan Kualitas Pendidikan Melalui Pemerataan Fasilitas Sekolah',
        excerpt:
            'Pemerataan fasilitas pendidikan menjadi salah satu langkah penting untuk meningkatkan kualitas pembelajaran di berbagai wilayah.',
        content:
            'Pemerataan fasilitas pendidikan merupakan bagian penting dalam meningkatkan kualitas pembelajaran. Ketersediaan ruang kelas, perpustakaan, laboratorium, dan fasilitas pendukung lainnya perlu diperhatikan agar seluruh masyarakat memperoleh kesempatan pendidikan yang setara.',
        date: '30 November 2026',
        author: 'Redaksi SIKAP',
        type: 'Analisis Kebijakan',
    },
    {
        id: 2,
        category: 'Lingkungan',
        title: 'Pengelolaan Sampah dan Kesadaran Lingkungan Masyarakat',
        excerpt:
            'Pengelolaan sampah membutuhkan keterlibatan masyarakat dan dukungan kebijakan yang berkelanjutan.',
        content:
            'Permasalahan sampah membutuhkan pendekatan yang melibatkan pemerintah dan masyarakat. Edukasi pemilahan sampah, penyediaan fasilitas, serta pengawasan pengelolaan sampah menjadi beberapa aspek yang perlu diperhatikan.',
        date: '28 November 2026',
        author: 'Redaksi SIKAP',
        type: 'Informasi Publik',
    },
    {
        id: 3,
        category: 'Hukum',
        title: 'Pentingnya Keterbukaan Informasi dalam Pelayanan Publik',
        excerpt:
            'Akses terhadap informasi publik menjadi bagian penting dalam mendorong transparansi pemerintahan.',
        content:
            'Keterbukaan informasi publik membantu masyarakat memahami kebijakan dan mengawasi penyelenggaraan pemerintahan. Informasi yang mudah diakses juga mendukung partisipasi masyarakat dalam proses pengambilan keputusan.',
        date: '25 November 2026',
        author: 'Redaksi SIKAP',
        type: 'Analisis Kebijakan',
    },
    {
        id: 4,
        category: 'Ekonomi',
        title: 'Pemberdayaan UMKM untuk Mendorong Pertumbuhan Ekonomi Lokal',
        excerpt:
            'Dukungan terhadap usaha mikro, kecil, dan menengah dapat memperkuat perekonomian masyarakat.',
        content:
            'UMKM memiliki peran penting dalam perekonomian lokal. Dukungan berupa akses pembiayaan, pelatihan, pemasaran, dan pendampingan dapat membantu meningkatkan daya saing pelaku usaha.',
        date: '22 November 2026',
        author: 'Redaksi SIKAP',
        type: 'Informasi Publik',
    },
    {
        id: 5,
        category: 'Fasilitas Umum',
        title: 'Evaluasi Kelayakan Fasilitas Umum untuk Masyarakat',
        excerpt:
            'Pemeliharaan fasilitas umum diperlukan untuk memastikan kenyamanan dan keamanan masyarakat.',
        content:
            'Fasilitas umum seperti jalan, penerangan, taman, dan ruang publik perlu dirawat secara berkala. Masyarakat juga dapat berpartisipasi dengan menyampaikan laporan dan masukan terkait kondisi fasilitas tersebut.',
        date: '20 November 2026',
        author: 'Redaksi SIKAP',
        type: 'Informasi Publik',
    },
];

// DATA PETISI STATIS
const initialPetitions = [
    {
        id: 1,
        title: 'Perbaikan Infrastruktur Jalan di Wilayah Permukiman',
        description:
            'Mengusulkan perbaikan jalan yang mengalami kerusakan untuk meningkatkan keselamatan dan kenyamanan masyarakat.',
        category: 'Fasilitas Umum',
        signatures: 1250,
        target: 1500,
        status: 'Pengumpulan',
        deadline: '15 Desember 2026',
    },
    {
        id: 2,
        title: 'Peningkatan Fasilitas Pendidikan Sekolah',
        description:
            'Mendorong pemerataan fasilitas belajar dan peningkatan sarana pendidikan.',
        category: 'Pendidikan',
        signatures: 850,
        target: 1000,
        status: 'Terkirim',
        deadline: '30 November 2026',
    },
    {
        id: 3,
        title: 'Penambahan Ruang Terbuka Hijau',
        description:
            'Mengusulkan penambahan ruang terbuka hijau sebagai area publik yang sehat dan nyaman.',
        category: 'Lingkungan',
        signatures: 420,
        target: 1000,
        status: 'Pengumpulan',
        deadline: '20 Desember 2026',
    },
];

// DATA POLLING STATIS
const initialPolls = [
    {
        id: 1,
        title: 'Apa prioritas utama pembangunan fasilitas publik?',
        category: 'Fasilitas Umum',
        options: [
            { label: 'Perbaikan jalan', votes: 120 },
            { label: 'Penerangan jalan', votes: 85 },
            { label: 'Ruang terbuka hijau', votes: 65 },
            { label: 'Transportasi umum', votes: 40 },
        ],
        deadline: '10 Desember 2026',
        active: true,
    },
    {
        id: 2,
        title: 'Program apa yang paling dibutuhkan untuk pendidikan?',
        category: 'Pendidikan',
        options: [
            { label: 'Peningkatan fasilitas sekolah', votes: 150 },
            { label: 'Bantuan pendidikan', votes: 110 },
            { label: 'Pelatihan guru', votes: 75 },
        ],
        deadline: '15 Desember 2026',
        active: true,
    },
];

const categories = [
    'Semua',
    'Pendidikan',
    'Hukum',
    'Lingkungan',
    'Ekonomi',
    'Fasilitas Umum',
];

export default function InformasiResmi() {
    const [activeTab, setActiveTab] = useState('berita');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Semua');
    const [selectedArticle, setSelectedArticle] = useState(null);

    const [petitions, setPetitions] = useState(initialPetitions);
    const [signedPetitions, setSignedPetitions] = useState([]);
    const [anonymous, setAnonymous] = useState(false);

    const [polls, setPolls] = useState(initialPolls);
    const [votedPolls, setVotedPolls] = useState({});
    const [selectedOptions, setSelectedOptions] = useState({});

    const filteredArticles = useMemo(() => {
        return articles.filter((article) => {
            const matchesCategory =
                category === 'Semua' || article.category === category;

            const matchesSearch =
                article.title.toLowerCase().includes(search.toLowerCase()) ||
                article.excerpt.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [search, category]);

    const handleSignPetition = (id) => {
        if (signedPetitions.includes(id)) return;

        setPetitions((current) =>
            current.map((petition) =>
                petition.id === id
                    ? {
                          ...petition,
                          signatures: petition.signatures + 1,
                      }
                    : petition
            )
        );

        setSignedPetitions((current) => [...current, id]);
    };

    const handleVote = (pollId) => {
        const selected = selectedOptions[pollId];

        if (selected === undefined || votedPolls[pollId]) return;

        setPolls((current) =>
            current.map((poll) =>
                poll.id === pollId
                    ? {
                          ...poll,
                          options: poll.options.map((option, index) =>
                              index === Number(selected)
                                  ? { ...option, votes: option.votes + 1 }
                                  : option
                          ),
                      }
                    : poll
            )
        );

        setVotedPolls((current) => ({
            ...current,
            [pollId]: true,
        }));
    };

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

                {/* TAB NAVIGASI */}
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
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

                {/* BERITA */}
                {activeTab === 'berita' && (
                    <section className="space-y-5">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Berita & Analisis Kebijakan
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Informasi dan perkembangan isu publik.
                            </p>
                        </div>

                        {/* PENCARIAN */}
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
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* KATEGORI */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setCategory(item)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                                        category === item
                                            ? 'bg-blue-700 text-white'
                                            : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                    }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <p className="text-xs text-slate-500">
                            Menampilkan {filteredArticles.length} informasi
                        </p>

                        {/* DAFTAR BERITA */}
                        {filteredArticles.length > 0 ? (
                            <div className="grid gap-4 md:grid-cols-2">
                                {filteredArticles.map((article) => (
                                    <article
                                        key={article.id}
                                        className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                {article.category}
                                            </span>

                                            <span className="text-[11px] text-slate-400">
                                                {article.date}
                                            </span>
                                        </div>

                                        <span className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-orange-600">
                                            {article.type}
                                        </span>

                                        <h3 className="mt-2 text-base font-bold leading-snug text-slate-800">
                                            {article.title}
                                        </h3>

                                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                                            {article.excerpt}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                            <span className="text-xs text-slate-400">
                                                {article.author}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    setSelectedArticle(article)
                                                }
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
                                title="Informasi tidak ditemukan"
                                description="Coba gunakan kata kunci atau kategori lainnya."
                            />
                        )}
                    </section>
                )}

                {/* PETISI */}
                {activeTab === 'petisi' && (
                    <section className="space-y-5">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Petisi Publik
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Dukung aspirasi masyarakat melalui petisi resmi.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <SummaryCard
                                label="Total Petisi"
                                value={petitions.length}
                                icon={FileText}
                                color="blue"
                            />
                            <SummaryCard
                                label="Petisi Terkirim"
                                value={petitions.filter(
                                    (p) => p.status === 'Terkirim'
                                ).length}
                                icon={CheckCircle2}
                                color="green"
                            />
                            <SummaryCard
                                label="Petisi Dikumpulkan"
                                value={petitions.filter(
                                    (p) => p.status === 'Pengumpulan'
                                ).length}
                                icon={Users}
                                color="orange"
                            />
                        </div>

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

                        <div className="space-y-4">
                            {petitions.map((petition) => {
                                const progress = Math.min(
                                    (petition.signatures / petition.target) * 100,
                                    100
                                );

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
                                                {petition.category}
                                            </span>

                                            <StatusBadge status={petition.status} />
                                        </div>

                                        <h3 className="mt-4 text-base font-bold text-slate-800">
                                            {petition.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                            {petition.description}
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
                                                    style={{
                                                        width: `${progress}%`,
                                                    }}
                                                />
                                            </div>

                                            <div className="mt-2 flex justify-between text-xs text-slate-400">
                                                <span>
                                                    {petition.signatures.toLocaleString('id-ID')} tanda tangan
                                                </span>
                                                <span>
                                                    Target {petition.target.toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                            <span className="text-xs text-slate-500">
                                                <CalendarDays
                                                    size={14}
                                                    className="mr-1 inline"
                                                />
                                                Batas: {petition.deadline}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleSignPetition(petition.id)
                                                }
                                                disabled={signed}
                                                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                                                    signed
                                                        ? 'cursor-not-allowed bg-emerald-50 text-emerald-700'
                                                        : 'bg-blue-700 text-white hover:bg-blue-800'
                                                }`}
                                            >
                                                {signed ? (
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
                                                Tanda tangan Anda ditampilkan secara anonim.
                                            </p>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* POLLING */}
                {activeTab === 'polling' && (
                    <section className="space-y-5">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Polling Tematik
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Sampaikan pendapat Anda melalui polling publik.
                            </p>
                        </div>

                        {polls.map((poll) => {
                            const totalVotes = poll.options.reduce(
                                (total, option) => total + option.votes,
                                0
                            );

                            const hasVoted = votedPolls[poll.id];

                            return (
                                <article
                                    key={poll.id}
                                    className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                                            {poll.category}
                                        </span>

                                        <span className="text-xs text-slate-400">
                                            <Clock3
                                                size={14}
                                                className="mr-1 inline"
                                            />
                                            Berakhir {poll.deadline}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-base font-bold text-slate-800">
                                        {poll.title}
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Pilih salah satu jawaban berikut.
                                    </p>

                                    <div className="mt-5 space-y-3">
                                        {poll.options.map((option, index) => {
                                            const percentage =
                                                totalVotes > 0
                                                    ? (option.votes / totalVotes) * 100
                                                    : 0;

                                            return (
                                                <div key={option.label}>
                                                    <button
                                                        onClick={() =>
                                                            !hasVoted &&
                                                            setSelectedOptions(
                                                                (current) => ({
                                                                    ...current,
                                                                    [poll.id]: index,
                                                                })
                                                            )
                                                        }
                                                        disabled={hasVoted}
                                                        className={`w-full rounded-xl border p-3 text-left transition ${
                                                            selectedOptions[poll.id] === index
                                                                ? 'border-blue-500 bg-blue-50'
                                                                : 'border-slate-200 hover:border-blue-200'
                                                        }`}
                                                    >
                                                        <div className="flex items-center justify-between gap-3">
                                                            <span className="text-sm font-medium text-slate-700">
                                                                {option.label}
                                                            </span>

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
                                                        )}
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                        <span className="text-xs text-slate-400">
                                            {totalVotes.toLocaleString('id-ID')} suara masuk
                                        </span>

                                        {hasVoted ? (
                                            <span className="text-xs font-semibold text-emerald-700">
                                                <CheckCircle2
                                                    size={15}
                                                    className="mr-1 inline"
                                                />
                                                Suara berhasil diberikan
                                            </span>
                                        ) : (
                                            <button
                                                onClick={() => handleVote(poll.id)}
                                                disabled={
                                                    selectedOptions[poll.id] === undefined
                                                }
                                                className="rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                                            >
                                                Kirim Suara
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </section>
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
                                {selectedArticle.category}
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
                            {selectedArticle.type}
                        </span>

                        <h2 className="mt-2 text-xl font-bold leading-snug text-slate-800 md:text-2xl">
                            {selectedArticle.title}
                        </h2>

                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                            <span>{selectedArticle.author}</span>
                            <span>{selectedArticle.date}</span>
                        </div>

                        <div className="my-6 border-t border-slate-100" />

                        <p className="text-sm leading-8 text-slate-600">
                            {selectedArticle.content}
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
        </DashboardLayout>
    );
}

// KOMPONEN TAB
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

// KOMPONEN KARTU RINGKASAN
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

            <p className="mt-4 text-xs text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{value}</p>
        </div>
    );
}

// KOMPONEN STATUS PETISI
function StatusBadge({ status }) {
    const styles = {
        Pengumpulan: 'bg-orange-50 text-orange-700',
        Terkirim: 'bg-blue-50 text-blue-700',
        Diterima: 'bg-emerald-50 text-emerald-700',
        Ditolak: 'bg-red-50 text-red-700',
    };

    return (
        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status] || 'bg-slate-100 text-slate-600'}`}>
            {status}
        </span>
    );
}

// KOMPONEN KOSONG
function EmptyState({ title, description }) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
            <Newspaper size={32} className="mx-auto text-slate-300" />
            <h3 className="mt-4 font-semibold text-slate-700">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{description}</p>
        </div>
    );
}
