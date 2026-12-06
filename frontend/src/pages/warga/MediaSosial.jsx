
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    MessageCircle,
    Heart,
    Send,
    TrendingUp,
    Clock3,
    Plus,
    X,
    Flag,
    ShieldCheck,
    Search,
    ImagePlus,
    MapPin,
    MoreHorizontal,
    LoaderCircle,
} from 'lucide-react';

import api from '../../api/axios';
import DashboardLayout from '../../layouts/DashboardLayout';

const STORAGE_URL = 'http://127.0.0.1:8000/storage/';

const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${STORAGE_URL}${path}`;
};

const getErrorMessage = (error) =>
    error.response?.data?.message ||
    'Terjadi kesalahan. Silakan coba lagi.';

const formatDate = (date) => {
    if (!date) return 'Baru saja';

    const value = new Date(date);
    if (Number.isNaN(value.getTime())) return 'Baru saja';

    return value.toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const getName = (post) => {
    if (post.anonim) return 'Warga Anonim';
    return post.penulis?.nama || 'Pengguna SIKAP';
};

const getInitial = (name) =>
    name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();

export default function MediaSosial() {
    const [posts, setPosts] = useState([]);
    const [activeTab, setActiveTab] = useState('terbaru');
    const [search, setSearch] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [isiPostingan, setIsiPostingan] = useState('');
    const [lokasi, setLokasi] = useState('');
    const [anonim, setAnonim] = useState(false);
    const [foto, setFoto] = useState(null);
    const [previewFoto, setPreviewFoto] = useState('');

    const [likedPosts, setLikedPosts] = useState([]);
    const [openComments, setOpenComments] = useState([]);
    const [commentsByPost, setCommentsByPost] = useState({});
    const [commentInputs, setCommentInputs] = useState({});
    const [replyTo, setReplyTo] = useState(null);
    const [replyInputs, setReplyInputs] = useState({});

    const [reportPost, setReportPost] = useState(null);
    const [reportReason, setReportReason] = useState('');
    const [reportedPosts, setReportedPosts] = useState([]);
    const [message, setMessage] = useState('');

    // Mengambil postingan dari API
    const loadPosts = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/postingan');
            const data = response.data?.data || [];

            setPosts(data);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPosts();
    }, [loadPosts]);

    // Pencarian dan pengurutan postingan
    const filteredPosts = useMemo(() => {
        let result = [...posts];

        if (search.trim()) {
            const keyword = search.toLowerCase();

            result = result.filter((post) => {
                const name = getName(post).toLowerCase();
                const content = (post.isi || '').toLowerCase();
                const location = (post.lokasi || '').toLowerCase();

                return (
                    name.includes(keyword) ||
                    content.includes(keyword) ||
                    location.includes(keyword)
                );
            });
        }

        if (activeTab === 'trending') {
            result.sort(
                (a, b) =>
                    (b.upvotes_count || 0) - (a.upvotes_count || 0)
            );
        } else {
            result.sort(
                (a, b) =>
                    new Date(b.dibuat_pada || 0) -
                    new Date(a.dibuat_pada || 0)
            );
        }

        return result;
    }, [posts, activeTab, search]);

    // Mengelola foto postingan
    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('File harus berupa gambar.');
            e.target.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert('Ukuran foto maksimal 2 MB.');
            e.target.value = '';
            return;
        }

        if (previewFoto) {
            URL.revokeObjectURL(previewFoto);
        }

        setFoto(file);
        setPreviewFoto(URL.createObjectURL(file));
    };

    // Mereset form postingan
    const resetForm = () => {
        setIsiPostingan('');
        setLokasi('');
        setAnonim(false);
        setFoto(null);

        if (previewFoto) {
            URL.revokeObjectURL(previewFoto);
        }

        setPreviewFoto('');
        setShowForm(false);
    };

    // Membuat postingan baru
    const handleCreatePost = async (e) => {
        e.preventDefault();

        if (!isiPostingan.trim()) return;

        setSubmitting(true);

        try {
            const formData = new FormData();

            formData.append('jenis', 'aspirasi');
            formData.append('isi', isiPostingan.trim());
            formData.append('anonim', anonim ? '1' : '0');

            if (lokasi.trim()) {
                formData.append('lokasi', lokasi.trim());
            }

            if (foto) {
                formData.append('foto', foto);
            }

            await api.post('/postingan', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            resetForm();
            setActiveTab('terbaru');
            setSearch('');

            await loadPosts();

            setMessage('Aspirasi berhasil dipublikasikan.');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            alert(getErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    };

    // Memberikan atau membatalkan upvote
    const handleLike = async (postId) => {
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
                          upvotes_count: Math.max(
                              0,
                              (post.upvotes_count || 0) +
                                  (alreadyLiked ? -1 : 1)
                          ),
                      }
                    : post
            )
        );

        try {
            await api.post(`/postingan/${postId}/upvote`);
        } catch (err) {
            setLikedPosts((prev) =>
                alreadyLiked
                    ? [...prev, postId]
                    : prev.filter((id) => id !== postId)
            );

            setPosts((prev) =>
                prev.map((post) =>
                    post.id === postId
                        ? {
                              ...post,
                              upvotes_count: Math.max(
                                  0,
                                  (post.upvotes_count || 0) +
                                      (alreadyLiked ? 1 : -1)
                              ),
                          }
                        : post
                )
            );

            alert(getErrorMessage(err));
        }
    };

    // Mengambil komentar dan balasan
    const loadComments = async (postId) => {
        try {
            const response = await api.get(`/postingan/${postId}`);
            const detail = response.data?.data;

            setCommentsByPost((prev) => ({
                ...prev,
                [postId]: detail?.komentar || [],
            }));
        } catch (err) {
            alert(getErrorMessage(err));
        }
    };

    // Membuka dan menutup komentar
    const toggleComments = async (postId) => {
        const isOpen = openComments.includes(postId);

        if (isOpen) {
            setOpenComments((prev) =>
                prev.filter((id) => id !== postId)
            );
            return;
        }

        setOpenComments((prev) => [...prev, postId]);
        await loadComments(postId);
    };

    // Mengirim komentar atau balasan
    const handleComment = async (postId, parentId = null) => {
        const isi = parentId
            ? replyInputs[parentId]?.trim()
            : commentInputs[postId]?.trim();

        if (!isi) return;

        try {
            await api.post(`/postingan/${postId}/komentar`, {
                isi,
                induk_id: parentId,
            });

            if (parentId) {
                setReplyInputs((prev) => ({
                    ...prev,
                    [parentId]: '',
                }));

                setReplyTo(null);
            } else {
                setCommentInputs((prev) => ({
                    ...prev,
                    [postId]: '',
                }));
            }

            await loadComments(postId);

            setPosts((prev) =>
                prev.map((post) =>
                    post.id === postId
                        ? {
                              ...post,
                              komentar_count:
                                  (post.komentar_count || 0) + 1,
                          }
                        : post
                )
            );
        } catch (err) {
            alert(getErrorMessage(err));
        }
    };

    // Mengirim laporan postingan
    const handleReport = async () => {
        if (!reportPost || !reportReason.trim()) return;

        try {
            await api.post('/laporan', {
                postingan_id: reportPost,
                alasan: reportReason.trim(),
            });

            setReportedPosts((prev) => [...prev, reportPost]);
            setReportPost(null);
            setReportReason('');

            setMessage('Laporan berhasil dikirim kepada admin.');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            alert(getErrorMessage(err));
        }
    };

    // Tampilan komentar dan balasan
    const renderComment = (comment, postId, isReply = false) => {
        const name = comment.anonim
            ? 'Warga Anonim'
            : comment.penulis?.nama || 'Pengguna SIKAP';

        return (
            <div
                key={comment.id}
                className={
                    isReply
                        ? 'ml-8 border-l-2 border-slate-200 pl-3'
                        : ''
                }
            >
                <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#173F75]">
                        {getInitial(name)}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="rounded-2xl bg-slate-50 px-4 py-3">
                            <p className="text-xs font-bold text-slate-800">
                                {name}
                            </p>

                            <p className="mt-1 whitespace-pre-line text-sm text-slate-600">
                                {comment.isi}
                            </p>
                        </div>

                        <div className="mt-1 flex items-center gap-4 px-2">
                            <span className="text-[10px] text-slate-400">
                                {formatDate(comment.dibuat_pada)}
                            </span>

                            {!isReply && (
                                <button
                                    onClick={() =>
                                        setReplyTo(
                                            replyTo === comment.id
                                                ? null
                                                : comment.id
                                        )
                                    }
                                    className="text-xs font-semibold text-slate-500 hover:text-[#173F75]"
                                >
                                    Balas
                                </button>
                            )}
                        </div>

                        {replyTo === comment.id && (
                            <div className="mt-2 flex gap-2">
                                <input
                                    value={replyInputs[comment.id] || ''}
                                    onChange={(e) =>
                                        setReplyInputs((prev) => ({
                                            ...prev,
                                            [comment.id]: e.target.value,
                                        }))
                                    }
                                    placeholder="Tulis balasan..."
                                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-blue-500"
                                />

                                <button
                                    onClick={() =>
                                        handleComment(postId, comment.id)
                                    }
                                    className="rounded-xl bg-[#173F75] px-3 text-white"
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {(comment.sub_komentar || []).map((reply) =>
                    renderComment(reply, postId, true)
                )}
            </div>
        );
    };

    return (
        <DashboardLayout
            title="Media Sosial"
            subtitle="Ruang aspirasi dan diskusi masyarakat"
        >
            <div className="space-y-6">

                {/* Header Feed */}
                <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Feed Masyarakat
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Temukan aspirasi dan diskusi terbaru dari masyarakat.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                    >
                        <Plus size={18} />
                        Buat Postingan
                    </button>
                </section>

                {/* Notifikasi */}
                {message && (
                    <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                        {message}
                    </div>
                )}

                {/* Form Postingan */}
                {showForm && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">
                                    Buat Postingan
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Bagikan aspirasi atau dokumentasi kegiatan.
                                </p>
                            </div>

                            <button
                                onClick={resetForm}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleCreatePost}>
                            <textarea
                                value={isiPostingan}
                                onChange={(e) =>
                                    setIsiPostingan(e.target.value)
                                }
                                rows={5}
                                maxLength={5000}
                                required
                                placeholder="Apa yang ingin kamu sampaikan?"
                                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />

                            <div className="mt-2 text-right text-xs text-slate-400">
                                {isiPostingan.length}/5000 karakter
                            </div>

                            {/* Lokasi */}
                            <div className="mt-4">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Lokasi (opsional)
                                </label>

                                <div className="relative">
                                    <MapPin
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        value={lokasi}
                                        onChange={(e) =>
                                            setLokasi(e.target.value)
                                        }
                                        maxLength={150}
                                        placeholder="Contoh: Depok, Jawa Barat"
                                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Foto */}
                            <div className="mt-4">
                                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#173F75]">
                                    <ImagePlus size={19} />
                                    Tambahkan foto

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/jpg,image/webp"
                                        onChange={handlePhotoChange}
                                        className="hidden"
                                    />
                                </label>

                                <p className="mt-1 text-xs text-slate-400">
                                    JPG, PNG, WEBP. Maksimal 2 MB.
                                </p>
                            </div>

                            {previewFoto && (
                                <div className="relative mt-4 max-w-sm overflow-hidden rounded-xl border border-slate-200">
                                    <img
                                        src={previewFoto}
                                        alt="Preview postingan"
                                        className="max-h-80 w-full object-cover"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            URL.revokeObjectURL(previewFoto);
                                            setPreviewFoto('');
                                            setFoto(null);
                                        }}
                                        className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}

                            {/* Mode Anonim */}
                            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-4">
                                <input
                                    type="checkbox"
                                    checked={anonim}
                                    onChange={(e) =>
                                        setAnonim(e.target.checked)
                                    }
                                    className="mt-1 h-4 w-4 accent-blue-700"
                                />

                                <div>
                                    <p className="text-sm font-semibold text-slate-700">
                                        Publikasikan secara anonim
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Nama akun tidak ditampilkan kepada pengguna lain.
                                    </p>
                                </div>
                            </label>

                            {/* Tombol Form */}
                            <div className="mt-5 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        submitting || !isiPostingan.trim()
                                    }
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-50"
                                >
                                    {submitting ? (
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
                        </form>
                    </section>
                )}

                {/* Feed Masyarakat */}
                <section>
                    {/* Pencarian */}
                    <div className="mb-5 flex justify-end">
                        <div className="relative w-full md:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari postingan..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Tab Feed */}
                    <div className="mb-5 flex gap-2 border-b border-slate-200">
                        <button
                            onClick={() => setActiveTab('terbaru')}
                            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                                activeTab === 'terbaru'
                                    ? 'border-[#173F75] text-[#173F75]'
                                    : 'border-transparent text-slate-500'
                            }`}
                        >
                            <Clock3 size={17} />
                            Terbaru
                        </button>

                        <button
                            onClick={() => setActiveTab('trending')}
                            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                                activeTab === 'trending'
                                    ? 'border-[#173F75] text-[#173F75]'
                                    : 'border-transparent text-slate-500'
                            }`}
                        >
                            <TrendingUp size={17} />
                            Trending
                        </button>
                    </div>

                    {/* Loading */}
                    {loading ? (
                        <div className="flex justify-center rounded-2xl bg-white py-16">
                            <LoaderCircle
                                size={32}
                                className="animate-spin text-[#173F75]"
                            />
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                            <p className="text-sm text-red-600">
                                {error}
                            </p>

                            <button
                                onClick={loadPosts}
                                className="mt-3 rounded-lg bg-[#173F75] px-4 py-2 text-sm text-white"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    ) : filteredPosts.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
                            <MessageCircle
                                size={42}
                                className="mx-auto text-slate-300"
                            />

                            <h4 className="mt-4 font-bold text-slate-700">
                                Belum ada postingan
                            </h4>

                            <p className="mt-2 text-sm text-slate-400">
                                Jadilah orang pertama yang membagikan aspirasi.
                            </p>
                        </div>
                    ) : (
                        <div className="mx-auto max-w-2xl space-y-5">
                            {filteredPosts.map((post) => {
                                const name = getName(post);
                                const imageUrl = getImageUrl(post.foto);
                                const isLiked = likedPosts.includes(post.id);
                                const comments =
                                    commentsByPost[post.id] || [];

                                return (
                                    <article
                                        key={post.id}
                                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                                    >
                                        {/* Header Postingan */}
                                        <div className="flex items-center justify-between p-4">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#173F75]">
                                                    {getInitial(name)}
                                                </div>

                                                <div className="min-w-0">
                                                    <h4 className="truncate text-sm font-bold text-slate-800">
                                                        {name}
                                                    </h4>

                                                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                                                        {post.lokasi && (
                                                            <>
                                                                <MapPin size={12} />
                                                                <span>
                                                                    {post.lokasi}
                                                                    {' · '}
                                                                </span>
                                                            </>
                                                        )}

                                                        {formatDate(post.dibuat_pada)}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    setReportPost(post.id)
                                                }
                                                disabled={reportedPosts.includes(post.id)}
                                                title="Laporkan postingan"
                                                className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                                            >
                                                <MoreHorizontal size={21} />
                                            </button>
                                        </div>

                                        {/* Isi Postingan */}
                                        {post.isi && (
                                            <div className="px-4 pb-3">
                                                <p className="whitespace-pre-line text-sm leading-6 text-slate-700">
                                                    {post.isi}
                                                </p>
                                            </div>
                                        )}

                                        {/* Foto Postingan */}
                                        {imageUrl && (
                                            <div className="w-full bg-slate-100">
                                                <img
                                                    src={imageUrl}
                                                    alt="Foto postingan"
                                                    className="max-h-[600px] w-full object-contain"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                    }}
                                                />
                                            </div>
                                        )}

                                        {/* Interaksi */}
                                        <div className="p-4">
                                            <div className="flex items-center gap-5">
                                                <button
                                                    onClick={() =>
                                                        handleLike(post.id)
                                                    }
                                                    className={`flex items-center gap-2 transition ${
                                                        isLiked
                                                            ? 'text-red-500'
                                                            : 'text-slate-600 hover:text-red-500'
                                                    }`}
                                                >
                                                    <Heart
                                                        size={23}
                                                        fill={
                                                            isLiked
                                                                ? 'currentColor'
                                                                : 'none'
                                                        }
                                                    />

                                                    <span className="text-sm font-semibold">
                                                        Suka
                                                    </span>
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        toggleComments(post.id)
                                                    }
                                                    className="flex items-center gap-2 text-slate-600 hover:text-[#173F75]"
                                                >
                                                    <MessageCircle size={23} />

                                                    <span className="text-sm font-semibold">
                                                        Komentar
                                                    </span>
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        setReportPost(post.id)
                                                    }
                                                    className="ml-auto text-slate-400 hover:text-red-500"
                                                    title="Laporkan"
                                                >
                                                    <Flag size={20} />
                                                </button>
                                            </div>

                                            <p className="mt-3 text-sm font-bold text-slate-800">
                                                {(post.upvotes_count || 0).toLocaleString('id-ID')}{' '}
                                                suka
                                            </p>

                                            <button
                                                onClick={() =>
                                                    toggleComments(post.id)
                                                }
                                                className="mt-1 text-xs text-slate-400 hover:text-slate-600"
                                            >
                                                Lihat {post.komentar_count || 0} komentar
                                            </button>

                                            {/* Komentar */}
                                            {openComments.includes(post.id) && (
                                                <div className="mt-4 border-t border-slate-100 pt-4">
                                                    <h5 className="mb-4 text-sm font-bold text-slate-700">
                                                        Diskusi
                                                    </h5>

                                                    <div className="space-y-4">
                                                        {comments.map((comment) =>
                                                            renderComment(comment, post.id)
                                                        )}

                                                        {comments.length === 0 && (
                                                            <p className="py-3 text-center text-xs text-slate-400">
                                                                Belum ada komentar.
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Input Komentar */}
                                                    <div className="mt-4 flex gap-2">
                                                        <input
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
                                                            placeholder="Tambahkan komentar..."
                                                            className="min-w-0 flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                                        />

                                                        <button
                                                            onClick={() =>
                                                                handleComment(post.id)
                                                            }
                                                            disabled={!commentInputs[post.id]?.trim()}
                                                            className="rounded-full bg-[#173F75] p-3 text-white disabled:opacity-40"
                                                        >
                                                            <Send size={17} />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Pengingat */}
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
                            kebencian, dan gunakan fitur laporan jika menemukan
                            konten yang melanggar aturan.
                        </p>
                    </div>
                </section>
            </div>

            {/* Modal Laporan */}
            {reportPost && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-800">
                                Laporkan Postingan
                            </h3>

                            <button
                                onClick={() => {
                                    setReportPost(null);
                                    setReportReason('');
                                }}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                            Jelaskan alasan kamu melaporkan postingan ini.
                        </p>

                        <textarea
                            value={reportReason}
                            onChange={(e) =>
                                setReportReason(e.target.value)
                            }
                            maxLength={255}
                            rows={4}
                            placeholder="Contoh: Mengandung ujaran kebencian..."
                            className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500"
                        />

                        <div className="mt-4 flex justify-end gap-2">
                            <button
                                onClick={() => {
                                    setReportPost(null);
                                    setReportReason('');
                                }}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                            >
                                Batal
                            </button>

                            <button
                                onClick={handleReport}
                                disabled={!reportReason.trim()}
                                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
                            >
                                Kirim Laporan
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
