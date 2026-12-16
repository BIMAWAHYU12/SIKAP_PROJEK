
import { useCallback, useEffect, useMemo, useState } from 'react';
<<<<<<< HEAD
=======
import { Link } from 'react-router-dom';
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
import {
    CalendarDays,
    MapPin,
    Clock3,
    Users,
    Megaphone,
    ChevronRight,
    X,
    CheckCircle2,
    CalendarCheck,
    Search,
    ShieldCheck,
    Route,
    Target,
    Info,
    LoaderCircle,
    Navigation,
    AlertCircle,
    Image as ImageIcon,
<<<<<<< HEAD
=======
    LockKeyhole,
    LogIn,
    UserPlus,
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import DashboardLayout from '../../layouts/DashboardLayout';

const API_STORAGE_URL = (
    import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
).replace(/\/api\/?$/, '');

const getGambarUrl = (gambar) => {
    if (!gambar) return null;
<<<<<<< HEAD

=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    if (gambar.startsWith('http')) return gambar;

    return `${API_STORAGE_URL}/storage/${gambar}`;
};

const getErrorMessage = (error) =>
    error.response?.data?.message ||
<<<<<<< HEAD
=======
    error.message ||
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    'Terjadi kesalahan. Silakan coba lagi.';

const formatTanggal = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const formatWaktu = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

<<<<<<< HEAD
    return date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta',
    }) + ' WIB';
=======
    return (
        date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Jakarta',
        }) + ' WIB'
    );
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
};

const formatJumlah = (value) =>
    Number(value || 0).toLocaleString('id-ID');

const getStatusLabel = (status) => {
    const labels = {
        akan_datang: 'Akan Datang',
        berlangsung: 'Berlangsung',
        selesai: 'Selesai',
    };

    return labels[status] || status || 'Belum diketahui';
};

const getPoskoName = (item) => {
    if (typeof item === 'string') return item;

    if (!item || typeof item !== 'object') {
        return String(item ?? '');
    }

    return (
        item.nama ||
        item.nama_posko ||
        item.judul ||
        item.lokasi ||
        item.alamat ||
        item.nama_tempat ||
        JSON.stringify(item)
    );
};

export default function PanggungAksi() {
<<<<<<< HEAD
    const { user } = useAuth();
=======
    const { user, isAuthenticated } = useAuth();
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

    const [actions, setActions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState('semua');

    const [selectedAction, setSelectedAction] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [detailError, setDetailError] = useState('');

    const [attending, setAttending] = useState(false);
    const [submittingRSVP, setSubmittingRSVP] = useState(false);

    const [message, setMessage] = useState('');
<<<<<<< HEAD
=======
    const [showAuthPrompt, setShowAuthPrompt] = useState(false);

    // ==========================================
    // MEMUAT AGENDA
    // ==========================================
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2

    const loadActions = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/aksi');
            setActions(response.data?.data || []);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadActions();
    }, [loadActions]);

<<<<<<< HEAD
=======
    // ==========================================
    // FILTER DAN PENCARIAN
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const filteredActions = useMemo(() => {
        let result = [...actions];

        if (search.trim()) {
            const keyword = search.toLowerCase();

            result = result.filter((action) => {
                const searchableText = [
                    action.judul,
                    action.deskripsi,
                    action.titik_kumpul,
                    action.rute,
                ]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase();

                return searchableText.includes(keyword);
            });
        }

        if (activeTab !== 'semua') {
            result = result.filter(
                (action) => action.status === activeTab
            );
        }

        return result;
    }, [actions, search, activeTab]);

<<<<<<< HEAD
=======
    // ==========================================
    // STATISTIK
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const totalPeserta = actions.reduce(
        (total, action) =>
            total + Number(action.rsvp_count || 0),
        0
    );

    const totalAgendaBerlangsung = actions.filter(
        (action) => action.status === 'berlangsung'
    ).length;

<<<<<<< HEAD
=======
    // ==========================================
    // NOTIFIKASI
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const showMessage = (text) => {
        setMessage(text);

        window.setTimeout(() => {
            setMessage('');
        }, 3000);
    };

<<<<<<< HEAD
=======
    // ==========================================
    // MEMBUKA DETAIL AGENDA
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const openActionDetail = async (action) => {
        setSelectedAction(action);
        setLoadingDetail(true);
        setDetailError('');
        setAttending(false);

        try {
            const response = await api.get(`/aksi/${action.id}`);
            const detail = response.data?.data;

            if (!detail) {
                throw new Error('Detail agenda tidak ditemukan.');
            }

            setSelectedAction(detail);

<<<<<<< HEAD
            const participants = detail.rsvp || [];

            const alreadyRegistered = participants.some((participant) => {
                const participantId =
                    participant.pengguna_id ??
                    participant.pengguna?.id;

                return (
                    participantId != null &&
                    user?.id != null &&
                    String(participantId) === String(user.id)
                );
            });

            setAttending(alreadyRegistered);
=======
            // Status keikutsertaan hanya diperiksa untuk pengguna login.
            if (isAuthenticated && user?.id != null) {
                const participants = detail.rsvp || [];

                const alreadyRegistered = participants.some(
                    (participant) => {
                        const participantId =
                            participant.pengguna_id ??
                            participant.pengguna?.id;

                        return (
                            participantId != null &&
                            String(participantId) === String(user.id)
                        );
                    }
                );

                setAttending(alreadyRegistered);
            }
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        } catch (err) {
            setDetailError(getErrorMessage(err));
        } finally {
            setLoadingDetail(false);
        }
    };

<<<<<<< HEAD
=======
    // ==========================================
    // RSVP / KONFIRMASI KEHADIRAN
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const handleRSVP = async () => {
        if (!selectedAction || submittingRSVP || loadingDetail) {
            return;
        }

<<<<<<< HEAD
=======
        // Guest boleh membaca agenda, tetapi harus login untuk RSVP.
        if (!isAuthenticated) {
            setShowAuthPrompt(true);
            return;
        }

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        setSubmittingRSVP(true);

        try {
            const response = await api.post(
                `/aksi/${selectedAction.id}/rsvp`
            );

            const responseMessage = response.data?.message || '';
            const isCancelled = responseMessage
                .toLowerCase()
                .includes('dibatalkan');

            const newAttending = !isCancelled;

            setAttending(newAttending);

            setSelectedAction((prev) => ({
                ...prev,
                rsvp_count: Math.max(
                    0,
                    Number(prev.rsvp_count || 0) +
                        (newAttending ? 1 : -1)
                ),
            }));

            setActions((prev) =>
                prev.map((action) =>
                    action.id === selectedAction.id
                        ? {
                              ...action,
                              rsvp_count: Math.max(
                                  0,
                                  Number(action.rsvp_count || 0) +
                                      (newAttending ? 1 : -1)
                              ),
                          }
                        : action
                )
            );

            showMessage(
                isCancelled
                    ? 'Keikutsertaan berhasil dibatalkan.'
                    : 'Berhasil bergabung dalam agenda!'
            );
        } catch (err) {
            alert(getErrorMessage(err));
        } finally {
            setSubmittingRSVP(false);
        }
    };

<<<<<<< HEAD
=======
    // ==========================================
    // MENUTUP MODAL
    // ==========================================

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    const closeDetail = () => {
        setSelectedAction(null);
        setDetailError('');
        setAttending(false);
    };

    return (
        <DashboardLayout
            title="Panggung Aksi"
            subtitle="Pantau agenda dan partisipasi kegiatan publik"
        >
            <div className="space-y-6">

                {/* HEADER */}
                <section className="overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-xl">
                            <div className="mb-3 flex items-center gap-2 text-blue-200">
                                <Megaphone size={18} />
                                <span className="text-sm font-medium">
                                    Ruang Partisipasi Publik
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                                Suarakan Aspirasi Melalui Aksi Nyata
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-blue-100">
                                Temukan agenda kegiatan publik, pelajari
                                tuntutannya, dan ikut berpartisipasi dalam
                                kegiatan masyarakat.
                            </p>
                        </div>

                        <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full bg-white/10 md:flex">
                            <Users size={66} strokeWidth={1.4} />
                        </div>
                    </div>
                </section>

                {/* STATISTIK */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <StatCard
                        icon={CalendarDays}
                        label="Total Agenda"
                        value={actions.length}
                        description="Agenda terdaftar"
                    />

                    <StatCard
                        icon={Users}
                        label="Total Partisipan"
                        value={formatJumlah(totalPeserta)}
                        description="Peserta seluruh agenda"
                    />

                    <StatCard
                        icon={Megaphone}
                        label="Sedang Berlangsung"
                        value={totalAgendaBerlangsung}
                        description="Agenda aktif saat ini"
                    />
                </section>

                {/* NOTIFIKASI */}
                {message && (
                    <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                        <CheckCircle2 size={18} />
                        {message}
                    </div>
                )}

<<<<<<< HEAD
=======
                {/* INFORMASI GUEST */}
                {!isAuthenticated && (
                    <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                        <Info
                            size={20}
                            className="mt-0.5 shrink-0 text-[#173F75]"
                        />

                        <div>
                            <p className="text-sm font-semibold text-[#173F75]">
                                Anda sedang mengakses sebagai pengunjung.
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                Anda dapat melihat seluruh informasi agenda.
                                Untuk mengonfirmasi kehadiran dan bergabung
                                dalam kegiatan, silakan masuk ke akun SIKAP.
                            </p>
                        </div>
                    </div>
                )}

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                {/* DAFTAR AGENDA */}
                <section>
                    <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Agenda Kegiatan Publik
                            </h3>
<<<<<<< HEAD
=======

>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                            <p className="mt-1 text-sm text-slate-500">
                                Temukan kegiatan dan pantau informasi terbaru.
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
                                placeholder="Cari agenda..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* FILTER STATUS */}
                    <div className="mb-5 flex gap-2 overflow-x-auto border-b border-slate-200">
                        {[
                            { id: 'semua', label: 'Semua Agenda' },
                            { id: 'akan_datang', label: 'Akan Datang' },
                            { id: 'berlangsung', label: 'Berlangsung' },
                            { id: 'selesai', label: 'Selesai' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold ${
                                    activeTab === tab.id
                                        ? 'border-[#173F75] text-[#173F75]'
                                        : 'border-transparent text-slate-500 hover:text-slate-700'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* LOADING */}
                    {loading ? (
                        <div className="flex justify-center rounded-2xl border border-slate-200 bg-white py-16">
                            <LoaderCircle
                                size={32}
                                className="animate-spin text-[#173F75]"
                            />
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                            <AlertCircle
                                size={35}
                                className="mx-auto text-red-500"
                            />

                            <p className="mt-3 text-sm text-red-600">
                                {error}
                            </p>

                            <button
                                onClick={loadActions}
                                className="mt-4 rounded-lg bg-[#173F75] px-4 py-2 text-sm font-semibold text-white"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    ) : filteredActions.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
                            <CalendarDays
                                size={42}
                                className="mx-auto text-slate-300"
                            />

                            <h4 className="mt-4 font-bold text-slate-700">
                                Agenda tidak ditemukan
                            </h4>

                            <p className="mt-2 text-sm text-slate-400">
                                Belum ada agenda yang sesuai dengan pencarian.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                            {filteredActions.map((action) => (
                                <ActionCard
                                    key={action.id}
                                    action={action}
                                    onDetail={() => openActionDetail(action)}
                                />
                            ))}
                        </div>
                    )}
                </section>

                {/* PENGINGAT */}
                <section className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <ShieldCheck
                        size={22}
                        className="mt-0.5 shrink-0 text-[#173F75]"
                    />

                    <div>
                        <h4 className="text-sm font-bold text-[#173F75]">
                            Partisipasi yang Aman dan Tertib
                        </h4>

                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            Pastikan membaca informasi agenda, mengikuti
                            arahan penyelenggara, menjaga ketertiban, dan
                            menghormati hak masyarakat lainnya.
                        </p>
                    </div>
                </section>
            </div>

            {/* MODAL DETAIL */}
            {selectedAction && (
                <ActionDetailModal
                    action={selectedAction}
                    loading={loadingDetail}
                    error={detailError}
                    attending={attending}
                    submitting={submittingRSVP}
<<<<<<< HEAD
=======
                    isAuthenticated={isAuthenticated}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                    onRSVP={handleRSVP}
                    onClose={closeDetail}
                />
            )}
<<<<<<< HEAD
=======

            {/* MODAL LOGIN UNTUK GUEST */}
            {showAuthPrompt && (
                <AuthPromptModal
                    onClose={() => setShowAuthPrompt(false)}
                />
            )}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
        </DashboardLayout>
    );
}

// ==========================================
// STATISTIK
// ==========================================

function StatCard({ icon: Icon, label, value, description }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>

                    <h3 className="mt-2 text-2xl font-bold text-slate-800">
                        {value}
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

// ==========================================
// KARTU AGENDA
// ==========================================

function ActionCard({ action, onDetail }) {
    const gambarUrl = getGambarUrl(action.gambar);

    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
<<<<<<< HEAD

            {/* GAMBAR */}
=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
            {gambarUrl ? (
                <img
                    src={gambarUrl}
                    alt={action.judul}
                    className="h-52 w-full bg-slate-100 object-cover"
                    loading="lazy"
                />
            ) : (
                <div className="flex h-44 items-center justify-center bg-slate-100">
                    <ImageIcon size={42} className="text-slate-300" />
                </div>
            )}

            <div className="p-5 md:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                        Agenda Publik
                    </span>

                    <StatusBadge status={action.status} />
                </div>

                <h4 className="text-lg font-bold leading-snug text-slate-800">
                    {action.judul}
                </h4>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {action.deskripsi}
                </p>

                <div className="mt-5 space-y-3">
                    <InfoRow
                        icon={CalendarDays}
                        text={formatTanggal(action.waktu_mulai)}
                    />

                    <InfoRow
                        icon={Clock3}
                        text={formatWaktu(action.waktu_mulai)}
                    />

                    <InfoRow
                        icon={MapPin}
                        text={action.titik_kumpul || 'Belum ditentukan'}
                    />

                    <InfoRow
                        icon={Users}
                        text={`${formatJumlah(action.rsvp_count)} peserta terdaftar`}
                    />
                </div>

                <div className="mt-5">
                    <button
                        onClick={onDetail}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F75] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                    >
                        Lihat Detail Agenda
                        <ChevronRight size={17} />
                    </button>
                </div>
            </div>
        </article>
    );
}

// ==========================================
// BARIS INFORMASI
// ==========================================

function InfoRow({ icon: Icon, text }) {
    return (
        <div className="flex items-start gap-3 text-sm text-slate-500">
            <Icon size={17} className="mt-0.5 shrink-0 text-[#173F75]" />
            <span>{text}</span>
        </div>
    );
}

// ==========================================
// BADGE STATUS
// ==========================================

function StatusBadge({ status }) {
    const styles = {
        akan_datang: 'bg-blue-50 text-blue-700',
        berlangsung: 'bg-green-50 text-green-700',
        selesai: 'bg-slate-100 text-slate-600',
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                styles[status] || 'bg-slate-100 text-slate-600'
            }`}
        >
            {status === 'berlangsung' && '● '}
            {getStatusLabel(status)}
        </span>
    );
}

// ==========================================
// MODAL DETAIL AGENDA
// ==========================================

function ActionDetailModal({
    action,
    loading,
    error,
    attending,
    submitting,
<<<<<<< HEAD
=======
    isAuthenticated,
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
    onRSVP,
    onClose,
}) {
    const tuntutan = Array.isArray(action.tuntutan)
        ? action.tuntutan
        : [];

    const posko = Array.isArray(action.posko)
        ? action.posko
        : [];

    const gambarUrl = getGambarUrl(action.gambar);
    const mapUrl = action.link_gmaps || null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* HEADER MODAL */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
                    <h3 className="text-lg font-bold text-slate-800">
                        Detail Agenda
                    </h3>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <LoaderCircle
                            size={35}
                            className="animate-spin text-[#173F75]"
                        />

                        <p className="mt-3 text-sm text-slate-500">
                            Memuat detail agenda...
                        </p>
                    </div>
                ) : error ? (
                    <div className="p-8 text-center">
                        <AlertCircle
                            size={36}
                            className="mx-auto text-red-500"
                        />

                        <p className="mt-3 text-sm text-red-600">
                            {error}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6 p-5 md:p-6">

                        {/* GAMBAR AGENDA */}
                        {gambarUrl && (
                            <div className="overflow-hidden rounded-xl">
                                <img
                                    src={gambarUrl}
                                    alt={action.judul}
                                    className="max-h-80 w-full bg-slate-100 object-cover"
                                />
                            </div>
                        )}

                        {/* INFORMASI UTAMA */}
                        <div>
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                                    Agenda Publik
                                </span>

                                <StatusBadge status={action.status} />
                            </div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                {action.judul}
                            </h2>

                            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-500">
                                {action.deskripsi}
                            </p>
                        </div>

                        {/* JADWAL DAN PESERTA */}
                        <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                            <InfoRow
                                icon={CalendarDays}
                                text={formatTanggal(action.waktu_mulai)}
                            />

                            <InfoRow
                                icon={Clock3}
                                text={formatWaktu(action.waktu_mulai)}
                            />

                            <InfoRow
                                icon={MapPin}
                                text={action.titik_kumpul || 'Belum ditentukan'}
                            />

                            <InfoRow
                                icon={Users}
                                text={`${formatJumlah(action.rsvp_count)} peserta terdaftar`}
                            />
                        </div>

<<<<<<< HEAD
                        {/* TITIK KUMPUL DAN GOOGLE MAPS */}
=======
                        {/* TITIK KUMPUL */}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                        <div>
                            <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                                <MapPin
                                    size={18}
                                    className="text-[#173F75]"
                                />
                                Titik Kumpul
                            </h4>

                            <div className="rounded-xl border border-slate-200 p-4">
                                <p className="text-sm font-semibold text-slate-700">
                                    {action.titik_kumpul || 'Belum ditentukan'}
                                </p>

                                {mapUrl ? (
                                    <a
                                        href={mapUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-[#173F75] transition hover:bg-blue-100"
                                    >
                                        <Navigation size={16} />
                                        Buka Lokasi di Google Maps
                                    </a>
                                ) : (
                                    <p className="mt-2 text-xs text-slate-400">
                                        Link lokasi belum tersedia.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* RUTE */}
                        <div>
                            <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                                <Route
                                    size={18}
                                    className="text-[#173F75]"
                                />
                                Rute Kegiatan
                            </h4>

                            <div className="rounded-xl border border-slate-200 p-4">
                                {action.rute ? (
                                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                        {action.rute}
                                    </p>
                                ) : (
                                    <p className="text-sm text-slate-400">
                                        Informasi rute belum tersedia.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* TUNTUTAN */}
                        <div>
                            <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                                <Target
                                    size={18}
                                    className="text-[#173F75]"
                                />
                                Poin Aspirasi dan Tuntutan
                            </h4>

                            {tuntutan.length > 0 ? (
                                <div className="space-y-2">
                                    {tuntutan.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 rounded-xl bg-slate-50 p-3"
                                        >
                                            <span className="text-sm font-bold text-[#173F75]">
                                                {index + 1}.
                                            </span>

                                            <p className="text-sm leading-relaxed text-slate-600">
                                                {item}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
                                    Belum ada poin tuntutan.
                                </p>
                            )}
                        </div>

                        {/* POSKO */}
                        <div>
                            <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                                <Info
                                    size={18}
                                    className="text-[#173F75]"
                                />
                                Informasi Posko
                            </h4>

                            {posko.length > 0 ? (
                                <div className="space-y-2">
                                    {posko.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 rounded-xl border border-slate-200 p-3"
                                        >
                                            <MapPin
                                                size={17}
                                                className="mt-0.5 shrink-0 text-[#173F75]"
                                            />

                                            <p className="text-sm text-slate-600">
                                                {getPoskoName(item)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
                                    Belum ada informasi posko.
                                </p>
                            )}
                        </div>

                        {/* PENGINGAT */}
                        <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-4">
                            <ShieldCheck
                                size={18}
                                className="mt-0.5 shrink-0 text-[#173F75]"
                            />

                            <p className="text-xs leading-relaxed text-slate-600">
                                Pastikan mengikuti informasi resmi dan arahan
                                penyelenggara selama kegiatan berlangsung.
                            </p>
                        </div>

                        {/* RSVP */}
                        {action.status !== 'selesai' && (
                            <button
                                onClick={onRSVP}
                                disabled={submitting || loading}
                                className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                    attending
                                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                        : 'bg-[#173F75] text-white hover:bg-blue-900'
                                }`}
                            >
                                {submitting ? (
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />
<<<<<<< HEAD
=======
                                ) : !isAuthenticated ? (
                                    <LogIn size={18} />
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                                ) : attending ? (
                                    <CheckCircle2 size={18} />
                                ) : (
                                    <CalendarCheck size={18} />
                                )}

                                {submitting
                                    ? 'Memproses...'
<<<<<<< HEAD
                                    : attending
                                      ? 'Batalkan Keikutsertaan'
                                      : 'Konfirmasi Kehadiran'}
=======
                                    : !isAuthenticated
                                      ? 'Masuk untuk Konfirmasi Kehadiran'
                                      : attending
                                        ? 'Batalkan Keikutsertaan'
                                        : 'Konfirmasi Kehadiran'}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
                            </button>
                        )}

                        {action.status === 'selesai' && (
                            <div className="rounded-xl bg-slate-100 p-4 text-center text-sm text-slate-500">
                                Agenda ini telah selesai.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
<<<<<<< HEAD
=======

// ==========================================
// MODAL LOGIN / REGISTER
// ==========================================

function AuthPromptModal({ onClose }) {
    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                        <LockKeyhole size={25} />
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                    Masuk untuk Berpartisipasi
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Kamu bisa melihat seluruh informasi agenda sebagai
                    pengunjung. Namun, untuk mengonfirmasi kehadiran dan
                    bergabung dalam kegiatan, kamu perlu masuk ke akun SIKAP.
                </p>

                <div className="mt-6 space-y-3">
                    <Link
                        to="/login"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                    >
                        <LogIn size={18} />
                        Masuk ke Akun
                    </Link>

                    <Link
                        to="/register"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        <UserPlus size={18} />
                        Daftar Akun Baru
                    </Link>
                </div>

                <button
                    onClick={onClose}
                    className="mt-4 w-full py-2 text-sm font-medium text-slate-400 transition hover:text-slate-600"
                >
                    Nanti saja
                </button>
            </div>
        </div>
    );
}
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
