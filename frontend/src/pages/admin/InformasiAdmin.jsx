<<<<<<< HEAD

=======
>>>>>>> 0615771b6203c519c41bece99af8dbdfd428e3f2
import { useEffect, useState } from 'react';
import {
    Plus,
    Search,
    RefreshCw,
    LoaderCircle,
    AlertTriangle,
    Trash2,
    X,
    Newspaper,
    Vote,
    FileSignature,
    CheckCircle2,
    ImagePlus,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

const API_URL = (
    import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
).replace(/\/api\/?$/, '');

const STORAGE_URL = `${API_URL}/storage/`;

const KATEGORI = [
    { value: 'pendidikan', label: 'Pendidikan' },
    { value: 'hukum', label: 'Hukum' },
    { value: 'lingkungan', label: 'Lingkungan' },
    { value: 'ekonomi', label: 'Ekonomi' },
    { value: 'fasilitas_umum', label: 'Fasilitas Umum' },
];

const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

const buttonPrimary =
    'inline-flex items-center justify-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-60';

const buttonSecondary =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50';

const initialForm = {
    jenis: 'berita',
    judul: '',
    isi: '',
    kategori: 'pendidikan',
    gambar: null,
    pertanyaan: '',
    opsi: ['', ''],
    berakhir_pada: '',
    target_tanda_tangan: 100,
};

const getError = (error) => {
    const errors = error?.response?.data?.errors;

    if (errors) {
        return Object.values(errors).flat().join(' ');
    }

    return error?.response?.data?.message ||
        error.message ||
        'Terjadi kesalahan. Silakan coba lagi.';
};

const formatAngka = (angka) =>
    new Intl.NumberFormat('id-ID').format(angka || 0);

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const kategoriLabel = (value) =>
    KATEGORI.find((item) => item.value === value)?.label || 'Informasi Umum';

const statusPetisi = {
    pengumpulan: 'Pengumpulan',
    terkirim: 'Terkirim',
    diterima: 'Diterima',
    ditolak: 'Ditolak',
};

function Field({ label, required, children }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
                {required && <span className="ml-1 text-red-500">*</span>}
            </label>
            {children}
        </div>
    );
}

function Modal({ onClose, children }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        Buat Postingan Resmi
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

function TypeBadge({ type }) {
    const config = {
        postingan: {
            label: 'Informasi',
            style: 'bg-blue-50 text-blue-700',
            icon: Newspaper,
        },
        polling: {
            label: 'Polling',
            style: 'bg-emerald-50 text-emerald-700',
            icon: Vote,
        },
        petisi: {
            label: 'Petisi',
            style: 'bg-orange-50 text-orange-700',
            icon: FileSignature,
        },
    };

    const item = config[type] || config.postingan;
    const Icon = item.icon;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${item.style}`}>
            <Icon size={13} />
            {item.label}
        </span>
    );
}

export default function InformasiAdmin() {
    const [postingan, setPostingan] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [form, setForm] = useState(initialForm);
    const [preview, setPreview] = useState('');

    // ==========================================
    // AMBIL SEMUA POSTINGAN
    // ==========================================

    const loadData = async () => {
        setLoading(true);
        setError('');

        try {
            const [
                kontenResponse,
                pollingResponse,
                petisiResponse,
            ] = await Promise.all([
                api.get('/konten?jenis=berita'),
                api.get('/polling?jenis=tematik'),
                api.get('/petisi'),
            ]);

            const konten = Array.isArray(kontenResponse.data?.data)
                ? kontenResponse.data.data
                : [];

            const polling = Array.isArray(pollingResponse.data?.data)
                ? pollingResponse.data.data
                : [];

            const petisi = Array.isArray(petisiResponse.data?.data)
                ? petisiResponse.data.data
                : [];

            const gabungan = [
                ...konten.map((item) => ({
                    ...item,
                    tipe: 'postingan',
                })),

                ...polling.map((item) => ({
                    ...item,
                    tipe: 'polling',
                })),

                ...petisi.map((item) => ({
                    ...item,
                    tipe: 'petisi',
                })),
            ];

            gabungan.sort((a, b) => {
                return new Date(b.dibuat_pada) - new Date(a.dibuat_pada);
            });

            setPostingan(gabungan);
        } catch (err) {
            setError(getError(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        if (!success) return;

        const timer = setTimeout(() => setSuccess(''), 3500);

        return () => clearTimeout(timer);
    }, [success]);

    // ==========================================
    // FILTER POSTINGAN
    // ==========================================

    const daftarPostingan = postingan.filter((item) => {
        const kata = search.toLowerCase();

        const judul = (
            item.judul ||
            item.pertanyaan ||
            ''
        ).toLowerCase();

        const isi = (
            item.isi ||
            item.deskripsi ||
            item.penulis?.nama ||
            ''
        ).toLowerCase();

        return judul.includes(kata) || isi.includes(kata);
    });

    // ==========================================
    // FORM
    // ==========================================

    const ubahForm = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const bukaModal = () => {
        setForm(initialForm);
        setPreview('');
        setError('');
        setModalOpen(true);
    };

    const tutupModal = () => {
        if (saving) return;

        setModalOpen(false);
        setForm(initialForm);
        setPreview('');
    };

    const pilihGambar = (file) => {
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setError('Format gambar harus JPG, PNG, atau WEBP.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Ukuran gambar maksimal 2 MB.');
            return;
        }

        setError('');
        ubahForm('gambar', file);
        setPreview(URL.createObjectURL(file));
    };

    const ubahOpsi = (index, value) => {
        setForm((previous) => ({
            ...previous,
            opsi: previous.opsi.map((item, i) =>
                i === index ? value : item
            ),
        }));
    };

    const tambahOpsi = () => {
        setForm((previous) => ({
            ...previous,
            opsi: [...previous.opsi, ''],
        }));
    };

    const hapusOpsi = (index) => {
        if (form.opsi.length <= 2) return;

        setForm((previous) => ({
            ...previous,
            opsi: previous.opsi.filter((_, i) => i !== index),
        }));
    };

    // ==========================================
    // TERBITKAN POSTINGAN
    // ==========================================

    const buatPostingan = async (event) => {
        event.preventDefault();

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            // INFORMASI
            if (form.jenis === 'berita') {
                if (!form.judul.trim() || !form.isi.trim()) {
                    throw new Error('Judul dan isi postingan wajib diisi.');
                }

                const payload = new FormData();

                payload.append('jenis', 'berita');
                payload.append('judul', form.judul);
                payload.append('isi', form.isi);
                payload.append('kategori', form.kategori);

                if (form.gambar) {
                    payload.append('gambar', form.gambar);
                }

                await api.post('/konten', payload);
            }

            // POLLING
            if (form.jenis === 'polling') {
                const opsiBersih = form.opsi
                    .map((item) => item.trim())
                    .filter(Boolean);

                if (!form.pertanyaan.trim()) {
                    throw new Error('Pertanyaan polling wajib diisi.');
                }

                if (opsiBersih.length < 2) {
                    throw new Error('Polling harus memiliki minimal dua pilihan.');
                }

                if (!form.berakhir_pada) {
                    throw new Error('Batas waktu polling wajib diisi.');
                }

                await api.post('/polling', {
                    jenis: 'tematik',
                    pertanyaan: form.pertanyaan,
                    opsi: opsiBersih,
                    kategori: form.kategori,
                    berakhir_pada: form.berakhir_pada,
                });
            }

            // PETISI
            if (form.jenis === 'petisi') {
                if (!form.judul.trim() || !form.isi.trim()) {
                    throw new Error('Judul dan deskripsi petisi wajib diisi.');
                }

                if (Number(form.target_tanda_tangan) < 1) {
                    throw new Error('Target tanda tangan minimal 1.');
                }

                await api.post('/petisi', {
                    judul: form.judul,
                    deskripsi: form.isi,
                    kategori: form.kategori,
                    target_tanda_tangan: Number(form.target_tanda_tangan),
                });
            }

            setModalOpen(false);
            setForm(initialForm);
            setPreview('');
            setSuccess('Postingan berhasil diterbitkan.');

            await loadData();
        } catch (err) {
            setError(getError(err));
        } finally {
            setSaving(false);
        }
    };

    // ==========================================
    // HAPUS POSTINGAN INFORMASI
    // ==========================================

    const hapusPostingan = async (item) => {
        if (item.tipe !== 'postingan') {
            setError(
                'Penghapusan polling dan petisi belum tersedia di backend.'
            );
            return;
        }

        const konfirmasi = window.confirm(
            `Yakin ingin menghapus postingan "${item.judul}"?`
        );

        if (!konfirmasi) return;

        try {
            await api.delete(`/konten/${item.id}`);

            setSuccess('Postingan berhasil dihapus.');

            await loadData();
        } catch (err) {
            setError(getError(err));
        }
    };

    // ==========================================
    // TAMPILAN
    // ==========================================

    return (
        <DashboardLayout
            title="Informasi Resmi"
            subtitle="Kelola postingan resmi yang ditampilkan kepada warga."
        >
            <div className="space-y-6">

                {/* HEADER */}
                <section className="rounded-2xl bg-[#173F75] p-6 text-white md:p-7">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                                <CheckCircle2 size={14} />
                                Khusus Admin dan Super Admin
                            </span>

                            <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                                Postingan Resmi SIKAP
                            </h2>

                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-100">
                                Terbitkan informasi, polling, atau petisi
                                untuk ditampilkan kepada seluruh warga.
                            </p>
                        </div>

                        <button
                            onClick={bukaModal}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                        >
                            <Plus size={18} />
                            Buat Postingan
                        </button>
                    </div>
                </section>

                {/* NOTIFIKASI ERROR */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                        <AlertTriangle
                            size={19}
                            className="mt-0.5 shrink-0 text-red-600"
                        />

                        <p className="flex-1 text-sm text-red-700">
                            {error}
                        </p>

                        <button onClick={() => setError('')}>
                            <X size={18} className="text-red-500" />
                        </button>
                    </div>
                )}

                {/* NOTIFIKASI SUKSES */}
                {success && (
                    <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
                        <CheckCircle2 size={19} />
                        {success}
                    </div>
                )}

                {/* DAFTAR POSTINGAN */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                    {/* JUDUL DAFTAR */}
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center">
                        <div>
                            <h3 className="font-bold text-slate-800">
                                Postingan Saya
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Daftar seluruh informasi, polling, dan petisi yang sudah diterbitkan.
                            </p>
                        </div>

                        <button
                            onClick={loadData}
                            disabled={loading}
                            className={buttonSecondary}
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? 'animate-spin' : ''}
                            />
                            Segarkan
                        </button>
                    </div>

                    {/* PENCARIAN */}
                    <div className="border-b border-slate-100 p-4">
                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Cari postingan..."
                                className={`${inputClass} pl-10`}
                            />
                        </div>
                    </div>

                    {/* LOADING */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <LoaderCircle
                                size={30}
                                className="animate-spin text-[#173F75]"
                            />

                            <p className="mt-3 text-sm text-slate-500">
                                Memuat postingan...
                            </p>
                        </div>
                    ) : daftarPostingan.length === 0 ? (
                        /* KOSONG */
                        <div className="px-5 py-16 text-center">
                            <Newspaper
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-4 font-bold text-slate-700">
                                Belum ada postingan
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Postingan resmi yang diterbitkan akan muncul di sini.
                            </p>

                            <button
                                onClick={bukaModal}
                                className={`${buttonPrimary} mt-5`}
                            >
                                <Plus size={17} />
                                Buat Postingan Pertama
                            </button>
                        </div>
                    ) : (
                        /* ISI DAFTAR */
                        <div className="divide-y divide-slate-100">
                            {daftarPostingan.map((item) => {
                                const isPolling = item.tipe === 'polling';
                                const isPetisi = item.tipe === 'petisi';

                                const jumlahTandaTangan =
                                    item.tanda_tangan_count || 0;

                                const targetTandaTangan =
                                    item.target_tanda_tangan || 0;

                                const progresPetisi = targetTandaTangan > 0
                                    ? Math.min(
                                        (jumlahTandaTangan / targetTandaTangan) * 100,
                                        100
                                    )
                                    : 0;

                                return (
                                    <article
                                        key={`${item.tipe}-${item.id}`}
                                        className="p-5 transition hover:bg-slate-50/70"
                                    >
                                        <div className="flex flex-col gap-4 sm:flex-row">

                                            {/* IKON */}
                                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                                isPolling
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : isPetisi
                                                        ? 'bg-orange-50 text-orange-700'
                                                        : 'bg-blue-50 text-blue-700'
                                            }`}>
                                                {isPolling ? (
                                                    <Vote size={21} />
                                                ) : isPetisi ? (
                                                    <FileSignature size={21} />
                                                ) : (
                                                    <Newspaper size={21} />
                                                )}
                                            </div>

                                            {/* KONTEN */}
                                            <div className="min-w-0 flex-1">

                                                <div className="flex flex-wrap items-center gap-2">
                                                    <TypeBadge type={item.tipe} />

                                                    <span className="text-xs text-slate-400">
                                                        {formatTanggal(item.dibuat_pada)}
                                                    </span>
                                                </div>

                                                <h4 className="mt-3 font-bold text-slate-800">
                                                    {item.judul ||
                                                        item.pertanyaan ||
                                                        'Tanpa judul'}
                                                </h4>

                                                {/* INFORMASI */}
                                                {!isPolling && !isPetisi && item.isi && (
                                                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                                        {item.isi}
                                                    </p>
                                                )}

                                                {/* GAMBAR */}
                                                {!isPolling && !isPetisi && item.gambar && (
                                                    <img
                                                        src={`${STORAGE_URL}${item.gambar}`}
                                                        alt={item.judul || 'Gambar postingan'}
                                                        className="mt-4 max-h-64 max-w-full rounded-xl border border-slate-100 object-contain"
                                                    />
                                                )}

                                                {/* POLLING */}
                                                {isPolling && (
                                                    <div className="mt-3 space-y-2">
                                                        {(Array.isArray(item.opsi)
                                                            ? item.opsi
                                                            : []
                                                        ).map((opsi, index) => (
                                                            <div
                                                                key={index}
                                                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
                                                            >
                                                                {opsi}
                                                            </div>
                                                        ))}

                                                        <p className="text-xs text-slate-400">
                                                            {formatAngka(item.suara_count)} suara
                                                            {' · '}
                                                            Berakhir: {formatTanggal(item.berakhir_pada)}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* PETISI */}
                                                {isPetisi && (
                                                    <div className="mt-3">
                                                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                                            {item.deskripsi}
                                                        </p>

                                                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                                                            <span className="text-xs font-medium text-slate-500">
                                                                {formatAngka(jumlahTandaTangan)} dari {formatAngka(targetTandaTangan)} tanda tangan
                                                            </span>

                                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                                item.status === 'diterima'
                                                                    ? 'bg-emerald-50 text-emerald-700'
                                                                    : item.status === 'ditolak'
                                                                        ? 'bg-red-50 text-red-700'
                                                                        : item.status === 'terkirim'
                                                                            ? 'bg-blue-50 text-blue-700'
                                                                            : 'bg-orange-50 text-orange-700'
                                                            }`}>
                                                                {statusPetisi[item.status] || 'Pengumpulan'}
                                                            </span>
                                                        </div>

                                                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                                                            <div
                                                                className="h-full rounded-full bg-orange-500 transition-all"
                                                                style={{
                                                                    width: `${progresPetisi}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                )}

                                                {/* INFORMASI TAMBAHAN */}
                                                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                                                    <span>
                                                        {kategoriLabel(item.kategori)}
                                                    </span>

                                                    <span>·</span>

                                                    <span>
                                                        {item.penulis?.nama ||
                                                            'Administrator SIKAP'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* AKSI */}
                                            {!isPolling && !isPetisi && (
                                                <div className="flex shrink-0 items-start">
                                                    <button
                                                        onClick={() => hapusPostingan(item)}
                                                        title="Hapus postingan"
                                                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}

                    {/* FOOTER */}
                    <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
                        Menampilkan {daftarPostingan.length} postingan
                    </div>
                </section>
            </div>

            {/* ==================================
                MODAL BUAT POSTINGAN
            ================================== */}

            {modalOpen && (
                <Modal onClose={tutupModal}>
                    <form
                        onSubmit={buatPostingan}
                        className="space-y-5"
                    >

                        {/* JENIS POSTINGAN */}
                        <Field label="Jenis Postingan" required>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    {
                                        id: 'berita',
                                        label: 'Informasi',
                                        icon: Newspaper,
                                    },
                                    {
                                        id: 'polling',
                                        label: 'Polling',
                                        icon: Vote,
                                    },
                                    {
                                        id: 'petisi',
                                        label: 'Petisi',
                                        icon: FileSignature,
                                    },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => {
                                                setForm({
                                                    ...initialForm,
                                                    jenis: item.id,
                                                });

                                                setPreview('');
                                                setError('');
                                            }}
                                            className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                                                form.jenis === item.id
                                                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                            }`}
                                        >
                                            <Icon size={21} />
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </Field>

                        {/* FORM INFORMASI */}
                        {form.jenis === 'berita' && (
                            <>
                                <Field label="Judul Postingan" required>
                                    <input
                                        required
                                        maxLength={200}
                                        value={form.judul}
                                        onChange={(event) =>
                                            ubahForm('judul', event.target.value)
                                        }
                                        placeholder="Masukkan judul postingan"
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Isi Postingan" required>
                                    <textarea
                                        required
                                        rows={6}
                                        value={form.isi}
                                        onChange={(event) =>
                                            ubahForm('isi', event.target.value)
                                        }
                                        placeholder="Tuliskan informasi yang ingin disampaikan kepada warga..."
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Kategori">
                                    <select
                                        value={form.kategori}
                                        onChange={(event) =>
                                            ubahForm('kategori', event.target.value)
                                        }
                                        className={inputClass}
                                    >
                                        {KATEGORI.map((item) => (
                                            <option
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Lampiran Gambar">
                                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50">
                                        {preview ? (
                                            <img
                                                src={preview}
                                                alt="Preview"
                                                className="max-h-64 rounded-lg object-contain"
                                            />
                                        ) : (
                                            <>
                                                <ImagePlus
                                                    size={32}
                                                    className="text-slate-400"
                                                />

                                                <p className="mt-3 text-sm font-semibold text-slate-700">
                                                    Pilih gambar
                                                </p>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    JPG, PNG, WEBP · Maksimal 2 MB
                                                </p>
                                            </>
                                        )}

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="hidden"
                                            onChange={(event) =>
                                                pilihGambar(event.target.files?.[0])
                                            }
                                        />
                                    </label>

                                    {form.gambar && (
                                        <p className="mt-2 text-xs text-emerald-600">
                                            {form.gambar.name}
                                        </p>
                                    )}
                                </Field>
                            </>
                        )}

                        {/* FORM POLLING */}
                        {form.jenis === 'polling' && (
                            <>
                                <Field label="Pertanyaan Polling" required>
                                    <textarea
                                        required
                                        rows={3}
                                        value={form.pertanyaan}
                                        onChange={(event) =>
                                            ubahForm('pertanyaan', event.target.value)
                                        }
                                        placeholder="Tuliskan pertanyaan polling..."
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Kategori">
                                    <select
                                        value={form.kategori}
                                        onChange={(event) =>
                                            ubahForm('kategori', event.target.value)
                                        }
                                        className={inputClass}
                                    >
                                        {KATEGORI.map((item) => (
                                            <option
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Pilihan Jawaban" required>
                                    <div className="space-y-3">
                                        {form.opsi.map((opsi, index) => (
                                            <div
                                                key={index}
                                                className="flex gap-2"
                                            >
                                                <input
                                                    required
                                                    value={opsi}
                                                    onChange={(event) =>
                                                        ubahOpsi(index, event.target.value)
                                                    }
                                                    placeholder={`Pilihan ${index + 1}`}
                                                    className={inputClass}
                                                />

                                                {form.opsi.length > 2 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => hapusOpsi(index)}
                                                        className="rounded-xl border border-red-100 px-3 text-red-500 hover:bg-red-50"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}

                                        <button
                                            type="button"
                                            onClick={tambahOpsi}
                                            className="text-sm font-semibold text-blue-700 hover:underline"
                                        >
                                            + Tambah pilihan
                                        </button>
                                    </div>
                                </Field>

                                <Field label="Batas Waktu Polling" required>
                                    <input
                                        required
                                        type="datetime-local"
                                        min={new Date().toISOString().slice(0, 16)}
                                        value={form.berakhir_pada}
                                        onChange={(event) =>
                                            ubahForm('berakhir_pada', event.target.value)
                                        }
                                        className={inputClass}
                                    />
                                </Field>
                            </>
                        )}

                        {/* FORM PETISI */}
                        {form.jenis === 'petisi' && (
                            <>
                                <Field label="Judul Petisi" required>
                                    <input
                                        required
                                        maxLength={200}
                                        value={form.judul}
                                        onChange={(event) =>
                                            ubahForm('judul', event.target.value)
                                        }
                                        placeholder="Masukkan judul petisi"
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Kategori" required>
                                    <select
                                        value={form.kategori}
                                        onChange={(event) =>
                                            ubahForm('kategori', event.target.value)
                                        }
                                        className={inputClass}
                                    >
                                        {KATEGORI.map((item) => (
                                            <option
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Deskripsi Petisi" required>
                                    <textarea
                                        required
                                        rows={6}
                                        value={form.isi}
                                        onChange={(event) =>
                                            ubahForm('isi', event.target.value)
                                        }
                                        placeholder="Jelaskan permasalahan, latar belakang, dan tujuan petisi..."
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Target Tanda Tangan" required>
                                    <input
                                        required
                                        type="number"
                                        min="1"
                                        value={form.target_tanda_tangan}
                                        onChange={(event) =>
                                            ubahForm(
                                                'target_tanda_tangan',
                                                event.target.value
                                            )
                                        }
                                        className={inputClass}
                                    />

                                    <p className="mt-1 text-xs text-slate-400">
                                        Tentukan jumlah tanda tangan yang ingin dicapai.
                                    </p>
                                </Field>
                            </>
                        )}

                        {/* TOMBOL */}
                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={tutupModal}
                                disabled={saving}
                                className={buttonSecondary}
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className={buttonPrimary}
                            >
                                {saving ? (
                                    <>
                                        <LoaderCircle
                                            size={17}
                                            className="animate-spin"
                                        />
                                        Menerbitkan...
                                    </>
                                ) : (
                                    <>
                                        <Plus size={17} />
                                        Terbitkan Postingan
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </DashboardLayout>
    );
}
