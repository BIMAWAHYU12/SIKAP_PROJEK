
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    MessageSquareText,
    Plus,
    Search,
    Heart,
    MessageCircle,
    Trash2,
    X,
    ImagePlus,
    Flag,
    Clock3,
    Send,
    FileText,
    Users,
    Megaphone,
    RefreshCw,
    AlertCircle,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const API_BASE_URL = (
    import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
).replace(/\/api\/?$/, '');

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const getFotoUrl = (foto) => {
    if (!foto) return '';
    if (foto.startsWith('http')) return foto;

    return `${API_BASE_URL}/storage/${foto}`;
};

function StatCard({ icon: Icon, label, value, color }) {
    return (
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <h3 className="mt-2 text-2xl font-bold text-gray-800">
                        {value}
                    </h3>
                </div>

                <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={23} />
                </div>
            </div>
        </div>
    );
}

function StatusBadge({ jumlah }) {
    return jumlah > 0 ? (
        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
            {jumlah} Laporan
        </span>
    ) : (
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            Tidak Dilaporkan
        </span>
    );
}

export default function MediaSosialAdmin() {
    const { user } = useAuth();

    const [activeTab, setActiveTab] = useState('saya');

    const [postinganAdmin, setPostinganAdmin] = useState([]);
    const [postinganWarga, setPostinganWarga] = useState([]);
    const [laporan, setLaporan] = useState([]);

    const [search, setSearch] = useState('');
    const [filterLaporan, setFilterLaporan] = useState('semua');

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        isi: '',
        foto: null,
    });

    const [previewFoto, setPreviewFoto] = useState('');
    const fileInputRef = useRef(null);

    const loadData = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const [adminResponse, wargaResponse, laporanResponse] =
                await Promise.all([
                    api.get('/postingan', {
                        params: { jenis: 'live_update' },
                    }),
                    api.get('/postingan', {
                        params: { jenis: 'aspirasi' },
                    }),
                    api.get('/laporan'),
                ]);

            setPostinganAdmin(adminResponse.data.data || []);
            setPostinganWarga(wargaResponse.data.data || []);
            setLaporan(laporanResponse.data.data || []);
        } catch (err) {
            console.error('Gagal mengambil data media sosial:', err);

            setError(
                err.response?.data?.message ||
                'Gagal mengambil data media sosial. Periksa koneksi backend dan hak akses akun.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Postingan yang dibuat oleh akun admin yang sedang login
    const postinganSaya = useMemo(() => {
        return postinganAdmin.filter(
            (item) => Number(item.pengguna_id) === Number(user?.id)
        );
    }, [postinganAdmin, user]);

    // Hitung jumlah laporan untuk setiap postingan
    const jumlahLaporan = useMemo(() => {
        return laporan.reduce((hasil, item) => {
            if (item.postingan_id) {
                hasil[item.postingan_id] =
                    (hasil[item.postingan_id] || 0) + 1;
            }

            return hasil;
        }, {});
    }, [laporan]);

    const jumlahPostinganDilaporkan = Object.keys(
        jumlahLaporan
    ).length;

    const postinganDitampilkan = useMemo(() => {
        let data =
            activeTab === 'saya'
                ? postinganSaya
                : postinganWarga;

        if (search.trim()) {
            const keyword = search.toLowerCase();

            data = data.filter((item) => {
                const nama = item.penulis?.nama || '';
                const isi = item.isi || '';

                return (
                    isi.toLowerCase().includes(keyword) ||
                    nama.toLowerCase().includes(keyword)
                );
            });
        }

        if (activeTab === 'moderasi') {
            if (filterLaporan === 'dilaporkan') {
                data = data.filter(
                    (item) => jumlahLaporan[item.id] > 0
                );
            } else if (filterLaporan === 'tidak_dilaporkan') {
                data = data.filter(
                    (item) => !jumlahLaporan[item.id]
                );
            }
        }

        return data;
    }, [
        activeTab,
        postinganSaya,
        postinganWarga,
        search,
        filterLaporan,
        jumlahLaporan,
    ]);

    const bukaFormTambah = () => {
        setForm({
            isi: '',
            foto: null,
        });

        setPreviewFoto('');
        setShowForm(true);
    };

    const tutupForm = () => {
        setShowForm(false);
        setForm({
            isi: '',
            foto: null,
        });
        setPreviewFoto('');

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleFoto = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('File harus berupa gambar.');
            event.target.value = '';
            return;
        }

        // Backend membatasi foto maksimal 2 MB
        if (file.size > 2 * 1024 * 1024) {
            alert('Ukuran foto maksimal 2 MB.');
            event.target.value = '';
            return;
        }

        setForm((prev) => ({
            ...prev,
            foto: file,
        }));

        setPreviewFoto(URL.createObjectURL(file));
    };

    const simpanPostingan = async (event) => {
        event.preventDefault();

        if (!form.isi.trim()) {
            alert('Isi postingan tidak boleh kosong.');
            return;
        }

        setSubmitting(true);
        setError('');

        try {
            const formData = new FormData();

            formData.append('jenis', 'live_update');
            formData.append('isi', form.isi.trim());

            if (form.foto) {
                formData.append('foto', form.foto);
            }

            await api.post('/postingan', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            tutupForm();
            await loadData();
        } catch (err) {
            console.error('Gagal membuat postingan:', err);

            setError(
                err.response?.data?.message ||
                'Postingan gagal diterbitkan.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const hapusPostingan = async (id) => {
        const yakin = window.confirm(
            'Yakin ingin menghapus postingan ini? Postingan akan dihapus dari database.'
        );

        if (!yakin) return;

        try {
            await api.delete(`/postingan/${id}`);
            await loadData();
        } catch (err) {
            console.error('Gagal menghapus postingan:', err);

            setError(
                err.response?.data?.message ||
                'Postingan gagal dihapus.'
            );
        }
    };

    const laporanUntukPostingan = (id) => {
        return laporan.filter(
            (item) => Number(item.postingan_id) === Number(id)
        );
    };

    return (
        <DashboardLayout
            title="Media Sosial"
            subtitle="Kelola postingan dan moderasi aspirasi masyarakat"
        >
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Media Sosial SIKAP
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Buat pembaruan informasi dan pantau aspirasi warga.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={loadData}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? 'animate-spin' : ''}
                            />
                            Muat Ulang
                        </button>

                        <button
                            onClick={bukaFormTambah}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                        >
                            <Plus size={18} />
                            Buat Postingan
                        </button>
                    </div>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={19} className="mt-0.5 shrink-0" />

                        <div className="flex-1">
                            {error}
                        </div>

                        <button
                            onClick={() => setError('')}
                            className="text-red-500 hover:text-red-700"
                        >
                            <X size={18} />
                        </button>
                    </div>
                )}

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={FileText}
                        label="Total Postingan"
                        value={postinganAdmin.length + postinganWarga.length}
                        color="bg-blue-50 text-blue-600"
                    />

                    <StatCard
                        icon={Megaphone}
                        label="Postingan Admin"
                        value={postinganAdmin.length}
                        color="bg-orange-50 text-orange-600"
                    />

                    <StatCard
                        icon={Users}
                        label="Postingan Warga"
                        value={postinganWarga.length}
                        color="bg-purple-50 text-purple-600"
                    />

                    <StatCard
                        icon={Flag}
                        label="Perlu Ditinjau"
                        value={jumlahPostinganDilaporkan}
                        color="bg-red-50 text-red-600"
                    />
                </div>

                {/* TAB */}
                <div className="flex flex-wrap gap-2 border-b border-gray-200">
                    <button
                        onClick={() => {
                            setActiveTab('saya');
                            setSearch('');
                            setFilterLaporan('semua');
                        }}
                        className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                            activeTab === 'saya'
                                ? 'border-blue-700 text-blue-700'
                                : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        <MessageSquareText size={17} />
                        Postingan Saya
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('moderasi');
                            setSearch('');
                            setFilterLaporan('semua');
                        }}
                        className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                            activeTab === 'moderasi'
                                ? 'border-blue-700 text-blue-700'
                                : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        <Users size={17} />
                        Moderasi Postingan

                        {jumlahPostinganDilaporkan > 0 && (
                            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">
                                {jumlahPostinganDilaporkan}
                            </span>
                        )}
                    </button>
                </div>

                {/* FILTER */}
                <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari isi postingan atau nama pengguna..."
                            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500"
                        />
                    </div>

                    {activeTab === 'moderasi' && (
                        <select
                            value={filterLaporan}
                            onChange={(e) => setFilterLaporan(e.target.value)}
                            className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="semua">Semua Postingan</option>
                            <option value="dilaporkan">Memiliki Laporan</option>
                            <option value="tidak_dilaporkan">Tanpa Laporan</option>
                        </select>
                    )}
                </div>

                {/* DAFTAR POSTINGAN */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-800">
                            {activeTab === 'saya'
                                ? 'Postingan yang Saya Buat'
                                : 'Daftar Postingan Warga'}
                        </h3>

                        <span className="text-sm text-gray-500">
                            {postinganDitampilkan.length} postingan
                        </span>
                    </div>

                    {loading ? (
                        <div className="rounded-xl border border-gray-100 bg-white py-16 text-center">
                            <RefreshCw
                                size={30}
                                className="mx-auto animate-spin text-blue-600"
                            />

                            <p className="mt-3 text-sm text-gray-500">
                                Memuat data postingan...
                            </p>
                        </div>
                    ) : postinganDitampilkan.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
                            <MessageSquareText
                                size={38}
                                className="mx-auto text-gray-300"
                            />

                            <h3 className="mt-3 font-semibold text-gray-700">
                                Belum ada postingan
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {activeTab === 'saya'
                                    ? 'Postingan yang lu buat akan muncul di sini.'
                                    : 'Tidak ada postingan warga yang sesuai dengan filter.'}
                            </p>

                            {activeTab === 'saya' && (
                                <button
                                    onClick={bukaFormTambah}
                                    className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                                >
                                    Buat Postingan
                                </button>
                            )}
                        </div>
                    ) : (
                        postinganDitampilkan.map((item) => {
                            const nama = item.penulis?.nama || 'Pengguna SIKAP';
                            const daftarLaporan =
                                activeTab === 'moderasi'
                                    ? laporanUntukPostingan(item.id)
                                    : [];

                            return (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                                >
                                    <div className="p-5">

                                        {/* IDENTITAS */}
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                    {nama.charAt(0).toUpperCase()}
                                                </div>

                                                <div>
                                                    <h4 className="font-semibold text-gray-800">
                                                        {nama}
                                                    </h4>

                                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                                                        <Clock3 size={13} />
                                                        {formatTanggal(item.dibuat_pada)}
                                                    </p>
                                                </div>
                                            </div>

                                            {activeTab === 'moderasi' ? (
                                                <StatusBadge
                                                    jumlah={daftarLaporan.length}
                                                />
                                            ) : (
                                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                    Postingan Admin
                                                </span>
                                            )}
                                        </div>

                                        {/* ISI */}
                                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-700">
                                            {item.isi}
                                        </p>

                                        {item.foto && (
                                            <img
                                                src={getFotoUrl(item.foto)}
                                                alt="Lampiran postingan"
                                                className="mt-4 max-h-96 w-full rounded-lg object-cover"
                                            />
                                        )}

                                        {/* INTERAKSI */}
                                        <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-gray-100 pt-4 text-sm text-gray-500">
                                            <span className="inline-flex items-center gap-2">
                                                <Heart size={17} />
                                                {item.upvotes_count || 0} Suka
                                            </span>

                                            <span className="inline-flex items-center gap-2">
                                                <MessageCircle size={17} />
                                                {item.komentar_count || 0} Komentar
                                            </span>

                                            {activeTab === 'moderasi' && (
                                                <span className="inline-flex items-center gap-2">
                                                    <Flag size={16} />
                                                    {daftarLaporan.length} Laporan
                                                </span>
                                            )}
                                        </div>

                                        {/* DETAIL LAPORAN */}
                                        {activeTab === 'moderasi' &&
                                            daftarLaporan.length > 0 && (
                                                <div className="mt-4 rounded-lg border border-red-100 bg-red-50/50 p-4">
                                                    <h5 className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-700">
                                                        <Flag size={16} />
                                                        Detail Laporan
                                                    </h5>

                                                    <div className="space-y-3">
                                                        {daftarLaporan.map((lapor) => (
                                                            <div
                                                                key={lapor.id}
                                                                className="border-b border-red-100 pb-3 last:border-0 last:pb-0"
                                                            >
                                                                <p className="text-sm font-semibold text-gray-700">
                                                                    {lapor.pelapor?.nama || 'Pengguna'}
                                                                </p>

                                                                <p className="mt-1 text-sm text-gray-600">
                                                                    {lapor.alasan}
                                                                </p>

                                                                <p className="mt-1 text-xs text-gray-400">
                                                                    {formatTanggal(lapor.dibuat_pada)}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                        {/* AKSI */}
                                        <div className="mt-4 flex justify-end">
                                            <button
                                                onClick={() => hapusPostingan(item.id)}
                                                className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                                            >
                                                <Trash2 size={15} />
                                                Hapus Postingan
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })
                    )}
                </div>

                {/* FORM POSTINGAN */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">

                            <div className="flex items-center justify-between border-b border-gray-100 p-5">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Buat Postingan Baru
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Posting sebagai Admin SIKAP
                                    </p>
                                </div>

                                <button
                                    onClick={tutupForm}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form
                                onSubmit={simpanPostingan}
                                className="space-y-5 p-5"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Isi Postingan
                                    </label>

                                    <textarea
                                        rows={6}
                                        value={form.isi}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                isi: e.target.value,
                                            }))
                                        }
                                        placeholder="Tuliskan informasi atau pembaruan kegiatan yang ingin disampaikan kepada warga..."
                                        className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        required
                                    />

                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.isi.length} karakter
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Lampiran Foto (Opsional)
                                    </label>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/jpg,image/webp"
                                        onChange={handleFoto}
                                        className="hidden"
                                    />

                                    {previewFoto ? (
                                        <div className="relative overflow-hidden rounded-xl border border-gray-200">
                                            <img
                                                src={previewFoto}
                                                alt="Preview foto"
                                                className="max-h-64 w-full object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setPreviewFoto('');
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        foto: null,
                                                    }));

                                                    if (fileInputRef.current) {
                                                        fileInputRef.current.value = '';
                                                    }
                                                }}
                                                className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50"
                                            >
                                                <X size={17} />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-8 text-gray-500 transition hover:border-blue-400 hover:bg-blue-50/40"
                                        >
                                            <ImagePlus size={30} />

                                            <span className="mt-2 text-sm font-semibold">
                                                Tambahkan Foto
                                            </span>

                                            <span className="mt-1 text-xs">
                                                JPG, PNG, atau WEBP · Maksimal 2 MB
                                            </span>
                                        </button>
                                    )}
                                </div>

                                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={tutupForm}
                                        disabled={submitting}
                                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Send size={16} />
                                        {submitting
                                            ? 'Menerbitkan...'
                                            : 'Terbitkan Postingan'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
