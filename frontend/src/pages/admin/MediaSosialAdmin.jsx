
import { useMemo, useRef, useState } from 'react';
import {
    MessageSquareText,
    Plus,
    Search,
    Heart,
    MessageCircle,
    Eye,
    EyeOff,
    Trash2,
    Pencil,
    X,
    ImagePlus,
    Flag,
    CheckCircle2,
    Clock3,
    Send,
    FileText,
    Users,
    Megaphone,
    Filter,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const kategoriList = [
    'Pendidikan',
    'Hukum',
    'Lingkungan',
    'Ekonomi',
    'Fasilitas Umum',
];

const postinganAwal = [
    {
        id: 1,
        nama: 'Bima Warga',
        peran: 'user',
        kategori: 'Fasilitas Umum',
        waktu: '10 menit lalu',
        isi: 'Mohon perhatian pemerintah setempat. Kondisi jalan di sekitar lingkungan kami mulai rusak dan membahayakan pengendara, terutama saat hujan.',
        likes: 24,
        komentar: 8,
        dilaporkan: true,
        laporan: 2,
        status: 'aktif',
        foto: '',
    },
    {
        id: 2,
        nama: 'Siti Rahma',
        peran: 'user',
        kategori: 'Pendidikan',
        waktu: '1 jam lalu',
        isi: 'Semoga program bantuan pendidikan untuk masyarakat bisa diperluas agar semakin banyak pelajar yang mendapatkan kesempatan belajar.',
        likes: 35,
        komentar: 12,
        dilaporkan: false,
        laporan: 0,
        status: 'aktif',
        foto: '',
    },
    {
        id: 3,
        nama: 'Andi Pratama',
        peran: 'user',
        kategori: 'Lingkungan',
        waktu: '3 jam lalu',
        isi: 'Tumpukan sampah di sekitar area pasar perlu segera ditangani. Mari kita jaga kebersihan lingkungan bersama.',
        likes: 18,
        komentar: 5,
        dilaporkan: true,
        laporan: 1,
        status: 'aktif',
        foto: '',
    },
    {
        id: 4,
        nama: 'Admin SIKAP',
        peran: 'admin',
        kategori: 'Informasi Umum',
        waktu: 'Kemarin',
        isi: 'Selamat datang di ruang diskusi SIKAP. Sampaikan aspirasi, kritik, dan saran dengan bahasa yang santun dan bertanggung jawab.',
        likes: 52,
        komentar: 14,
        dilaporkan: false,
        laporan: 0,
        status: 'aktif',
        foto: '',
    },
];

const formatTanggal = () =>
    new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

function StatusBadge({ status }) {
    const styles = {
        aktif: 'bg-green-50 text-green-700',
        disembunyikan: 'bg-amber-50 text-amber-700',
        dihapus: 'bg-red-50 text-red-700',
    };

    const labels = {
        aktif: 'Aktif',
        disembunyikan: 'Disembunyikan',
        dihapus: 'Dihapus',
    };

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles.aktif}`}>
            {labels[status] || status}
        </span>
    );
}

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

export default function MediaSosialAdmin() {
    const [activeTab, setActiveTab] = useState('saya');
    const [postingan, setPostingan] = useState(postinganAwal);

    const [search, setSearch] = useState('');
    const [filterKategori, setFilterKategori] = useState('Semua Kategori');
    const [filterStatus, setFilterStatus] = useState('Semua Status');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        kategori: 'Pendidikan',
        isi: '',
        foto: '',
    });

    const [previewFoto, setPreviewFoto] = useState('');
    const fileInputRef = useRef(null);

    const postinganSaya = postingan.filter(
        (item) => item.peran === 'admin'
    );

    const postinganWarga = postingan.filter(
        (item) => item.peran === 'user'
    );

    const jumlahLaporan = postinganWarga.filter(
        (item) => item.dilaporkan
    ).length;

    const postinganDitampilkan = useMemo(() => {
        let data =
            activeTab === 'saya' ? postinganSaya : postinganWarga;

        if (search.trim()) {
            const keyword = search.toLowerCase();

            data = data.filter(
                (item) =>
                    item.isi.toLowerCase().includes(keyword) ||
                    item.nama.toLowerCase().includes(keyword) ||
                    item.kategori.toLowerCase().includes(keyword)
            );
        }

        if (filterKategori !== 'Semua Kategori') {
            data = data.filter(
                (item) => item.kategori === filterKategori
            );
        }

        if (activeTab === 'moderasi') {
            if (filterStatus === 'Dilaporkan') {
                data = data.filter((item) => item.dilaporkan);
            } else if (filterStatus === 'Aktif') {
                data = data.filter((item) => item.status === 'aktif');
            } else if (filterStatus === 'Disembunyikan') {
                data = data.filter(
                    (item) => item.status === 'disembunyikan'
                );
            }
        }

        return data;
    }, [
        activeTab,
        postingan,
        search,
        filterKategori,
        filterStatus,
    ]);

    const bukaFormTambah = () => {
        setEditingId(null);
        setForm({
            kategori: 'Pendidikan',
            isi: '',
            foto: '',
        });
        setPreviewFoto('');
        setShowForm(true);
    };

    const bukaFormEdit = (item) => {
        setEditingId(item.id);
        setForm({
            kategori: item.kategori,
            isi: item.isi,
            foto: item.foto || '',
        });
        setPreviewFoto(item.foto || '');
        setShowForm(true);
    };

    const tutupForm = () => {
        setShowForm(false);
        setEditingId(null);
        setPreviewFoto('');
    };

    const handleFoto = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('File harus berupa gambar.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Ukuran foto maksimal 5 MB.');
            event.target.value = '';
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            const result = reader.result;
            setPreviewFoto(result);
            setForm((prev) => ({
                ...prev,
                foto: result,
            }));
        };

        reader.readAsDataURL(file);
    };

    const simpanPostingan = (event) => {
        event.preventDefault();

        if (!form.isi.trim()) {
            alert('Isi postingan tidak boleh kosong.');
            return;
        }

        if (editingId) {
            setPostingan((prev) =>
                prev.map((item) =>
                    item.id === editingId
                        ? {
                              ...item,
                              kategori: form.kategori,
                              isi: form.isi.trim(),
                              foto: form.foto,
                          }
                        : item
                )
            );
        } else {
            const postinganBaru = {
                id: Date.now(),
                nama: 'Admin SIKAP',
                peran: 'admin',
                kategori: form.kategori,
                waktu: 'Baru saja',
                isi: form.isi.trim(),
                likes: 0,
                komentar: 0,
                dilaporkan: false,
                laporan: 0,
                status: 'aktif',
                foto: form.foto,
            };

            setPostingan((prev) => [
                postinganBaru,
                ...prev,
            ]);
        }

        tutupForm();
    };

    const hapusPostinganSaya = (id) => {
        const yakin = window.confirm(
            'Yakin ingin menghapus postingan ini?'
        );

        if (!yakin) return;

        setPostingan((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const ubahStatusModerasi = (id, status) => {
        setPostingan((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status }
                    : item
            )
        );
    };

    const hapusPostinganWarga = (id) => {
        const yakin = window.confirm(
            'Yakin ingin menghapus postingan warga ini?'
        );

        if (!yakin) return;

        setPostingan((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status: 'dihapus' }
                    : item
            )
        );
    };

    const tandaiLaporanSelesai = (id) => {
        setPostingan((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          dilaporkan: false,
                          laporan: 0,
                      }
                    : item
            )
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
                            Buat informasi publik dan kelola diskusi warga.
                        </p>
                    </div>

                    <button
                        onClick={bukaFormTambah}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        <Plus size={18} />
                        Buat Postingan
                    </button>
                </div>

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={FileText}
                        label="Total Postingan"
                        value={postingan.length}
                        color="bg-blue-50 text-blue-600"
                    />

                    <StatCard
                        icon={Megaphone}
                        label="Postingan Admin"
                        value={postinganSaya.length}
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
                        value={jumlahLaporan}
                        color="bg-red-50 text-red-600"
                    />
                </div>

                {/* TAB */}
                <div className="flex flex-wrap gap-2 border-b border-gray-200">
                    <button
                        onClick={() => {
                            setActiveTab('saya');
                            setSearch('');
                            setFilterKategori('Semua Kategori');
                            setFilterStatus('Semua Status');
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
                            setFilterKategori('Semua Kategori');
                            setFilterStatus('Semua Status');
                        }}
                        className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                            activeTab === 'moderasi'
                                ? 'border-blue-700 text-blue-700'
                                : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        <Users size={17} />
                        Moderasi Postingan
                        {jumlahLaporan > 0 && (
                            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-600">
                                {jumlahLaporan}
                            </span>
                        )}
                    </button>
                </div>

                {/* FILTER */}
                <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari postingan, nama, atau kategori..."
                            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500"
                        />
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <select
                            value={filterKategori}
                            onChange={(e) =>
                                setFilterKategori(e.target.value)
                            }
                            className="rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                        >
                            <option>Semua Kategori</option>
                            {kategoriList.map((kategori) => (
                                <option key={kategori} value={kategori}>
                                    {kategori}
                                </option>
                            ))}
                            {activeTab === 'moderasi' && (
                                <option value="Informasi Umum">
                                    Informasi Umum
                                </option>
                            )}
                        </select>

                        {activeTab === 'moderasi' && (
                            <select
                                value={filterStatus}
                                onChange={(e) =>
                                    setFilterStatus(e.target.value)
                                }
                                className="rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                            >
                                <option>Semua Status</option>
                                <option>Dilaporkan</option>
                                <option>Aktif</option>
                                <option>Disembunyikan</option>
                            </select>
                        )}
                    </div>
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

                    {postinganDitampilkan.length === 0 ? (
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
                                    ? 'Mulai buat postingan informasi untuk warga.'
                                    : 'Tidak ada postingan yang sesuai dengan filter.'}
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
                        postinganDitampilkan.map((item) => (
                            <article
                                key={item.id}
                                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                            >
                                <div className="p-5">
                                    {/* IDENTITAS */}
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                                {item.nama.charAt(0)}
                                            </div>

                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h4 className="font-semibold text-gray-800">
                                                        {item.nama}
                                                    </h4>

                                                    {item.peran === 'admin' && (
                                                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                                                            Admin
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mt-0.5 text-xs text-gray-400">
                                                    {item.waktu}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                {item.kategori}
                                            </span>

                                            {activeTab === 'moderasi' && (
                                                <StatusBadge status={item.status} />
                                            )}
                                        </div>
                                    </div>

                                    {/* ISI */}
                                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-700">
                                        {item.isi}
                                    </p>

                                    {item.foto && (
                                        <img
                                            src={item.foto}
                                            alt="Lampiran postingan"
                                            className="mt-4 max-h-80 w-full rounded-lg object-cover"
                                        />
                                    )}

                                    {/* INTERAKSI */}
                                    <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-gray-100 pt-4 text-sm text-gray-500">
                                        <span className="inline-flex items-center gap-2">
                                            <Heart size={17} />
                                            {item.likes} Suka
                                        </span>

                                        <span className="inline-flex items-center gap-2">
                                            <MessageCircle size={17} />
                                            {item.komentar} Komentar
                                        </span>

                                        {activeTab === 'moderasi' &&
                                            item.dilaporkan && (
                                                <span className="inline-flex items-center gap-2 font-semibold text-red-600">
                                                    <Flag size={16} />
                                                    {item.laporan} Laporan
                                                </span>
                                            )}
                                    </div>

                                    {/* AKSI ADMIN */}
                                    <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                                        {activeTab === 'saya' ? (
                                            <>
                                                <button
                                                    onClick={() =>
                                                        bukaFormEdit(item)
                                                    }
                                                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                                                >
                                                    <Pencil size={15} />
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        hapusPostinganSaya(item.id)
                                                    }
                                                    className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 size={15} />
                                                    Hapus
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                {item.dilaporkan && (
                                                    <button
                                                        onClick={() =>
                                                            tandaiLaporanSelesai(
                                                                item.id
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                                                    >
                                                        <CheckCircle2 size={15} />
                                                        Selesaikan Laporan
                                                    </button>
                                                )}

                                                {item.status === 'aktif' ? (
                                                    <button
                                                        onClick={() =>
                                                            ubahStatusModerasi(
                                                                item.id,
                                                                'disembunyikan'
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-lg border border-amber-200 px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                                                    >
                                                        <EyeOff size={15} />
                                                        Sembunyikan
                                                    </button>
                                                ) : item.status === 'disembunyikan' ? (
                                                    <button
                                                        onClick={() =>
                                                            ubahStatusModerasi(
                                                                item.id,
                                                                'aktif'
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                                                    >
                                                        <Eye size={15} />
                                                        Pulihkan
                                                    </button>
                                                ) : null}

                                                {item.status !== 'dihapus' && (
                                                    <button
                                                        onClick={() =>
                                                            hapusPostinganWarga(
                                                                item.id
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                                                    >
                                                        <Trash2 size={15} />
                                                        Hapus
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>

                {/* FORM POSTINGAN */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
                            <div className="flex items-center justify-between border-b border-gray-100 p-5">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        {editingId
                                            ? 'Edit Postingan'
                                            : 'Buat Postingan Baru'}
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
                                        Kategori Postingan
                                    </label>

                                    <select
                                        value={form.kategori}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                kategori: e.target.value,
                                            }))
                                        }
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    >
                                        {kategoriList.map((kategori) => (
                                            <option
                                                key={kategori}
                                                value={kategori}
                                            >
                                                {kategori}
                                            </option>
                                        ))}
                                        <option value="Informasi Umum">
                                            Informasi Umum
                                        </option>
                                    </select>
                                </div>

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
                                        placeholder="Tuliskan informasi atau pesan yang ingin disampaikan kepada warga..."
                                        className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.isi.length} karakter
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Lampiran Foto
                                    </label>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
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
                                                        foto: '',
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
                                                Format gambar, maksimal 5 MB
                                            </span>
                                        </button>
                                    )}
                                </div>

                                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={tutupForm}
                                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                                    >
                                        <Send size={16} />
                                        {editingId
                                            ? 'Simpan Perubahan'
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
