
import React, { useMemo, useState } from 'react';
import {
    MessageSquareText,
    ThumbsUp,
    Send,
    TrendingUp,
    Clock3,
    Plus,
    X,
    Flag,
    ShieldCheck,
    Eye,
    EyeOff,
    Search,
    Users,
    Megaphone,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';

// Data statis postingan
const initialPosts = [
    {
        id: 1,
        nama: 'Andi Pratama',
        inisial: 'AP',
        anonim: false,
        lokasi: 'Depok, Jawa Barat',
        waktu: '15 menit yang lalu',
        kategori: 'Pendidikan',
        isi: 'Mohon adanya evaluasi fasilitas ruang kelas di beberapa kampus. Masih banyak ruang kelas yang memiliki proyektor rusak dan pendingin ruangan yang tidak berfungsi.',
        upvotes: 24,
        comments: [
            {
                id: 1,
                nama: 'Siti Rahma',
                isi: 'Setuju, fasilitas belajar memang perlu diperhatikan.',
                waktu: '10 menit yang lalu',
            },
            {
                id: 2,
                nama: 'Budi Santoso',
                isi: 'Semoga segera ada tindak lanjut.',
                waktu: '5 menit yang lalu',
            },
        ],
    },
    {
        id: 2,
        nama: 'Warga Anonim',
        inisial: 'AN',
        anonim: true,
        lokasi: 'Bogor, Jawa Barat',
        waktu: '1 jam yang lalu',
        kategori: 'Fasilitas Umum',
        isi: 'Lampu penerangan jalan di sekitar permukiman kami sudah beberapa minggu tidak menyala. Kondisi ini cukup membahayakan pengguna jalan pada malam hari.',
        upvotes: 42,
        comments: [
            {
                id: 1,
                nama: 'Rizky',
                isi: 'Lokasinya di daerah mana, ya?',
                waktu: '30 menit yang lalu',
            },
        ],
    },
    {
        id: 3,
        nama: 'Dewi Lestari',
        inisial: 'DL',
        anonim: false,
        lokasi: 'Jakarta Selatan',
        waktu: '3 jam yang lalu',
        kategori: 'Lingkungan',
        isi: 'Perlu ada perhatian lebih terhadap pengelolaan sampah di lingkungan sekitar. Tempat pembuangan sementara sering penuh dan menyebabkan sampah berserakan.',
        upvotes: 18,
        comments: [],
    },
    {
        id: 4,
        nama: 'Warga Anonim',
        inisial: 'AN',
        anonim: true,
        lokasi: 'Bekasi, Jawa Barat',
        waktu: 'Kemarin',
        kategori: 'Ekonomi',
        isi: 'Semoga program pelatihan keterampilan kerja untuk masyarakat dapat diperluas agar semakin banyak warga yang mendapatkan kesempatan meningkatkan kemampuan.',
        upvotes: 12,
        comments: [],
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

export default function MediaSosial() {
    const { user } = useAuth();

    const [posts, setPosts] = useState(initialPosts);
    const [activeTab, setActiveTab] = useState('terbaru');
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [search, setSearch] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [isiPostingan, setIsiPostingan] = useState('');
    const [kategoriPostingan, setKategoriPostingan] = useState('Pendidikan');
    const [anonim, setAnonim] = useState(false);

    const [likedPosts, setLikedPosts] = useState([]);
    const [openComments, setOpenComments] = useState([]);
    const [commentInputs, setCommentInputs] = useState({});
    const [reportedPosts, setReportedPosts] = useState([]);

    const namaPengguna = user?.nama || 'Pengguna SIKAP';

    // Filter dan pengurutan postingan
    const filteredPosts = useMemo(() => {
        let result = [...posts];

        if (activeCategory !== 'Semua') {
            result = result.filter(
                (post) => post.kategori === activeCategory
            );
        }

        if (search.trim()) {
            result = result.filter((post) =>
                `${post.isi} ${post.nama} ${post.kategori}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        if (activeTab === 'trending') {
            result.sort((a, b) => b.upvotes - a.upvotes);
        } else {
            result.sort((a, b) => b.id - a.id);
        }

        return result;
    }, [posts, activeCategory, activeTab, search]);

    // Membuat postingan baru
    const handleCreatePost = (e) => {
        e.preventDefault();

        if (!isiPostingan.trim()) return;

        const newPost = {
            id: Date.now(),
            nama: anonim ? 'Warga Anonim' : namaPengguna,
            inisial: anonim
                ? 'AN'
                : namaPengguna
                    .split(' ')
                    .map((word) => word[0])
                    .join('')
                    .substring(0, 2)
                    .toUpperCase(),
            anonim,
            lokasi: 'Lokasi tidak ditampilkan',
            waktu: 'Baru saja',
            kategori: kategoriPostingan,
            isi: isiPostingan.trim(),
            upvotes: 0,
            comments: [],
        };

        setPosts((prev) => [newPost, ...prev]);
        setIsiPostingan('');
        setAnonim(false);
        setKategoriPostingan('Pendidikan');
        setShowForm(false);
        setActiveTab('terbaru');
        setActiveCategory('Semua');
    };

    // Upvote postingan
    const handleUpvote = (postId) => {
        const alreadyLiked = likedPosts.includes(postId);

        setLikedPosts((prev) =>
            alreadyLiked
                ? prev.filter((id) => id !== postId)
                : [...prev, postId]
        );

        setPosts((prev) =>
            prev.map((post) =>
                post.id === postId
                    ? {
                        ...post,
                        upvotes: post.upvotes + (alreadyLiked ? -1 : 1),
                    }
                    : post
            )
        );
    };

    // Membuka dan menutup komentar
    const toggleComments = (postId) => {
        setOpenComments((prev) =>
            prev.includes(postId)
                ? prev.filter((id) => id !== postId)
                : [...prev, postId]
        );
    };

    // Menambahkan komentar
    const handleComment = (postId) => {
        const isi = commentInputs[postId]?.trim();

        if (!isi) return;

        const newComment = {
            id: Date.now(),
            nama: namaPengguna,
            isi,
            waktu: 'Baru saja',
        };

        setPosts((prev) =>
            prev.map((post) =>
                post.id === postId
                    ? {
                        ...post,
                        comments: [...post.comments, newComment],
                    }
                    : post
            )
        );

        setCommentInputs((prev) => ({
            ...prev,
            [postId]: '',
        }));
    };

    // Simulasi laporan postingan
    const handleReport = (postId) => {
        if (reportedPosts.includes(postId)) return;

        setReportedPosts((prev) => [...prev, postId]);
        alert('Laporan berhasil dicatat (simulasi).');
    };

    return (
        <DashboardLayout
            title="Media Sosial"
            subtitle="Ruang aspirasi dan diskusi masyarakat"
        >
            <div className="space-y-6">

                {/* Header halaman */}
                <section className="overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-xl">
                            <div className="mb-3 flex items-center gap-2 text-blue-200">
                                <Megaphone size={18} />
                                <span className="text-sm font-medium">
                                    Suara Masyarakat
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold md:text-3xl">
                                Sampaikan Aspirasi, Bawa Perubahan
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-blue-100 md:text-base">
                                Bagikan keresahan, ide, dan masukan untuk
                                membangun lingkungan yang lebih baik.
                                Setiap suara memiliki arti.
                            </p>

                            <button
                                onClick={() => setShowForm(true)}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#173F75] transition hover:bg-blue-50"
                            >
                                <Plus size={18} />
                                Buat Aspirasi
                            </button>
                        </div>

                        <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full bg-white/10 md:flex">
                            <MessageSquareText size={76} strokeWidth={1.3} />
                        </div>
                    </div>
                </section>

                {/* Ringkasan komunitas */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <SummaryCard
                        icon={Users}
                        label="Total Aspirasi"
                        value={posts.length + 128}
                        description="Aspirasi masyarakat"
                    />

                    <SummaryCard
                        icon={ThumbsUp}
                        label="Total Dukungan"
                        value={posts.reduce(
                            (total, post) => total + post.upvotes,
                            0
                        ) + 856}
                        description="Upvote dari masyarakat"
                    />

                    <SummaryCard
                        icon={MessageSquareText}
                        label="Total Diskusi"
                        value={posts.reduce(
                            (total, post) => total + post.comments.length,
                            0
                        ) + 342}
                        description="Komentar masyarakat"
                    />
                </section>

                {/* Form postingan */}
                {showForm && (
                    <section className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm md:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">
                                    Buat Aspirasi Baru
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    Sampaikan pendapat secara santun dan jelas.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleCreatePost}>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Kategori Aspirasi
                            </label>

                            <select
                                value={kategoriPostingan}
                                onChange={(e) =>
                                    setKategoriPostingan(e.target.value)
                                }
                                className="mb-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                            >
                                {categories
                                    .filter((item) => item !== 'Semua')
                                    .map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                            </select>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Isi Aspirasi
                            </label>

                            <textarea
                                value={isiPostingan}
                                onChange={(e) =>
                                    setIsiPostingan(e.target.value)
                                }
                                rows={5}
                                maxLength={1000}
                                placeholder="Ceritakan permasalahan atau masukan yang ingin kamu sampaikan..."
                                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <div className="mt-2 flex justify-end text-xs text-slate-400">
                                {isiPostingan.length}/1000 karakter
                            </div>

                            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-4">
                                <input
                                    type="checkbox"
                                    checked={anonim}
                                    onChange={(e) => setAnonim(e.target.checked)}
                                    className="mt-1 h-4 w-4 accent-blue-700"
                                />

                                <div>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <EyeOff size={16} />
                                        Tampilkan sebagai anonim
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                        Nama kamu tidak akan ditampilkan pada
                                        postingan. Identitas akun tetap
                                        digunakan oleh sistem.
                                    </p>
                                </div>
                            </label>

                            <div className="mt-5 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={!isiPostingan.trim()}
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Send size={16} />
                                    Publikasikan
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {/* Feed aspirasi */}
                <section>
                    <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Aspirasi Masyarakat
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Lihat dan dukung suara masyarakat lainnya.
                            </p>
                        </div>

                        <div className="relative w-full md:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari aspirasi..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Tab terbaru dan trending */}
                    <div className="mb-5 flex gap-2 border-b border-slate-200">
                        <button
                            onClick={() => setActiveTab('terbaru')}
                            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                                activeTab === 'terbaru'
                                    ? 'border-[#173F75] text-[#173F75]'
                                    : 'border-transparent text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            <Clock3 size={17} />
                            Terbaru
                        </button>

                        <button
                            onClick={() => setActiveTab('trending')}
                            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                                activeTab === 'trending'
                                    ? 'border-[#173F75] text-[#173F75]'
                                    : 'border-transparent text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            <TrendingUp size={17} />
                            Trending
                        </button>
                    </div>

                    {/* Filter kategori */}
                    <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                                    activeCategory === category
                                        ? 'bg-[#173F75] text-white'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Daftar postingan */}
                    <div className="space-y-4">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md md:p-6"
                                >
                                    {/* Identitas pembuat */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#173F75]">
                                                {post.inisial}
                                            </div>

                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h4 className="text-sm font-bold text-slate-800">
                                                        {post.nama}
                                                    </h4>

                                                    {post.anonim && (
                                                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">
                                                            Anonim
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    {post.lokasi} · {post.waktu}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleReport(post.id)}
                                            disabled={reportedPosts.includes(post.id)}
                                            title="Laporkan postingan"
                                            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 disabled:text-slate-300"
                                        >
                                            <Flag size={17} />
                                        </button>
                                    </div>

                                    {/* Isi postingan */}
                                    <div className="mt-4">
                                        <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                                            {post.kategori}
                                        </span>

                                        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
                                            {post.isi}
                                        </p>
                                    </div>

                                    {/* Jumlah interaksi */}
                                    <div className="mt-4 flex items-center justify-between border-b border-slate-100 pb-3 text-xs text-slate-400">
                                        <span>
                                            {post.upvotes} dukungan
                                        </span>
                                        <span>
                                            {post.comments.length} komentar
                                        </span>
                                    </div>

                                    {/* Tombol interaksi */}
                                    <div className="flex gap-3 pt-3">
                                        <button
                                            onClick={() => handleUpvote(post.id)}
                                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                                                likedPosts.includes(post.id)
                                                    ? 'bg-blue-50 text-blue-700'
                                                    : 'text-slate-500 hover:bg-slate-50'
                                            }`}
                                        >
                                            <ThumbsUp size={17} />
                                            {likedPosts.includes(post.id)
                                                ? 'Didukung'
                                                : 'Dukung'}
                                        </button>

                                        <button
                                            onClick={() => toggleComments(post.id)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
                                        >
                                            <MessageSquareText size={17} />
                                            Komentar
                                        </button>
                                    </div>

                                    {/* Bagian komentar */}
                                    {openComments.includes(post.id) && (
                                        <div className="mt-4 border-t border-slate-100 pt-4">
                                            <h5 className="mb-3 text-sm font-bold text-slate-700">
                                                Diskusi
                                            </h5>

                                            <div className="space-y-3">
                                                {post.comments.map((comment) => (
                                                    <div
                                                        key={comment.id}
                                                        className="rounded-xl bg-slate-50 p-3"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="text-xs font-bold text-slate-700">
                                                                {comment.nama}
                                                            </span>
                                                            <span className="text-[10px] text-slate-400">
                                                                {comment.waktu}
                                                            </span>
                                                        </div>

                                                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                                            {comment.isi}
                                                        </p>
                                                    </div>
                                                ))}

                                                {post.comments.length === 0 && (
                                                    <p className="py-2 text-center text-xs text-slate-400">
                                                        Belum ada komentar. Jadilah
                                                        yang pertama berdiskusi.
                                                    </p>
                                                )}
                                            </div>

                                            <div className="mt-4 flex gap-2">
                                                <input
                                                    type="text"
                                                    value={commentInputs[post.id] || ''}
                                                    onChange={(e) =>
                                                        setCommentInputs((prev) => ({
                                                            ...prev,
                                                            [post.id]: e.target.value,
                                                        }))
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') {
                                                            handleComment(post.id);
                                                        }
                                                    }}
                                                    placeholder="Tulis komentar..."
                                                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                                />

                                                <button
                                                    onClick={() => handleComment(post.id)}
                                                    disabled={!commentInputs[post.id]?.trim()}
                                                    className="rounded-xl bg-[#173F75] px-4 text-white transition hover:bg-blue-900 disabled:opacity-40"
                                                >
                                                    <Send size={17} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            ))
                        ) : (
                            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
                                <MessageSquareText
                                    size={42}
                                    className="mx-auto text-slate-300"
                                />
                                <h4 className="mt-4 font-bold text-slate-700">
                                    Aspirasi tidak ditemukan
                                </h4>
                                <p className="mt-2 text-sm text-slate-400">
                                    Coba gunakan kata kunci atau kategori lain.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Pengingat komunitas */}
                <section className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <ShieldCheck
                        size={22}
                        className="mt-0.5 shrink-0 text-[#173F75]"
                    />

                    <div>
                        <h4 className="text-sm font-bold text-[#173F75]">
                            Jaga Ruang Diskusi Tetap Sehat
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            Sampaikan pendapat dengan sopan, hindari ujaran
                            kebencian, dan jangan membagikan informasi pribadi
                            orang lain. Gunakan fitur laporan jika menemukan
                            konten yang melanggar aturan.
                        </p>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}

// Komponen ringkasan
function SummaryCard({ icon: Icon, label, value, description }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-800">
                        {value.toLocaleString('id-ID')}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                        {description}
                    </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                    <Icon size={23} />
                </div>
            </div>
        </div>
    );
}
