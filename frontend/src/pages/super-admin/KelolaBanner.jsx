
import { useRef, useState } from 'react';
import {
    Image,
    Plus,
    Search,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    CalendarDays,
    X,
    Save,
    Upload,
    Megaphone,
    ExternalLink,
    Info,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

// DATA BANNER
const bannerAwal = [
    {
        id: 1,
        judul: 'Suara Warga, Perubahan Nyata',
        deskripsi:
            'Sampaikan aspirasi dan ikut berpartisipasi dalam pembangunan lingkungan yang lebih baik.',
        gambar: '',
        tombol: 'Sampaikan Aspirasi',
        tautan: '/media-sosial',
        mulai: '2026-12-01',
        selesai: '2026-12-31',
        status: 'aktif',
    },
    {
        id: 2,
        judul: 'Mari Ikuti Panggung Aksi',
        deskripsi:
            'Temukan informasi kegiatan publik dan bergabung bersama masyarakat.',
        gambar: '',
        tombol: 'Lihat Kegiatan',
        tautan: '/panggung-aksi',
        mulai: '2026-12-05',
        selesai: '2026-12-20',
        status: 'aktif',
    },
    {
        id: 3,
        judul: 'Informasi Resmi untuk Semua',
        deskripsi:
            'Dapatkan informasi kebijakan dan pengumuman resmi melalui SIKAP.',
        gambar: '',
        tombol: 'Baca Informasi',
        tautan: '/informasi',
        mulai: '2026-11-01',
        selesai: '2026-11-30',
        status: 'nonaktif',
    },
];

const formKosong = {
    judul: '',
    deskripsi: '',
    gambar: '',
    tombol: '',
    tautan: '',
    mulai: '',
    selesai: '',
    status: 'aktif',
};

// FORMAT TANGGAL
const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
};

// STATUS BADGE
function StatusBadge({ status }) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                status === 'aktif'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-slate-100 text-slate-600'
            }`}
        >
            {status === 'aktif' ? 'Aktif' : 'Nonaktif'}
        </span>
    );
}

// PREVIEW BANNER
function BannerPreview({ data }) {
    return (
        <div className="relative flex min-h-[220px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#173F75] to-[#245A9B] p-6 text-white sm:p-8">
            {data.gambar && (
                <img
                    src={data.gambar}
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
                    {data.deskripsi ||
                        'Deskripsi banner akan tampil di sini.'}
                </p>

                {data.tombol && (
                    <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white">
                        {data.tombol}
                        <ExternalLink size={15} />
                    </span>
                )}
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
    type = 'text',
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
        </div>
    );
}

// MODAL TAMBAH DAN EDIT
function BannerModal({ data, onClose, onSave }) {
    const [form, setForm] = useState(() => ({
        ...formKosong,
        ...(data || {}),
    }));

    const [error, setError] = useState('');
    const [previewGambar, setPreviewGambar] = useState(data?.gambar || '');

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

        if (file.size > 5 * 1024 * 1024) {
            setError('Ukuran gambar maksimal 5 MB.');
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setPreviewGambar(reader.result);
            ubah('gambar', reader.result);
            setError('');
        };

        reader.readAsDataURL(file);
    };

    const simpan = (e) => {
        e.preventDefault();

        if (!form.judul.trim() || !form.deskripsi.trim()) {
            setError('Judul dan deskripsi wajib diisi.');
            return;
        }

        if (form.mulai && form.selesai && form.selesai < form.mulai) {
            setError(
                'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.'
            );
            return;
        }

        onSave({
            ...form,
            judul: form.judul.trim(),
            deskripsi: form.deskripsi.trim(),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5">
            <div className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
                {/* HEADER MODAL */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white p-5">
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
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* ISI MODAL */}
                <form
                    onSubmit={simpan}
                    className="space-y-5 overflow-y-auto p-5"
                >
                    {error && (
                        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            <AlertCircle size={17} />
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
                                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Deskripsi *
                            </label>

                            <textarea
                                rows={3}
                                value={form.deskripsi}
                                onChange={(e) =>
                                    ubah('deskripsi', e.target.value)
                                }
                                placeholder="Tuliskan deskripsi singkat banner..."
                                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* UPLOAD GAMBAR */}
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Gambar Banner
                            </label>

                            <input
                                ref={inputFile}
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) =>
                                    pilihGambar(e.target.files?.[0])
                                }
                            />

                            <button
                                type="button"
                                onClick={() => inputFile.current?.click()}
                                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-4 py-7 text-center transition hover:border-blue-400 hover:bg-blue-50/50"
                            >
                                <Upload
                                    size={25}
                                    className="text-slate-400"
                                />

                                <span className="mt-2 text-sm font-semibold text-slate-700">
                                    Pilih gambar dari perangkat
                                </span>

                                <span className="mt-1 text-xs text-slate-500">
                                    Format gambar, maksimal 5 MB
                                </span>
                            </button>

                            {previewGambar && (
                                <div className="relative mt-3">
                                    <img
                                        src={previewGambar}
                                        alt="Preview banner"
                                        className="h-44 w-full rounded-xl object-cover"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPreviewGambar('');
                                            ubah('gambar', '');

                                            if (inputFile.current) {
                                                inputFile.current.value = '';
                                            }
                                        }}
                                        className="absolute right-2 top-2 rounded-lg bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            )}
                        </div>

                        <FormInput
                            label="Teks Tombol"
                            value={form.tombol}
                            onChange={(e) =>
                                ubah('tombol', e.target.value)
                            }
                            placeholder="Contoh: Baca Selengkapnya"
                        />

                        <FormInput
                            label="Tautan Tombol"
                            value={form.tautan}
                            onChange={(e) =>
                                ubah('tautan', e.target.value)
                            }
                            placeholder="/informasi"
                        />

                        <FormInput
                            label="Tanggal Mulai Tayang"
                            type="date"
                            value={form.mulai}
                            onChange={(e) =>
                                ubah('mulai', e.target.value)
                            }
                        />

                        <FormInput
                            label="Tanggal Selesai Tayang"
                            type="date"
                            value={form.selesai}
                            onChange={(e) =>
                                ubah('selesai', e.target.value)
                            }
                        />

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Status Banner
                            </label>

                            <select
                                value={form.status}
                                onChange={(e) =>
                                    ubah('status', e.target.value)
                                }
                                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="aktif">Aktif</option>
                                <option value="nonaktif">Nonaktif</option>
                            </select>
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

                        <BannerPreview data={form} />
                    </div>

                    {/* FOOTER MODAL */}
                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            <Save size={17} />
                            Simpan Banner
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// HALAMAN UTAMA
export default function KelolaBanner() {
    const [banner, setBanner] = useState(bannerAwal);
    const [pencarian, setPencarian] = useState('');
    const [filterStatus, setFilterStatus] = useState('semua');

    const [modalTerbuka, setModalTerbuka] = useState(false);
    const [bannerTerpilih, setBannerTerpilih] = useState(null);
    const [previewTerpilih, setPreviewTerpilih] = useState(null);

    const [notifikasi, setNotifikasi] = useState('');

    // FILTER DATA
    const hasilFilter = banner.filter((item) => {
        const cocokCari = item.judul
            .toLowerCase()
            .includes(pencarian.toLowerCase());

        const cocokStatus =
            filterStatus === 'semua' ||
            item.status === filterStatus;

        return cocokCari && cocokStatus;
    });

    const totalAktif = banner.filter(
        (item) => item.status === 'aktif'
    ).length;

    const totalNonaktif = banner.length - totalAktif;

    // NOTIFIKASI
    const tampilNotifikasi = (pesan) => {
        setNotifikasi(pesan);

        setTimeout(() => {
            setNotifikasi('');
        }, 3000);
    };

    // TAMBAH BANNER
    const bukaTambah = () => {
        setBannerTerpilih(null);
        setModalTerbuka(true);
    };

    // EDIT BANNER
    const bukaEdit = (item) => {
        setBannerTerpilih(item);
        setModalTerbuka(true);
    };

    // SIMPAN BANNER
    const simpanBanner = (data) => {
        if (bannerTerpilih) {
            setBanner((prev) =>
                prev.map((item) =>
                    item.id === bannerTerpilih.id
                        ? { ...data, id: item.id }
                        : item
                )
            );

            tampilNotifikasi('Banner berhasil diperbarui.');
        } else {
            setBanner((prev) => [
                {
                    ...data,
                    id: Date.now(),
                },
                ...prev,
            ]);

            tampilNotifikasi('Banner berhasil ditambahkan.');
        }

        setModalTerbuka(false);
        setBannerTerpilih(null);
    };

    // HAPUS BANNER
    const hapusBanner = (id) => {
        if (!window.confirm('Yakin ingin menghapus banner ini?')) {
            return;
        }

        setBanner((prev) =>
            prev.filter((item) => item.id !== id)
        );

        tampilNotifikasi('Banner berhasil dihapus.');
    };

    // UBAH STATUS
    const ubahStatus = (id) => {
        setBanner((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status:
                              item.status === 'aktif'
                                  ? 'nonaktif'
                                  : 'aktif',
                      }
                    : item
            )
        );

        tampilNotifikasi('Status banner berhasil diperbarui.');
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

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                                    {banner.length}
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                <Eye size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-slate-500">
                                    Banner Aktif
                                </p>

                                <h3 className="text-2xl font-bold text-slate-800">
                                    {totalAktif}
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
                                    Banner Nonaktif
                                </p>

                                <h3 className="text-2xl font-bold text-slate-800">
                                    {totalNonaktif}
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

                        <button
                            type="button"
                            onClick={bukaTambah}
                            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            <Plus size={18} />
                            Tambah Banner
                        </button>
                    </div>

                    {/* PENCARIAN DAN FILTER */}
                    <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 md:grid-cols-2">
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

                        <select
                            value={filterStatus}
                            onChange={(e) =>
                                setFilterStatus(e.target.value)
                            }
                            className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500"
                        >
                            <option value="semua">Semua Status</option>
                            <option value="aktif">Aktif</option>
                            <option value="nonaktif">Nonaktif</option>
                        </select>
                    </div>

                    {/* KONTEN DAFTAR */}
                    {hasilFilter.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <Image
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <h4 className="mt-3 font-semibold text-slate-700">
                                Banner tidak ditemukan
                            </h4>

                            <p className="mt-1 text-sm text-slate-500">
                                Coba ubah pencarian atau tambahkan banner baru.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {hasilFilter.map((item) => (
                                <div
                                    key={item.id}
                                    className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-[200px_minmax(0,1fr)_auto] lg:items-center"
                                >
                                    {/* PREVIEW */}
                                    <div className="h-32 w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#173F75] to-[#245A9B]">
                                        {item.gambar ? (
                                            <img
                                                src={item.gambar}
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

                                            <StatusBadge
                                                status={item.status}
                                            />
                                        </div>

                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                                            {item.deskripsi}
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                                            <span className="flex items-center gap-1">
                                                <CalendarDays size={14} />

                                                {formatTanggal(item.mulai)}
                                                {' – '}
                                                {formatTanggal(item.selesai)}
                                            </span>

                                            {item.tombol && (
                                                <span className="flex items-center gap-1">
                                                    <ExternalLink size={14} />
                                                    {item.tombol}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* TOMBOL AKSI */}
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
                                            onClick={() =>
                                                ubahStatus(item.id)
                                            }
                                            title={
                                                item.status === 'aktif'
                                                    ? 'Nonaktifkan'
                                                    : 'Aktifkan'
                                            }
                                            className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50"
                                        >
                                            {item.status === 'aktif' ? (
                                                <EyeOff size={17} />
                                            ) : (
                                                <Eye size={17} />
                                            )}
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
                                            onClick={() =>
                                                hapusBanner(item.id)
                                            }
                                            title="Hapus"
                                            className="rounded-lg border border-slate-200 p-2.5 text-red-600 transition hover:bg-red-50"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* CATATAN */}
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-3">
                        <Info
                            size={19}
                            className="mt-0.5 shrink-0 text-amber-700"
                        />

                        <div>
                            <h4 className="font-semibold text-amber-900">
                                Catatan Banner
                            </h4>

                            <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                Data banner dan gambar masih disimpan sementara
                                di state frontend. Setelah integrasi API, gambar
                                akan diunggah ke storage Laravel dan data banner
                                disimpan ke database.
                            </p>
                        </div>
                    </div>
                </div>

                {/* MODAL TAMBAH / EDIT */}
                {modalTerbuka && (
                    <BannerModal
                        data={bannerTerpilih}
                        onClose={() => {
                            setModalTerbuka(false);
                            setBannerTerpilih(null);
                        }}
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

                            <BannerPreview data={previewTerpilih} />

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
