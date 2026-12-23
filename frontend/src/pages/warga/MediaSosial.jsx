
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Heart,
    MessageCircle,
    MapPin,
    Image as ImageIcon,
    Send,
    Search,
    Plus,
    X,
    Flag,
    Trash2,
    Clock,
    ArrowUpDown,
    User,
    LoaderCircle,
    AlertCircle,
    MessageSquare,
    ChevronDown,
    ChevronUp,
    LogIn,
} from 'lucide-react';

import api, { STORAGE_BASE_URL } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';

const formatTanggal = (tanggal) => {
    if (!tanggal) return '';

    const date = new Date(tanggal);

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const getErrorMessage = (error) => {
    return (
        error.response?.data?.message ||
        error.response?.data?.errors?.isi?.[0] ||
        error.response?.data?.errors?.alasan?.[0] ||
        error.message ||
        'Terjadi kesalahan. Silakan coba lagi.'
    );
};

const getFotoUrl = (foto) => {
    if (!foto) return null;

    if (foto.startsWith('http://') || foto.startsWith('https://')) {
        return foto;
    }

    return `${STORAGE_BASE_URL}${foto}`;
};

export default function MediaSosial() {
    const { isAuthenticated } = useAuth();

    // DATA POSTINGAN
    const [posts, setPosts] = useState([]);
    const [likedPosts, setLikedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // PENCARIAN DAN FILTER
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('terbaru');
    const [filterJenis, setFilterJenis] = useState('semua');

    // FORM POSTINGAN
    const [isi, setIsi] = useState('');
    const [lokasi, setLokasi] = useState('');
    const [foto, setFoto] = useState(null);
    const [previewFoto, setPreviewFoto] = useState(null);
    const [anonim, setAnonim] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [postingLoading, setPostingLoading] = useState(false);

    // KOMENTAR
    const [selectedPost, setSelectedPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentInput, setCommentInput] = useState('');
    const [commentLoading, setCommentLoading] = useState(false);
    const [replyTo, setReplyTo] = useState(null);
    const [showComments, setShowComments] = useState({});

    // LAPORAN
    const [reportPost, setReportPost] = useState(null);
    const [reportReason, setReportReason] = useState('');
    const [reportLoading, setReportLoading] = useState(false);

    // MODAL LOGIN
    const [showAuthPrompt, setShowAuthPrompt] = useState(false);

    const requireLogin = () => {
        if (!isAuthenticated) {
            setShowAuthPrompt(true);
            return false;
        }

        return true;
    };

    // ==========================================
    // MENGAMBIL DATA POSTINGAN
    // ==========================================

    const loadPosts = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/postingan');

            const data = response.data?.data || [];

            setPosts(data);

            // SINKRONISASI STATUS LIKE DARI BACKEND
            // Agar status like tetap benar setelah halaman di-refresh.
            setLikedPosts(
                data
                    .filter((post) => Boolean(post.sudah_di_upvote))
                    .map((post) => post.id)
            );
        } catch (err) {
            console.error('Gagal mengambil postingan:', err);
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPosts();
    }, [loadPosts]);

    // ==========================================
    // FILTER DAN PENCARIAN
    // ==========================================

    const filteredPosts = useMemo(() => {
        let result = [...posts];

        if (filterJenis !== 'semua') {
            result = result.filter(
                (post) => post.jenis === filterJenis
            );
        }

        if (search.trim()) {
            const keyword = search.toLowerCase();

            result = result.filter((post) => {
                const isiPost = post.isi?.toLowerCase() || '';
                const lokasiPost = post.lokasi?.toLowerCase() || '';
                const namaPenulis =
                    post.penulis?.nama?.toLowerCase() || '';

                return (
                    isiPost.includes(keyword) ||
                    lokasiPost.includes(keyword) ||
                    namaPenulis.includes(keyword)
                );
            });
        }

        if (sortBy === 'terbaru') {
            result.sort(
                (a, b) =>
                    new Date(b.dibuat_pada) -
                    new Date(a.dibuat_pada)
            );
        } else if (sortBy === 'terlama') {
            result.sort(
                (a, b) =>
                    new Date(a.dibuat_pada) -
                    new Date(b.dibuat_pada)
            );
        } else if (sortBy === 'populer') {
            result.sort(
                (a, b) =>
                    (b.upvotes_count || 0) -
                    (a.upvotes_count || 0)
            );
        }

        return result;
    }, [posts, search, sortBy, filterJenis]);

    // ==========================================
    // MEMBUAT POSTINGAN
    // ==========================================

    const handleFotoChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('File harus berupa gambar.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert('Ukuran foto maksimal 2 MB.');
            return;
        }

        setFoto(file);

        if (previewFoto) {
            URL.revokeObjectURL(previewFoto);
        }

        setPreviewFoto(URL.createObjectURL(file));
    };

    const resetForm = () => {
        setIsi('');
        setLokasi('');
        setFoto(null);
        setAnonim(false);
        setShowForm(false);

        if (previewFoto) {
            URL.revokeObjectURL(previewFoto);
        }

        setPreviewFoto(null);
    };

    const handleCreatePost = async (event) => {
        event.preventDefault();

        if (!requireLogin()) return;

        if (!isi.trim()) {
            alert('Isi aspirasi tidak boleh kosong.');
            return;
        }

        const formData = new FormData();

        formData.append('jenis', 'aspirasi');
        formData.append('isi', isi.trim());
        formData.append('anonim', anonim ? '1' : '0');

        if (lokasi.trim()) {
            formData.append('lokasi', lokasi.trim());
        }

        if (foto) {
            formData.append('foto', foto);
        }

        setPostingLoading(true);

        try {
            await api.post('/postingan', formData);

            resetForm();
            await loadPosts();

            alert('Aspirasi berhasil dipublikasikan.');
        } catch (err) {
            console.error('Gagal membuat postingan:', err);
            alert(getErrorMessage(err));
        } finally {
            setPostingLoading(false);
        }
    };

    // ==========================================
    // LIKE / UNLIKE POSTINGAN
    // ==========================================

    const handleLike = async (post) => {
        if (!requireLogin()) return;

        const postId = post.id;
        const sebelumnyaLike = likedPosts.includes(postId);

        // Simpan kondisi awal untuk rollback jika gagal.
        const previousLikedPosts = [...likedPosts];
        const previousPosts = [...posts];

        // Optimistic update.
        setLikedPosts((current) =>
            sebelumnyaLike
                ? current.filter((id) => id !== postId)
                : [...current, postId]
        );

        setPosts((current) =>
            current.map((item) => {
                if (item.id !== postId) return item;

                return {
                    ...item,
                    upvotes_count: Math.max(
                        0,
                        (item.upvotes_count || 0) +
                            (sebelumnyaLike ? -1 : 1)
                    ),
                };
            })
        );

        try {
            const response = await api.post(
                `/postingan/${postId}/upvote`
            );

            const result = response.data?.data;

            if (result) {
                // Gunakan status final dari backend.
                setLikedPosts((current) => {
                    const filtered = current.filter(
                        (id) => id !== postId
                    );

                    return result.sudah_di_upvote
                        ? [...filtered, postId]
                        : filtered;
                });

                setPosts((current) =>
                    current.map((item) =>
                        item.id === postId
                            ? {
                                  ...item,
                                  upvotes_count:
                                      result.upvotes_count,
                                  sudah_di_upvote:
                                      result.sudah_di_upvote,
                              }
                            : item
                    )
                );
            }
        } catch (err) {
            console.error('Gagal melakukan upvote:', err);

            setLikedPosts(previousLikedPosts);
            setPosts(previousPosts);

            alert(getErrorMessage(err));
        }
    };

    // ==========================================
    // KOMENTAR DAN BALASAN
    // ==========================================

    const loadComments = async (postId) => {
        try {
            const response = await api.get(
                `/postingan/${postId}`
            );

            const data = response.data?.data;

            setComments(data?.komentar || []);
        } catch (err) {
            console.error('Gagal mengambil komentar:', err);
            alert(getErrorMessage(err));
        }
    };

    const toggleComments = async (post) => {
        const isOpen = Boolean(showComments[post.id]);

        setShowComments((current) => ({
            ...current,
            [post.id]: !isOpen,
        }));

        if (!isOpen) {
            setSelectedPost(post);
            setReplyTo(null);
            setCommentInput('');
            await loadComments(post.id);
        }
    };

    const handleCommentSubmit = async (event) => {
        event.preventDefault();

        if (!requireLogin()) return;

        if (!selectedPost || !commentInput.trim()) return;

        setCommentLoading(true);

        try {
            await api.post(
                `/postingan/${selectedPost.id}/komentar`,
                {
                    isi: commentInput.trim(),
                    induk_id: replyTo?.id || null,
                }
            );

            setCommentInput('');
            setReplyTo(null);

            await loadComments(selectedPost.id);
            await loadPosts();
        } catch (err) {
            console.error('Gagal mengirim komentar:', err);
            alert(getErrorMessage(err));
        } finally {
            setCommentLoading(false);
        }
    };

    const handleReply = (comment) => {
        if (!requireLogin()) return;

        setReplyTo(comment);
        setCommentInput(``);
    };

    // ==========================================
    // LAPORAN POSTINGAN
    // ==========================================

    const handleReportSubmit = async (event) => {
        event.preventDefault();

        if (!requireLogin()) return;

        if (!reportPost || !reportReason) {
            alert('Pilih alasan laporan terlebih dahulu.');
            return;
        }

        setReportLoading(true);

        try {
            await api.post('/laporan', {
                postingan_id: reportPost.id,
                alasan: reportReason,
            });

            alert('Laporan berhasil dikirim.');

            setReportPost(null);
            setReportReason('');
        } catch (err) {
            console.error('Gagal mengirim laporan:', err);
            alert(getErrorMessage(err));
        } finally {
            setReportLoading(false);
        }
    };

    // ==========================================
    // RENDER KOMENTAR
    // ==========================================

    const renderComment = (comment, isReply = false) => {
        const replies = comment.sub_komentar || [];

        return (
            <div
                key={comment.id}
                className={`${isReply ? 'ml-8 mt-3' : 'mt-4'}`}
            >
                <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                        <User size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="rounded-2xl bg-gray-50 px-4 py-3">
                            <p className="text-sm font-semibold text-gray-800">
                                {comment.penulis?.nama || 'Pengguna'}
                            </p>

                            <p className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-700">
                                {comment.isi}
                            </p>
                        </div>

                        <div className="mt-2 flex items-center gap-4 px-2 text-xs text-gray-400">
                            <span>
                                {formatTanggal(comment.dibuat_pada)}
                            </span>

                            {!isReply && (
                                <button
                                    type="button"
                                    onClick={() => handleReply(comment)}
                                    className="font-semibold text-blue-600 hover:text-blue-800"
                                >
                                    Balas
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {replies.map((reply) =>
                    renderComment(reply, true)
                )}
            </div>
        );
    };

    // ==========================================
    // TAMPILAN
    // ==========================================

    return (
        <DashboardLayout>
            <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">
                <div className="mx-auto max-w-5xl">

                    {/* HEADER */}
                    <div className="mb-7">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                                    Media Sosial
                                </h1>

                                <p className="mt-2 text-sm text-gray-500">
                                    Sampaikan aspirasi dan ikuti
                                    perkembangan masyarakat.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    if (requireLogin()) {
                                        setShowForm(true);
                                    }
                                }}
                                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                            >
                                <Plus size={18} />
                                Buat Aspirasi
                            </button>
                        </div>
                    </div>

                    {/* FORM BUAT POSTINGAN */}
                    {showForm && (
                        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <h2 className="text-lg font-bold text-gray-800">
                                    Buat Aspirasi
                                </h2>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleCreatePost}>
                                <textarea
                                    value={isi}
                                    onChange={(e) =>
                                        setIsi(e.target.value)
                                    }
                                    rows={5}
                                    maxLength={5000}
                                    placeholder="Apa yang ingin kamu sampaikan?"
                                    className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <div className="mt-2 text-right text-xs text-gray-400">
                                    {isi.length}/5000 karakter
                                </div>

                                <div className="mt-4">
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Lokasi (opsional)
                                    </label>

                                    <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                                        <MapPin
                                            size={18}
                                            className="text-gray-400"
                                        />

                                        <input
                                            type="text"
                                            value={lokasi}
                                            onChange={(e) =>
                                                setLokasi(e.target.value)
                                            }
                                            placeholder="Contoh: Depok"
                                            maxLength={150}
                                            className="w-full border-0 py-3 text-sm outline-none"
                                        />
                                    </div>
                                </div>

                                {previewFoto && (
                                    <div className="relative mt-4 inline-block">
                                        <img
                                            src={previewFoto}
                                            alt="Preview"
                                            className="max-h-64 rounded-xl object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFoto(null);
                                                URL.revokeObjectURL(
                                                    previewFoto
                                                );
                                                setPreviewFoto(null);
                                            }}
                                            className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                )}

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600">
                                            <ImageIcon size={19} />
                                            Tambah Foto

                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFotoChange}
                                                className="hidden"
                                            />
                                        </label>

                                        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                                            <input
                                                type="checkbox"
                                                checked={anonim}
                                                onChange={(e) =>
                                                    setAnonim(e.target.checked)
                                                }
                                                className="h-4 w-4 rounded border-gray-300 text-blue-600"
                                            />
                                            Kirim secara anonim
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={
                                            postingLoading || !isi.trim()
                                        }
                                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {postingLoading ? (
                                            <LoaderCircle
                                                size={17}
                                                className="animate-spin"
                                            />
                                        ) : (
                                            <Send size={17} />
                                        )}

                                        Publikasikan
                                    </button>
                                </div>

                                <p className="mt-3 text-xs text-gray-400">
                                    Format foto JPG, PNG, atau WEBP.
                                    Maksimal 2 MB.
                                </p>
                            </form>
                        </div>
                    )}

                    {/* PENCARIAN DAN FILTER */}
                    <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                        <div className="flex flex-col gap-3 md:flex-row">
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    placeholder="Cari aspirasi, lokasi, atau pengguna..."
                                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            <select
                                value={filterJenis}
                                onChange={(e) =>
                                    setFilterJenis(e.target.value)
                                }
                                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="semua">
                                    Semua postingan
                                </option>
                                <option value="aspirasi">
                                    Aspirasi
                                </option>
                                <option value="live_update">
                                    Live Update
                                </option>
                            </select>

                            <select
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value)
                                }
                                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="terbaru">
                                    Terbaru
                                </option>
                                <option value="terlama">
                                    Terlama
                                </option>
                                <option value="populer">
                                    Terpopuler
                                </option>
                            </select>
                        </div>
                    </div>

                    {/* DAFTAR POSTINGAN */}
                    <div className="space-y-5">
                        {loading ? (
                            <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
                                <LoaderCircle
                                    size={32}
                                    className="mx-auto animate-spin text-blue-600"
                                />

                                <p className="mt-3 text-sm text-gray-500">
                                    Memuat postingan...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                                <AlertCircle
                                    size={32}
                                    className="mx-auto text-red-500"
                                />

                                <p className="mt-3 font-semibold text-gray-800">
                                    Gagal memuat postingan
                                </p>

                                <p className="mt-1 text-sm text-gray-500">
                                    {error}
                                </p>

                                <button
                                    type="button"
                                    onClick={loadPosts}
                                    className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    Coba Lagi
                                </button>
                            </div>
                        ) : filteredPosts.length === 0 ? (
                            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
                                <MessageSquare
                                    size={36}
                                    className="mx-auto text-gray-300"
                                />

                                <h3 className="mt-4 font-semibold text-gray-800">
                                    Belum ada postingan
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Belum ditemukan aspirasi yang sesuai.
                                </p>
                            </div>
                        ) : (
                            filteredPosts.map((post) => {
                                const isLiked =
                                    likedPosts.includes(post.id);

                                const isCommentOpen =
                                    Boolean(showComments[post.id]);

                                const namaPenulis = post.anonim
                                    ? 'Anonim'
                                    : post.penulis?.nama || 'Pengguna';

                                return (
                                    <article
                                        key={post.id}
                                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                                    >
                                        <div className="p-5">
                                            {/* IDENTITAS PENULIS */}
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                                                        <User size={21} />
                                                    </div>

                                                    <div>
                                                        <h3 className="text-sm font-bold text-gray-800">
                                                            {namaPenulis}
                                                        </h3>

                                                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                                                            <Clock
                                                                size={13}
                                                            />

                                                            <span>
                                                                {formatTanggal(
                                                                    post.dibuat_pada
                                                                )}
                                                            </span>

                                                            {post.lokasi && (
                                                                <>
                                                                    <span>
                                                                        ·
                                                                    </span>

                                                                    <MapPin
                                                                        size={13}
                                                                    />

                                                                    <span>
                                                                        {post.lokasi}
                                                                    </span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            post.jenis ===
                                                            'live_update'
                                                                ? 'bg-orange-100 text-orange-700'
                                                                : 'bg-blue-100 text-blue-700'
                                                        }`}
                                                    >
                                                        {post.jenis ===
                                                        'live_update'
                                                            ? 'Live Update'
                                                            : 'Aspirasi'}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setReportPost(post)
                                                        }
                                                        title="Laporkan postingan"
                                                        className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                                                    >
                                                        <Flag size={17} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* ISI POSTINGAN */}
                                            <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
                                                {post.isi}
                                            </p>

                                            {/* FOTO POSTINGAN */}
                                            {post.foto && (
                                                <div className="mt-4 overflow-hidden rounded-xl border border-gray-100">
                                                    <img
                                                        src={getFotoUrl(
                                                            post.foto
                                                        )}
                                                        alt="Foto aspirasi"
                                                        className="max-h-[500px] w-full object-cover"
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display =
                                                                'none';
                                                        }}
                                                    />
                                                </div>
                                            )}

                                            {/* JUMLAH INTERAKSI */}
                                            <div className="mt-5 flex items-center justify-between border-b border-gray-100 pb-3 text-xs text-gray-500">
                                                <span>
                                                    {post.upvotes_count || 0}{' '}
                                                    suka
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toggleComments(post)
                                                    }
                                                    className="hover:text-blue-600"
                                                >
                                                    {post.komentar_count || 0}{' '}
                                                    komentar
                                                </button>
                                            </div>

                                            {/* TOMBOL INTERAKSI */}
                                            <div className="grid grid-cols-2 gap-3 pt-3">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleLike(post)
                                                    }
                                                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                                                        isLiked
                                                            ? 'bg-red-50 text-red-600'
                                                            : 'text-gray-500 hover:bg-gray-50 hover:text-red-500'
                                                    }`}
                                                >
                                                    <Heart
                                                        size={19}
                                                        fill={
                                                            isLiked
                                                                ? 'currentColor'
                                                                : 'none'
                                                        }
                                                    />

                                                    {isLiked
                                                        ? 'Disukai'
                                                        : 'Suka'}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toggleComments(post)
                                                    }
                                                    className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-gray-500 transition hover:bg-gray-50 hover:text-blue-600"
                                                >
                                                    <MessageCircle
                                                        size={19}
                                                    />
                                                    Komentar
                                                </button>
                                            </div>

                                            {/* BAGIAN KOMENTAR */}
                                            {isCommentOpen && (
                                                <div className="mt-4 border-t border-gray-100 pt-4">
                                                    <div className="mb-4 flex items-center justify-between">
                                                        <h4 className="font-semibold text-gray-800">
                                                            Komentar
                                                        </h4>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setShowComments(
                                                                    (current) => ({
                                                                        ...current,
                                                                        [post.id]: false,
                                                                    })
                                                                )
                                                            }
                                                            className="text-gray-400 hover:text-gray-600"
                                                        >
                                                            <ChevronUp
                                                                size={19}
                                                            />
                                                        </button>
                                                    </div>

                                                    {selectedPost?.id !==
                                                    post.id ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setSelectedPost(
                                                                    post
                                                                );
                                                                loadComments(
                                                                    post.id
                                                                );
                                                            }}
                                                            className="text-sm font-medium text-blue-600"
                                                        >
                                                            Muat komentar
                                                        </button>
                                                    ) : (
                                                        <>
                                                            {comments.length ===
                                                            0 ? (
                                                                <p className="py-5 text-center text-sm text-gray-400">
                                                                    Belum ada
                                                                    komentar.
                                                                    Jadilah
                                                                    yang
                                                                    pertama
                                                                    berkomentar.
                                                                </p>
                                                            ) : (
                                                                comments.map(
                                                                    (comment) =>
                                                                        renderComment(
                                                                            comment
                                                                        )
                                                                )
                                                            )}

                                                            <form
                                                                onSubmit={
                                                                    handleCommentSubmit
                                                                }
                                                                className="mt-5"
                                                            >
                                                                {replyTo && (
                                                                    <div className="mb-2 flex items-center justify-between rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-700">
                                                                        <span>
                                                                            Membalas
                                                                            komentar{' '}
                                                                            {replyTo.penulis?.nama ||
                                                                                'Pengguna'}
                                                                        </span>

                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                setReplyTo(
                                                                                    null
                                                                                )
                                                                            }
                                                                        >
                                                                            <X
                                                                                size={
                                                                                    15
                                                                                }
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                )}

                                                                <div className="flex gap-2">
                                                                    <input
                                                                        type="text"
                                                                        value={
                                                                            commentInput
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setCommentInput(
                                                                                e
                                                                                    .target
                                                                                    .value
                                                                            )
                                                                        }
                                                                        placeholder="Tulis komentar..."
                                                                        className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                                                    />

                                                                    <button
                                                                        type="submit"
                                                                        disabled={
                                                                            commentLoading ||
                                                                            !commentInput.trim()
                                                                        }
                                                                        className="rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700 disabled:opacity-50"
                                                                    >
                                                                        {commentLoading ? (
                                                                            <LoaderCircle
                                                                                size={
                                                                                    18
                                                                                }
                                                                                className="animate-spin"
                                                                            />
                                                                        ) : (
                                                                            <Send
                                                                                size={
                                                                                    18
                                                                                }
                                                                            />
                                                                        )}
                                                                    </button>
                                                                </div>
                                                            </form>
                                                        </>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* MODAL LOGIN */}
                {showAuthPrompt && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                <LogIn size={26} />
                            </div>

                            <h2 className="mt-4 text-center text-lg font-bold text-gray-900">
                                Login Diperlukan
                            </h2>

                            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
                                Silakan login terlebih dahulu untuk
                                berinteraksi dengan postingan dan
                                menyampaikan aspirasi.
                            </p>

                            <div className="mt-6 grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowAuthPrompt(false)
                                    }
                                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Nanti
                                </button>

                                <Link
                                    to="/login"
                                    className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    Login
                                </Link>
                            </div>

                            <p className="mt-4 text-center text-xs text-gray-500">
                                Belum punya akun?{' '}
                                <Link
                                    to="/register"
                                    className="font-semibold text-blue-600 hover:underline"
                                >
                                    Daftar
                                </Link>
                            </p>
                        </div>
                    </div>
                )}

                {/* MODAL LAPORAN */}
                {reportPost && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-gray-900">
                                    Laporkan Postingan
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setReportPost(null);
                                        setReportReason('');
                                    }}
                                    className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <p className="mt-2 text-sm text-gray-500">
                                Pilih alasan mengapa postingan ini
                                perlu dilaporkan.
                            </p>

                            <form
                                onSubmit={handleReportSubmit}
                                className="mt-5"
                            >
                                <div className="space-y-3">
                                    {[
                                        'Konten tidak pantas',
                                        'Informasi palsu',
                                        'Mengandung ujaran kebencian',
                                        'Spam',
                                        'Lainnya',
                                    ].map((reason) => (
                                        <label
                                            key={reason}
                                            className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
                                        >
                                            <input
                                                type="radio"
                                                name="reportReason"
                                                value={reason}
                                                checked={
                                                    reportReason === reason
                                                }
                                                onChange={(e) =>
                                                    setReportReason(
                                                        e.target.value
                                                    )
                                                }
                                                className="h-4 w-4 text-blue-600"
                                            />

                                            {reason}
                                        </label>
                                    ))}
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        reportLoading || !reportReason
                                    }
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                                >
                                    {reportLoading && (
                                        <LoaderCircle
                                            size={17}
                                            className="animate-spin"
                                        />
                                    )}

                                    Kirim Laporan
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
