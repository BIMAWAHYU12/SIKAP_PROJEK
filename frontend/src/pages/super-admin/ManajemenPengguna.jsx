
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Search,
    Users,
    ShieldCheck,
    Eye,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    Filter,
    Mail,
    CalendarDays,
    UserRound,
    AlertCircle,
    RefreshCw,
    LoaderCircle,
    LockKeyhole,
    UserCheck,
    Crown,
    CheckCircle2,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

const ITEMS_PER_PAGE = 8;

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
};

const Modal = ({ children, onClose, title }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
        <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                <h2 className="text-lg font-bold text-gray-800">{title}</h2>
                <button
                    onClick={onClose}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                    <X size={20} />
                </button>
            </div>
            {children}
        </div>
    </div>
);

const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Icon size={18} />
        </div>
        <div className="min-w-0">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="break-words text-sm font-semibold text-gray-800">
                {value || '-'}
            </p>
        </div>
    </div>
);

export default function ManajemenPengguna() {
    const [pengguna, setPengguna] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const [search, setSearch] = useState('');
    const [filterPrivasi, setFilterPrivasi] = useState('semua');
    const [page, setPage] = useState(1);

    const [selectedUser, setSelectedUser] = useState(null);
    const [showDetail, setShowDetail] = useState(false);

    const [userToDelete, setUserToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const [userToPromote, setUserToPromote] = useState(null);
    const [promoting, setPromoting] = useState(false);

    // AMBIL DATA PENGGUNA
    const fetchPengguna = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get('/super-admin/pengguna');

            setPengguna(response.data.data || []);
        } catch (err) {
            console.error('Gagal mengambil data pengguna:', err);

            setError(
                err.response?.data?.message ||
                'Gagal mengambil data pengguna. Silakan coba lagi.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPengguna();
    }, [fetchPengguna]);

    // PENCARIAN DAN FILTER
    const filteredPengguna = useMemo(() => {
        return pengguna.filter((item) => {
            const keyword = search.toLowerCase();

            const cocokSearch =
                item.nama?.toLowerCase().includes(keyword) ||
                item.email?.toLowerCase().includes(keyword);

            const cocokPrivasi =
                filterPrivasi === 'semua' ||
                (filterPrivasi === 'anonim' && item.anonim_default) ||
                (filterPrivasi === 'publik' && !item.anonim_default);

            return cocokSearch && cocokPrivasi;
        });
    }, [pengguna, search, filterPrivasi]);

    // PAGINATION
    const totalPages = Math.max(
        1,
        Math.ceil(filteredPengguna.length / ITEMS_PER_PAGE)
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedPengguna = filteredPengguna.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    // STATISTIK
    const totalAnonim = pengguna.filter(
        (item) => item.anonim_default
    ).length;

    const totalPublik = pengguna.length - totalAnonim;

    // LIHAT DETAIL
    const openDetail = (item) => {
        setSelectedUser(item);
        setShowDetail(true);
    };

    // HAPUS PENGGUNA
    const handleDelete = async () => {
        if (!userToDelete) return;

        try {
            setDeleting(true);

            await api.delete(`/super-admin/pengguna/${userToDelete.id}`);

            setPengguna((prev) =>
                prev.filter((item) => item.id !== userToDelete.id)
            );

            setSuccessMessage(
                `Akun ${userToDelete.nama} berhasil dihapus.`
            );

            setUserToDelete(null);

            if (selectedUser?.id === userToDelete.id) {
                setShowDetail(false);
                setSelectedUser(null);
            }
        } catch (err) {
            console.error('Gagal menghapus pengguna:', err);

            alert(
                err.response?.data?.message ||
                'Gagal menghapus pengguna. Silakan coba lagi.'
            );
        } finally {
            setDeleting(false);
        }
    };

    // JADIKAN ADMIN
    const handlePromote = async () => {
        if (!userToPromote) return;

        try {
            setPromoting(true);

            const response = await api.patch(
                `/super-admin/pengguna/${userToPromote.id}/jadikan-admin`
            );

            // Hapus dari daftar warga karena perannya sudah menjadi admin
            setPengguna((prev) =>
                prev.filter((item) => item.id !== userToPromote.id)
            );

            setSuccessMessage(
                response.data.message ||
                `${userToPromote.nama} berhasil dijadikan admin.`
            );

            setUserToPromote(null);
        } catch (err) {
            console.error('Gagal menjadikan pengguna sebagai admin:', err);

            alert(
                err.response?.data?.message ||
                'Gagal mengubah peran pengguna menjadi admin. Silakan coba lagi.'
            );
        } finally {
            setPromoting(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Manajemen Pengguna
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Kelola akun warga dan ubah peran pengguna menjadi administrator.
                        </p>
                    </div>

                    <button
                        onClick={fetchPengguna}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? 'animate-spin' : ''}
                        />
                        Muat Ulang
                    </button>
                </div>

                {/* NOTIFIKASI BERHASIL */}
                {successMessage && (
                    <div className="flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                        <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                        <p className="flex-1">{successMessage}</p>
                        <button
                            onClick={() => setSuccessMessage('')}
                            className="text-green-600 hover:text-green-800"
                        >
                            <X size={18} />
                        </button>
                    </div>
                )}

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Total Pengguna
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                    {pengguna.length}
                                </h3>
                            </div>
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Users size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Preferensi Anonim
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                    {totalAnonim}
                                </h3>
                            </div>
                            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                                <LockKeyhole size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Preferensi Terbuka
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                    {totalPublik}
                                </h3>
                            </div>
                            <div className="rounded-xl bg-green-50 p-3 text-green-600">
                                <UserCheck size={24} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* TABEL PENGGUNA */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="font-bold text-gray-800">
                                Daftar Pengguna
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Akun warga yang terdaftar di sistem SIKAP.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setPage(1);
                                    }}
                                    placeholder="Cari nama atau email..."
                                    className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                                />
                            </div>

                            <div className="relative">
                                <Filter
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <select
                                    value={filterPrivasi}
                                    onChange={(e) => {
                                        setFilterPrivasi(e.target.value);
                                        setPage(1);
                                    }}
                                    className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
                                >
                                    <option value="semua">Semua Preferensi</option>
                                    <option value="anonim">Anonim</option>
                                    <option value="publik">Terbuka</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* ERROR */}
                    {error && (
                        <div className="m-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                            <AlertCircle size={19} className="mt-0.5 shrink-0" />
                            <div className="flex-1">
                                <p className="font-semibold">
                                    Terjadi kesalahan
                                </p>
                                <p className="mt-1">{error}</p>
                            </div>
                            <button
                                onClick={fetchPengguna}
                                className="font-semibold underline"
                            >
                                Coba lagi
                            </button>
                        </div>
                    )}

                    {/* LOADING */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                            <LoaderCircle
                                size={32}
                                className="animate-spin text-blue-600"
                            />
                            <p className="mt-3 text-sm">
                                Memuat data pengguna...
                            </p>
                        </div>
                    ) : !error && paginatedPengguna.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="rounded-full bg-gray-100 p-4 text-gray-400">
                                <Users size={28} />
                            </div>
                            <h3 className="mt-4 font-semibold text-gray-700">
                                Pengguna tidak ditemukan
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Belum ada data yang sesuai dengan pencarian.
                            </p>
                        </div>
                    ) : !loading && !error ? (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[850px] text-left">
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                        <tr>
                                            <th className="px-5 py-4 font-semibold">
                                                Pengguna
                                            </th>
                                            <th className="px-5 py-4 font-semibold">
                                                Preferensi Privasi
                                            </th>
                                            <th className="px-5 py-4 font-semibold">
                                                Tanggal Bergabung
                                            </th>
                                            <th className="px-5 py-4 text-center font-semibold">
                                                Aksi
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {paginatedPengguna.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="transition hover:bg-gray-50/70"
                                            >
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                            {item.nama?.charAt(0)?.toUpperCase() || 'U'}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                                {item.nama}
                                                            </p>
                                                            <p className="truncate text-xs text-gray-500">
                                                                {item.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    {item.anonim_default ? (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                                                            <LockKeyhole size={13} />
                                                            Anonim
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                                                            <UserRound size={13} />
                                                            Terbuka
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-5 py-4 text-sm text-gray-600">
                                                    {formatTanggal(item.dibuat_pada)}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {/* DETAIL */}
                                                        <button
                                                            onClick={() => openDetail(item)}
                                                            title="Lihat detail"
                                                            className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                                                        >
                                                            <Eye size={17} />
                                                        </button>

                                                        {/* JADIKAN ADMIN */}
                                                        <button
                                                            onClick={() => setUserToPromote(item)}
                                                            title="Jadikan admin"
                                                            className="rounded-lg bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                                                        >
                                                            <Crown size={17} />
                                                        </button>

                                                        {/* HAPUS */}
                                                        <button
                                                            onClick={() => setUserToDelete(item)}
                                                            title="Hapus pengguna"
                                                            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* PAGINATION */}
                            <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-gray-500">
                                    Menampilkan{' '}
                                    {filteredPengguna.length === 0
                                        ? 0
                                        : (currentPage - 1) * ITEMS_PER_PAGE + 1}
                                    {' - '}
                                    {Math.min(
                                        currentPage * ITEMS_PER_PAGE,
                                        filteredPengguna.length
                                    )}{' '}
                                    dari {filteredPengguna.length} pengguna
                                </p>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronLeft size={17} />
                                    </button>

                                    <span className="px-2 text-sm font-medium text-gray-700">
                                        {currentPage} / {totalPages}
                                    </span>

                                    <button
                                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronRight size={17} />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : null}
                </div>
            </div>

            {/* DETAIL MODAL */}
            {showDetail && selectedUser && (
                <Modal
                    title="Detail Pengguna"
                    onClose={() => {
                        setShowDetail(false);
                        setSelectedUser(null);
                    }}
                >
                    <div className="space-y-5 p-6">
                        <div className="flex flex-col items-center border-b border-gray-100 pb-5">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                                {selectedUser.nama?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            <h3 className="mt-3 text-lg font-bold text-gray-800">
                                {selectedUser.nama}
                            </h3>
                            <p className="text-sm text-gray-500">
                                Pengguna SIKAP
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <InfoItem
                                icon={UserRound}
                                label="Nama Lengkap"
                                value={selectedUser.nama}
                            />
                            <InfoItem
                                icon={Mail}
                                label="Email"
                                value={selectedUser.email}
                            />
                            <InfoItem
                                icon={CalendarDays}
                                label="Tanggal Bergabung"
                                value={formatTanggal(selectedUser.dibuat_pada)}
                            />
                            <InfoItem
                                icon={ShieldCheck}
                                label="Peran Akun"
                                value={selectedUser.peran}
                            />
                        </div>

                        <div className="rounded-xl bg-gray-50 p-4">
                            <p className="text-xs font-semibold text-gray-500">
                                PREFERENSI PRIVASI
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                                {selectedUser.anonim_default ? (
                                    <>
                                        <LockKeyhole size={18} className="text-orange-600" />
                                        <span className="text-sm font-semibold text-orange-700">
                                            Anonim secara default
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <UserRound size={18} className="text-green-600" />
                                        <span className="text-sm font-semibold text-green-700">
                                            Tidak anonim secara default
                                        </span>
                                    </>
                                )}
                            </div>
                            <p className="mt-2 text-xs text-gray-500">
                                Preferensi ini digunakan sebagai pengaturan awal
                                ketika pengguna menyampaikan aspirasi.
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setShowDetail(false);
                                setSelectedUser(null);
                            }}
                            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Tutup
                        </button>
                    </div>
                </Modal>
            )}

            {/* PROMOTE CONFIRMATION */}
            {userToPromote && (
                <Modal
                    title="Jadikan Administrator"
                    onClose={() => !promoting && setUserToPromote(null)}
                >
                    <div className="p-6">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                            <Crown size={30} />
                        </div>

                        <h3 className="mt-4 text-center font-bold text-gray-800">
                            Naikkan peran pengguna ini?
                        </h3>

                        <p className="mt-2 text-center text-sm leading-relaxed text-gray-500">
                            Kamu akan mengubah akun{' '}
                            <strong className="text-gray-800">
                                {userToPromote.nama}
                            </strong>{' '}
                            menjadi <strong className="text-purple-700">Administrator</strong>.
                        </p>

                        <div className="mt-5 rounded-xl border border-purple-100 bg-purple-50 p-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-white p-2 text-gray-500">
                                    <UserRound size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-gray-500">
                                        Peran saat ini
                                    </p>
                                    <p className="text-sm font-semibold text-gray-800">
                                        Pengguna / Warga
                                    </p>
                                </div>
                            </div>

                            <div className="my-3 flex justify-center text-purple-500">
                                <ChevronRight size={20} className="rotate-90" />
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-white p-2 text-purple-600">
                                    <ShieldCheck size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-gray-500">
                                        Peran setelah diubah
                                    </p>
                                    <p className="text-sm font-semibold text-purple-700">
                                        Administrator
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="mt-4 text-center text-xs text-gray-500">
                            Setelah berhasil, akun ini akan dipindahkan dari
                            daftar pengguna ke daftar Manajemen Admin.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setUserToPromote(null)}
                                disabled={promoting}
                                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                            >
                                Batal
                            </button>

                            <button
                                onClick={handlePromote}
                                disabled={promoting}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {promoting ? (
                                    <>
                                        <LoaderCircle size={16} className="animate-spin" />
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <Crown size={16} />
                                        Ya, Jadikan Admin
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* DELETE CONFIRMATION */}
            {userToDelete && (
                <Modal
                    title="Hapus Pengguna"
                    onClose={() => !deleting && setUserToDelete(null)}
                >
                    <div className="p-6">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <AlertCircle size={28} />
                        </div>

                        <h3 className="mt-4 text-center font-bold text-gray-800">
                            Yakin ingin menghapus akun ini?
                        </h3>

                        <p className="mt-2 text-center text-sm text-gray-500">
                            Akun <strong>{userToDelete.nama}</strong> akan
                            dihapus dari sistem. Tindakan ini tidak dapat
                            dibatalkan.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setUserToDelete(null)}
                                disabled={deleting}
                                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Batal
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                            >
                                {deleting ? (
                                    <>
                                        <LoaderCircle size={16} className="animate-spin" />
                                        Menghapus...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={16} />
                                        Ya, Hapus
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </Modal>
            )}
        </DashboardLayout>
    );
}
