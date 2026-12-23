
import { useEffect, useRef, useState } from 'react';
import {
    Image,
    Plus,
    Search,
    Edit,
    Trash2,
    Eye,
    CalendarDays,
    X,
    Save,
    Upload,
    Megaphone,
    ExternalLink,
    Info,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    RefreshCw,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

// BASE URL BACKEND UNTUK GAMBAR
const BASE_URL = (
    api.defaults.baseURL || 'http://127.0.0.1:8000/api'
).replace(/\/api\/?$/, '');

// FORMAT TANGGAL
const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
};

// URL GAMBAR DARI STORAGE LARAVEL
const gambarUrl = (path) => {
    if (!path) return '';

    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    return `${BASE_URL}/storage/${path.replace(/^\/+/, '')}`;
};

// FORMAT PESAN ERROR API
const pesanError = (error) => {
    const response = error.response?.data;

    if (response?.errors) {
        return Object.values(response.errors).flat().join(' ');
    }

    return response?.message || 'Terjadi kesalahan. Silakan coba lagi.';
};

// STATUS BADGE
function StatusBadge() {
    return (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Banner
        </span>
    );
}

// PREVIEW BANNER
function BannerPreview({ data, gambar }) {
    return (
        <div className="relative flex min-h-[220px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#173F75] to-[#245A9B] p-6 text-white sm:p-8">
            {gambar && (
                <img
                    src={gambar}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-25"
                />
            )}

            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    <Megaphone size={14} />
                    INFORMASI SIKAP
                </span>

                <h3 className="mt-4 break-words text-xl font-bold sm:text-2xl">
                    {data.judul || 'Judul banner akan tampil di sini'}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100">
                    {data.isi || 'Deskripsi banner akan tampil di sini.'}
                </p>
            </div>
        </div>
    );
}

// INPUT FORM
function FormInput({
    label,
    value,
    onChange,
    placeholder,
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
        </div>
    );
}

// MODAL TAMBAH DAN EDIT
function BannerModal({ data, onClose, onSave, loading }) {
    const [form, setForm] = useState({
        judul: data?.judul || '',
        isi: data?.isi || '',
    });

    const [fileGambar, setFileGambar] = useState(null);
    const [previewGambar, setPreviewGambar] = useState(
        data?.gambar ? gambarUrl(data.gambar) : ''
    );

    const [error, setError] = useState('');
    const inputFile = useRef(null);

    const ubah = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const pilihGambar = (file) => {
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('File harus berupa gambar.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Ukuran gambar maksimal 2 MB.');
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setFileGambar(file);
            setPreviewGambar(reader.result);
            setError('');
        };

        reader.onerror = () => {
            setError('Gagal membaca file gambar.');
        };

        reader.readAsDataURL(file);
    };

    const simpan = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.judul.trim() || !form.isi.trim()) {
            setError('Judul dan deskripsi wajib diisi.');
            return;
        }

        if (!data && !fileGambar) {
            setError('Gambar banner wajib diunggah.');
            return;
        }

        const formData = new FormData();

        formData.append('jenis', 'banner');
        formData.append('judul', form.judul.trim());
        formData.append('isi', form.isi.trim());

        if (fileGambar) {
            formData.append('gambar', fileGambar);
        }

        try {
            await onSave(formData);
        } catch (err) {
            setError(pesanError(err));
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5">
            <div className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
                {/* HEADER */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-200 p-5">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">
                            {data ? 'Edit Banner' : 'Tambah Banner'}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Lengkapi informasi banner Beranda SIKAP.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* FORM */}
                <form
                    onSubmit={simpan}
                    className="space-y-5 overflow-y-auto p-5"
                >
                    {error && (
                        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            <AlertCircle size={17} className="mt-0.5 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Judul Banner *
                            </label>

                            <input
                                value={form.judul}
                                onChange={(e) =>
                                    ubah('judul', e.target.value)
                                }
                                placeholder="Contoh: Suara Warga, Perubahan Nyata"
                                maxLength={200}
                                disabled={loading}
                                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Deskripsi *
                            </label>

                            <textarea
                                rows={3}
                                value={form.isi}
                                onChange={(e) =>
                                    ubah('isi', e.target.value)
                                }
                                placeholder="Tuliskan deskripsi singkat banner..."
                                disabled={loading}
                                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* UPLOAD GAMBAR */}
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Gambar Banner *
                            </label>

                            <input
                                ref={inputFile}
                                type="file"
                                accept="image/jpeg,image/png,image/jpg,image/webp"
                                hidden
                                onChange={(e) =>
                                    pilihGambar(e.target.files?.[0])
                                }
                            />

                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => inputFile.current?.click()}
                                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-4 py-7 text-center transition hover:border-blue-400 hover:bg-blue-50/50 disabled:opacity-50"
                            >
                                <Upload
                                    size={25}
                                    className="text-slate-400"
                                />

                                <span className="mt-2 text-sm font-semibold text-slate-700">
                                    Pilih gambar dari perangkat
                                </span>

                                <span className="mt-1 text-xs text-slate-500">
                                    JPG, JPEG, PNG, WEBP. Maksimal 2 MB.
                                </span>
                            </button>

                            {previewGambar && (
                                <div className="relative mt-3">
                                    <img
                                        src={previewGambar}
                                        alt="Preview banner"
                                        className="h-44 w-full rounded-xl object-cover"
                                    />

                                    {fileGambar && (
                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() => {
                                                setFileGambar(null);
                                                setPreviewGambar(
                                                    data?.gambar
                                                        ? gambarUrl(data.gambar)
                                                        : ''
                                                );

                                                if (inputFile.current) {
                                                    inputFile.current.value = '';
                                                }
                                            }}
                                            className="absolute right-2 top-2 rounded-lg bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* PREVIEW */}
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Eye size={17} className="text-slate-500" />

                            <h4 className="text-sm font-bold text-slate-800">
                                Preview Banner
                            </h4>
                        </div>

                        <BannerPreview
                            data={form}
                            gambar={previewGambar}
                        />
                    </div>

                    {/* FOOTER */}
                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <LoaderCircle size={17} className="animate-spin" />
                            ) : (
                                <Save size={17} />
                            )}

                            {loading ? 'Menyimpan...' : 'Simpan Banner'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// HALAMAN UTAMA
export default function KelolaBanner() {
    const [banner, setBanner] = useState([]);
    const [pencarian, setPencarian] = useState('');

    const [modalTerbuka, setModalTerbuka] = useState(false);
    const [bannerTerpilih, setBannerTerpilih] = useState(null);
    const [previewTerpilih, setPreviewTerpilih] = useState(null);

    const [loading, setLoading] = useState(true);
    const [menyimpan, setMenyimpan] = useState(false);
    const [menghapus, setMenghapus] = useState(null);
    const [error, setError] = useState('');
    const [notifikasi, setNotifikasi] = useState('');

    // NOTIFIKASI
    const tampilNotifikasi = (pesan) => {
        setNotifikasi(pesan);

        window.setTimeout(() => {
            setNotifikasi('');
        }, 3000);
    };

    // AMBIL DATA BANNER
    const ambilBanner = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/konten', {
                params: {
                    jenis: 'banner',
                },
            });

            setBanner(response.data.data || []);
        } catch (err) {
            setError(pesanError(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        ambilBanner();
    }, []);

    // FILTER PENCARIAN
    const hasilFilter = banner.filter((item) =>
        item.judul?.toLowerCase().includes(pencarian.toLowerCase())
    );

    // STATISTIK
    const totalBanner = banner.length;

    // BUKA TAMBAH
    const bukaTambah = () => {
        setBannerTerpilih(null);
        setModalTerbuka(true);
    };

    // BUKA EDIT
    const bukaEdit = (item) => {
        setBannerTerpilih(item);
        setModalTerbuka(true);
    };

    // TUTUP MODAL
    const tutupModal = () => {
        if (menyimpan) return;

        setModalTerbuka(false);
        setBannerTerpilih(null);
    };

    // SIMPAN BANNER
    const simpanBanner = async (formData) => {
        setMenyimpan(true);

        try {
            if (bannerTerpilih) {
                // Laravel membutuhkan method spoofing untuk multipart update.
                formData.append('_method', 'PUT');

                await api.post(
                    `/konten/${bannerTerpilih.id}`,
                    formData
                );

                tampilNotifikasi('Banner berhasil diperbarui.');
            } else {
                await api.post('/konten', formData);

                tampilNotifikasi('Banner berhasil ditambahkan.');
            }

            setModalTerbuka(false);
            setBannerTerpilih(null);

            await ambilBanner();
        } finally {
            setMenyimpan(false);
        }
    };

    // HAPUS BANNER
    const hapusBanner = async (item) => {
        const yakin = window.confirm(
            `Yakin ingin menghapus banner "${item.judul}"?`
        );

        if (!yakin) return;

        setMenghapus(item.id);

        try {
            await api.delete(`/konten/${item.id}`);

            tampilNotifikasi('Banner berhasil dihapus.');

            if (previewTerpilih?.id === item.id) {
                setPreviewTerpilih(null);
            }

            await ambilBanner();
        } catch (err) {
            tampilNotifikasi(pesanError(err));
        } finally {
            setMenghapus(null);
        }
    };

    return (
        <DashboardLayout
            title="Kelola Highlight Banner"
            subtitle="Atur banner informasi yang ditampilkan pada halaman Beranda SIKAP."
        >
            <div className="min-w-0 space-y-6">
                {/* NOTIFIKASI */}
                {notifikasi && (
                    <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                        <CheckCircle2 size={18} />
                        <span>{notifikasi}</span>
                    </div>
                )}

                {/* ERROR */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        <AlertCircle size={18} className="mt-0.5 shrink-0" />

                        <div className="min-w-0 flex-1">
                            <p>{error}</p>
                        </div>

                        <button
                            type="button"
                            onClick={ambilBanner}
                            className="shrink-0 font-semibold underline"
                        >
                            Coba lagi
                        </button>
                    </div>
                )}

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Image size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-slate-500">
                                    Total Banner
                                </p>

                                <h3 className="text-2xl font-bold text-slate-800">
                                    {totalBanner}
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                                <Megaphone size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-slate-500">
                                    Jenis Konten
                                </p>

                                <h3 className="text-2xl font-bold text-slate-800">
                                    Banner
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DAFTAR BANNER */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    {/* HEADER */}
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center">
                        <div className="min-w-0">
                            <h3 className="font-bold text-slate-800">
                                Daftar Highlight Banner
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Kelola konten banner pada halaman utama warga.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <button
                                type="button"
                                onClick={ambilBanner}
                                disabled={loading}
                                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={17}
                                    className={loading ? 'animate-spin' : ''}
                                />
                                Refresh
                            </button>

                            <button
                                type="button"
                                onClick={bukaTambah}
                                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                            >
                                <Plus size={18} />
                                Tambah Banner
                            </button>
                        </div>
                    </div>

                    {/* PENCARIAN */}
                    <div className="border-b border-slate-100 p-5">
                        <div className="relative min-w-0">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={pencarian}
                                onChange={(e) =>
                                    setPencarian(e.target.value)
                                }
                                placeholder="Cari judul banner..."
                                className="w-full min-w-0 rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* DAFTAR */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center px-5 py-16 text-slate-500">
                            <LoaderCircle
                                size={32}
                                className="animate-spin text-blue-700"
                            />

                            <p className="mt-3 text-sm">
                                Memuat data banner...
                            </p>
                        </div>
                    ) : hasilFilter.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <Image
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <h4 className="mt-3 font-semibold text-slate-700">
                                {pencarian
                                    ? 'Banner tidak ditemukan'
                                    : 'Belum ada banner'}
                            </h4>

                            <p className="mt-1 text-sm text-slate-500">
                                {pencarian
                                    ? 'Coba gunakan kata kunci lain.'
                                    : 'Tambahkan banner pertama untuk halaman Beranda SIKAP.'}
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {hasilFilter.map((item) => (
                                <div
                                    key={item.id}
                                    className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-[200px_minmax(0,1fr)_auto] lg:items-center"
                                >
                                    {/* GAMBAR */}
                                    <div className="h-32 w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#173F75] to-[#245A9B]">
                                        {item.gambar ? (
                                            <img
                                                src={gambarUrl(item.gambar)}
                                                alt={item.judul}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center text-white">
                                                <Megaphone size={27} />

                                                <p className="mt-2 line-clamp-2 text-sm font-semibold">
                                                    {item.judul}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* INFORMASI */}
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="break-words font-bold text-slate-800">
                                                {item.judul}
                                            </h4>

                                            <StatusBadge />
                                        </div>

                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                                            {item.isi || 'Tidak ada deskripsi.'}
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                                            <span className="flex items-center gap-1">
                                                <CalendarDays size={14} />

                                                Dibuat{' '}
                                                {formatTanggal(item.dibuat_pada)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* AKSI */}
                                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setPreviewTerpilih(item)
                                            }
                                            title="Preview"
                                            className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50"
                                        >
                                            <Eye size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => bukaEdit(item)}
                                            title="Edit"
                                            className="rounded-lg border border-slate-200 p-2.5 text-blue-700 transition hover:bg-blue-50"
                                        >
                                            <Edit size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => hapusBanner(item)}
                                            disabled={menghapus === item.id}
                                            title="Hapus"
                                            className="rounded-lg border border-slate-200 p-2.5 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                        >
                                            {menghapus === item.id ? (
                                                <LoaderCircle
                                                    size={17}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <Trash2 size={17} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* CATATAN */}
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <div className="flex items-start gap-3">
                        <Info
                            size={19}
                            className="mt-0.5 shrink-0 text-blue-700"
                        />

                        <div>
                            <h4 className="font-semibold text-blue-900">
                                Informasi Banner
                            </h4>

                            <p className="mt-1 text-sm leading-relaxed text-blue-800">
                                Data banner sudah terhubung dengan database
                                Laravel. Gambar disimpan melalui public storage
                                dengan batas ukuran maksimal 2 MB. Banner yang
                                dibuat melalui halaman ini akan menggunakan
                                jenis konten banner.
                            </p>
                        </div>
                    </div>
                </div>

                {/* MODAL TAMBAH / EDIT */}
                {modalTerbuka && (
                    <BannerModal
                        data={bannerTerpilih}
                        loading={menyimpan}
                        onClose={tutupModal}
                        onSave={simpanBanner}
                    />
                )}

                {/* MODAL PREVIEW */}
                {previewTerpilih && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5">
                        <div className="w-full max-w-3xl rounded-2xl bg-white p-5 shadow-xl">
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        Preview Banner
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Tampilan banner yang dipilih.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setPreviewTerpilih(null)
                                    }
                                    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <BannerPreview
                                data={{
                                    judul: previewTerpilih.judul,
                                    isi: previewTerpilih.isi,
                                }}
                                gambar={gambarUrl(previewTerpilih.gambar)}
                            />

                            <div className="mt-4 flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPreviewTerpilih(null)
                                    }
                                    className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    Tutup Preview
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
