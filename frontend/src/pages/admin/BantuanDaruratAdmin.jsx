
import { useMemo, useState } from 'react';
import {
    LifeBuoy,
    Phone,
    MapPin,
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Shield,
    HeartPulse,
    Scale,
    Building2,
    Ambulance,
    Save,
    Eye,
    EyeOff,
    PhoneCall,
    Navigation,
    ClipboardList,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const kontakAwal = [
    {
        id: 1,
        nama: 'Layanan Kepolisian',
        kategori: 'Keamanan',
        nomor: '110',
        deskripsi: 'Layanan kepolisian untuk pelaporan keadaan darurat.',
        status: 'aktif',
    },
    {
        id: 2,
        nama: 'Layanan Medis / Ambulans',
        kategori: 'Kesehatan',
        nomor: '119',
        deskripsi: 'Layanan kegawatdaruratan medis.',
        status: 'aktif',
    },
    {
        id: 3,
        nama: 'Pemadam Kebakaran',
        kategori: 'Pemadam Kebakaran',
        nomor: '113',
        deskripsi: 'Layanan penanganan kebakaran.',
        status: 'aktif',
    },
    {
        id: 4,
        nama: 'Bantuan Hukum',
        kategori: 'Hukum',
        nomor: '0210000000',
        deskripsi: 'Contoh nomor kontak bantuan hukum. Ganti dengan nomor resmi.',
        status: 'nonaktif',
    },
];

const lokasiAwal = [
    {
        id: 1,
        nama: 'Rumah Sakit Contoh',
        kategori: 'Kesehatan',
        alamat: 'Alamat contoh, Depok',
        telepon: '0210000001',
        deskripsi: 'Contoh titik layanan kesehatan.',
        status: 'aktif',
    },
    {
        id: 2,
        nama: 'Posko Bantuan Hukum Contoh',
        kategori: 'Hukum',
        alamat: 'Alamat contoh, Bogor',
        telepon: '0210000002',
        deskripsi: 'Contoh lokasi layanan konsultasi hukum.',
        status: 'aktif',
    },
    {
        id: 3,
        nama: 'Posko Keamanan Contoh',
        kategori: 'Keamanan',
        alamat: 'Alamat contoh, Cibinong',
        telepon: '0210000003',
        deskripsi: 'Contoh lokasi layanan keamanan.',
        status: 'nonaktif',
    },
];

const kategoriKontak = [
    'Kesehatan',
    'Keamanan',
    'Pemadam Kebakaran',
    'Hukum',
    'Lainnya',
];

const kategoriLokasi = [
    'Kesehatan',
    'Hukum',
    'Keamanan',
    'Evakuasi',
    'Lainnya',
];

const kontakFormAwal = {
    nama: '',
    kategori: 'Kesehatan',
    nomor: '',
    deskripsi: '',
    status: 'aktif',
};

const lokasiFormAwal = {
    nama: '',
    kategori: 'Kesehatan',
    alamat: '',
    telepon: '',
    deskripsi: '',
    status: 'aktif',
};

function StatusBadge({ status }) {
    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                status === 'aktif'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-gray-100 text-gray-600'
            }`}
        >
            {status === 'aktif' ? 'Aktif' : 'Nonaktif'}
        </span>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    return (
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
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

function getKategoriIcon(kategori) {
    const icons = {
        Kesehatan: HeartPulse,
        Hukum: Scale,
        Keamanan: Shield,
        Evakuasi: Navigation,
        'Pemadam Kebakaran': Ambulance,
        Lainnya: Building2,
    };

    return icons[kategori] || Building2;
}

export default function BantuanDaruratAdmin() {
    const [activeTab, setActiveTab] = useState('kontak');

    const [kontak, setKontak] = useState(kontakAwal);
    const [lokasi, setLokasi] = useState(lokasiAwal);

    const [search, setSearch] = useState('');
    const [filterKategori, setFilterKategori] = useState('semua');
    const [filterStatus, setFilterStatus] = useState('semua');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formKontak, setFormKontak] = useState(kontakFormAwal);
    const [formLokasi, setFormLokasi] = useState(lokasiFormAwal);

    const [detailItem, setDetailItem] = useState(null);

    const totalKontakAktif = kontak.filter(
        (item) => item.status === 'aktif'
    ).length;

    const totalLokasiAktif = lokasi.filter(
        (item) => item.status === 'aktif'
    ).length;

    const totalInformasi =
        kontak.length + lokasi.length;

    const dataDitampilkan = useMemo(() => {
        const data = activeTab === 'kontak' ? kontak : lokasi;

        return data.filter((item) => {
            const cocokSearch =
                item.nama.toLowerCase().includes(search.toLowerCase()) ||
                item.kategori.toLowerCase().includes(search.toLowerCase()) ||
                (item.nomor || item.alamat || '')
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const cocokKategori =
                filterKategori === 'semua' ||
                item.kategori === filterKategori;

            const cocokStatus =
                filterStatus === 'semua' ||
                item.status === filterStatus;

            return cocokSearch && cocokKategori && cocokStatus;
        });
    }, [
        activeTab,
        kontak,
        lokasi,
        search,
        filterKategori,
        filterStatus,
    ]);

    const gantiTab = (tab) => {
        setActiveTab(tab);
        setSearch('');
        setFilterKategori('semua');
        setFilterStatus('semua');
        setDetailItem(null);
        setShowForm(false);
    };

    const bukaTambah = () => {
        setEditingId(null);

        if (activeTab === 'kontak') {
            setFormKontak(kontakFormAwal);
        } else {
            setFormLokasi(lokasiFormAwal);
        }

        setShowForm(true);
    };

    const bukaEdit = (item) => {
        setEditingId(item.id);

        if (activeTab === 'kontak') {
            setFormKontak({
                nama: item.nama,
                kategori: item.kategori,
                nomor: item.nomor,
                deskripsi: item.deskripsi,
                status: item.status,
            });
        } else {
            setFormLokasi({
                nama: item.nama,
                kategori: item.kategori,
                alamat: item.alamat,
                telepon: item.telepon,
                deskripsi: item.deskripsi,
                status: item.status,
            });
        }

        setShowForm(true);
    };

    const simpanKontak = (event) => {
        event.preventDefault();

        if (
            !formKontak.nama.trim() ||
            !formKontak.nomor.trim()
        ) {
            alert('Nama layanan dan nomor telepon wajib diisi.');
            return;
        }

        if (editingId) {
            setKontak((prev) =>
                prev.map((item) =>
                    item.id === editingId
                        ? { ...item, ...formKontak }
                        : item
                )
            );

            setDetailItem(null);
        } else {
            setKontak((prev) => [
                {
                    id: Date.now(),
                    ...formKontak,
                },
                ...prev,
            ]);
        }

        setShowForm(false);
        setEditingId(null);
    };

    const simpanLokasi = (event) => {
        event.preventDefault();

        if (
            !formLokasi.nama.trim() ||
            !formLokasi.alamat.trim()
        ) {
            alert('Nama lokasi dan alamat wajib diisi.');
            return;
        }

        if (editingId) {
            setLokasi((prev) =>
                prev.map((item) =>
                    item.id === editingId
                        ? { ...item, ...formLokasi }
                        : item
                )
            );

            setDetailItem(null);
        } else {
            setLokasi((prev) => [
                {
                    id: Date.now(),
                    ...formLokasi,
                },
                ...prev,
            ]);
        }

        setShowForm(false);
        setEditingId(null);
    };

    const hapusItem = (id) => {
        const jenis =
            activeTab === 'kontak'
                ? 'kontak darurat'
                : 'lokasi bantuan';

        const yakin = window.confirm(
            `Yakin ingin menghapus ${jenis} ini?`
        );

        if (!yakin) return;

        if (activeTab === 'kontak') {
            setKontak((prev) =>
                prev.filter((item) => item.id !== id)
            );
        } else {
            setLokasi((prev) =>
                prev.filter((item) => item.id !== id)
            );
        }

        setDetailItem(null);
    };

    const toggleStatus = (id) => {
        const setter =
            activeTab === 'kontak'
                ? setKontak
                : setLokasi;

        setter((prev) =>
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

        setDetailItem((prev) =>
            prev?.id === id
                ? {
                      ...prev,
                      status:
                          prev.status === 'aktif'
                              ? 'nonaktif'
                              : 'aktif',
                  }
                : prev
        );
    };

    const kategoriFilter =
        activeTab === 'kontak'
            ? kategoriKontak
            : kategoriLokasi;

    return (
        <DashboardLayout
            title="Bantuan Darurat"
            subtitle="Kelola kontak dan lokasi layanan bantuan"
        >
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Manajemen Bantuan Darurat
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Kelola informasi layanan yang dapat diakses masyarakat.
                        </p>
                    </div>

                    <button
                        onClick={bukaTambah}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        <Plus size={18} />
                        {activeTab === 'kontak'
                            ? 'Tambah Kontak'
                            : 'Tambah Lokasi'}
                    </button>
                </div>

                {/* PERINGATAN DATA */}
                <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <Shield
                        size={21}
                        className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <div>
                        <h4 className="text-sm font-semibold text-amber-800">
                            Periksa informasi sebelum dipublikasikan
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-amber-700">
                            Pastikan nomor telepon, alamat, dan status layanan
                            sudah diverifikasi dari sumber resmi. Data contoh
                            pada halaman ini bukan direktori layanan terverifikasi.
                        </p>
                    </div>
                </div>

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={ClipboardList}
                        label="Total Informasi"
                        value={totalInformasi}
                        color="bg-blue-50 text-blue-600"
                    />

                    <StatCard
                        icon={Phone}
                        label="Kontak Darurat"
                        value={kontak.length}
                        color="bg-orange-50 text-orange-600"
                    />

                    <StatCard
                        icon={MapPin}
                        label="Lokasi Bantuan"
                        value={lokasi.length}
                        color="bg-purple-50 text-purple-600"
                    />

                    <StatCard
                        icon={Eye}
                        label="Informasi Aktif"
                        value={totalKontakAktif + totalLokasiAktif}
                        color="bg-green-50 text-green-600"
                    />
                </div>

                {/* TAB */}
                <div className="flex flex-wrap gap-2 border-b border-gray-200">
                    <button
                        onClick={() => gantiTab('kontak')}
                        className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                            activeTab === 'kontak'
                                ? 'border-blue-700 text-blue-700'
                                : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        <Phone size={17} />
                        Kontak Darurat
                    </button>

                    <button
                        onClick={() => gantiTab('lokasi')}
                        className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                            activeTab === 'lokasi'
                                ? 'border-blue-700 text-blue-700'
                                : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        <MapPin size={17} />
                        Lokasi Bantuan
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
                            placeholder="Cari nama, kategori, nomor, atau alamat..."
                            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    <select
                        value={filterKategori}
                        onChange={(e) =>
                            setFilterKategori(e.target.value)
                        }
                        className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="semua">Semua Kategori</option>
                        {kategoriFilter.map((kategori) => (
                            <option key={kategori} value={kategori}>
                                {kategori}
                            </option>
                        ))}
                    </select>

                    <select
                        value={filterStatus}
                        onChange={(e) =>
                            setFilterStatus(e.target.value)
                        }
                        className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="semua">Semua Status</option>
                        <option value="aktif">Aktif</option>
                        <option value="nonaktif">Nonaktif</option>
                    </select>
                </div>

                {/* DAFTAR DATA */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-800">
                            {activeTab === 'kontak'
                                ? 'Daftar Kontak Darurat'
                                : 'Daftar Lokasi Bantuan'}
                        </h3>

                        <span className="text-sm text-gray-500">
                            {dataDitampilkan.length} data
                        </span>
                    </div>

                    {dataDitampilkan.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
                            <LifeBuoy
                                size={38}
                                className="mx-auto text-gray-300"
                            />

                            <h3 className="mt-3 font-semibold text-gray-700">
                                Data tidak ditemukan
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Coba ubah kata kunci atau filter pencarian.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                            {dataDitampilkan.map((item) => {
                                const Icon = getKategoriIcon(item.kategori);

                                return (
                                    <article
                                        key={item.id}
                                        className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                                                    <Icon size={23} />
                                                </div>

                                                <div>
                                                    <h4 className="font-bold text-gray-800">
                                                        {item.nama}
                                                    </h4>
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {item.kategori}
                                                    </p>
                                                </div>
                                            </div>

                                            <StatusBadge status={item.status} />
                                        </div>

                                        <div className="mt-5 space-y-3">
                                            {activeTab === 'kontak' ? (
                                                <div className="flex items-center gap-2 text-sm text-gray-700">
                                                    <PhoneCall
                                                        size={17}
                                                        className="text-blue-600"
                                                    />
                                                    <span className="font-semibold">
                                                        {item.nomor}
                                                    </span>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="flex items-start gap-2 text-sm text-gray-600">
                                                        <MapPin
                                                            size={17}
                                                            className="mt-0.5 shrink-0 text-blue-600"
                                                        />
                                                        {item.alamat}
                                                    </div>

                                                    {item.telepon && (
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Phone
                                                                size={16}
                                                                className="text-blue-600"
                                                            />
                                                            {item.telepon}
                                                        </div>
                                                    )}
                                                </>
                                            )}

                                            <p className="text-sm leading-6 text-gray-500">
                                                {item.deskripsi}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">
                                            <button
                                                onClick={() =>
                                                    setDetailItem(item)
                                                }
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                                            >
                                                <Eye size={16} />
                                                Detail
                                            </button>

                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    onClick={() =>
                                                        toggleStatus(item.id)
                                                    }
                                                    title={
                                                        item.status === 'aktif'
                                                            ? 'Nonaktifkan'
                                                            : 'Aktifkan'
                                                    }
                                                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                >
                                                    {item.status === 'aktif' ? (
                                                        <EyeOff size={17} />
                                                    ) : (
                                                        <Eye size={17} />
                                                    )}
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        bukaEdit(item)
                                                    }
                                                    title="Edit"
                                                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        hapusItem(item.id)
                                                    }
                                                    title="Hapus"
                                                    className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* FORM TAMBAH / EDIT */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                            <div className="flex items-center justify-between border-b border-gray-100 p-5">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        {editingId ? 'Edit' : 'Tambah'}{' '}
                                        {activeTab === 'kontak'
                                            ? 'Kontak Darurat'
                                            : 'Lokasi Bantuan'}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Lengkapi informasi layanan.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {activeTab === 'kontak' ? (
                                <form
                                    onSubmit={simpanKontak}
                                    className="space-y-5 p-5"
                                >
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Nama Layanan *
                                        </label>

                                        <input
                                            required
                                            value={formKontak.nama}
                                            onChange={(e) =>
                                                setFormKontak({
                                                    ...formKontak,
                                                    nama: e.target.value,
                                                })
                                            }
                                            placeholder="Contoh: Layanan Ambulans"
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Kategori *
                                        </label>

                                        <select
                                            value={formKontak.kategori}
                                            onChange={(e) =>
                                                setFormKontak({
                                                    ...formKontak,
                                                    kategori: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            {kategoriKontak.map((kategori) => (
                                                <option
                                                    key={kategori}
                                                    value={kategori}
                                                >
                                                    {kategori}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Nomor Telepon *
                                        </label>

                                        <input
                                            required
                                            type="tel"
                                            value={formKontak.nomor}
                                            onChange={(e) =>
                                                setFormKontak({
                                                    ...formKontak,
                                                    nomor: e.target.value,
                                                })
                                            }
                                            placeholder="Masukkan nomor layanan"
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Deskripsi
                                        </label>

                                        <textarea
                                            rows={3}
                                            value={formKontak.deskripsi}
                                            onChange={(e) =>
                                                setFormKontak({
                                                    ...formKontak,
                                                    deskripsi: e.target.value,
                                                })
                                            }
                                            placeholder="Keterangan layanan..."
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Status
                                        </label>

                                        <select
                                            value={formKontak.status}
                                            onChange={(e) =>
                                                setFormKontak({
                                                    ...formKontak,
                                                    status: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="aktif">Aktif</option>
                                            <option value="nonaktif">Nonaktif</option>
                                        </select>
                                    </div>

                                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                        <button
                                            type="button"
                                            onClick={() => setShowForm(false)}
                                            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600"
                                        >
                                            Batal
                                        </button>

                                        <button
                                            type="submit"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                                        >
                                            <Save size={17} />
                                            Simpan Kontak
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <form
                                    onSubmit={simpanLokasi}
                                    className="space-y-5 p-5"
                                >
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Nama Lokasi *
                                        </label>

                                        <input
                                            required
                                            value={formLokasi.nama}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    nama: e.target.value,
                                                })
                                            }
                                            placeholder="Nama rumah sakit, posko, atau lokasi bantuan"
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Kategori *
                                        </label>

                                        <select
                                            value={formLokasi.kategori}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    kategori: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            {kategoriLokasi.map((kategori) => (
                                                <option
                                                    key={kategori}
                                                    value={kategori}
                                                >
                                                    {kategori}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Alamat Lengkap *
                                        </label>

                                        <textarea
                                            required
                                            rows={2}
                                            value={formLokasi.alamat}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    alamat: e.target.value,
                                                })
                                            }
                                            placeholder="Masukkan alamat lengkap lokasi..."
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Nomor Telepon
                                        </label>

                                        <input
                                            type="tel"
                                            value={formLokasi.telepon}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    telepon: e.target.value,
                                                })
                                            }
                                            placeholder="Nomor kontak lokasi (opsional)"
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Deskripsi
                                        </label>

                                        <textarea
                                            rows={3}
                                            value={formLokasi.deskripsi}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    deskripsi: e.target.value,
                                                })
                                            }
                                            placeholder="Informasi tambahan lokasi bantuan..."
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Status
                                        </label>

                                        <select
                                            value={formLokasi.status}
                                            onChange={(e) =>
                                                setFormLokasi({
                                                    ...formLokasi,
                                                    status: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="aktif">Aktif</option>
                                            <option value="nonaktif">Nonaktif</option>
                                        </select>
                                    </div>

                                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                        <button
                                            type="button"
                                            onClick={() => setShowForm(false)}
                                            className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600"
                                        >
                                            Batal
                                        </button>

                                        <button
                                            type="submit"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                                        >
                                            <Save size={17} />
                                            Simpan Lokasi
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                )}

                {/* DETAIL */}
                {detailItem && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
                            <div className="flex items-center justify-between border-b border-gray-100 p-5">
                                <h3 className="font-bold text-gray-800">
                                    Detail Informasi
                                </h3>

                                <button
                                    onClick={() => setDetailItem(null)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-4 p-5">
                                <div>
                                    <p className="text-xs text-gray-500">
                                        Nama
                                    </p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {detailItem.nama}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Kategori
                                    </p>
                                    <p className="mt-1 text-sm text-gray-700">
                                        {detailItem.kategori}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        {activeTab === 'kontak'
                                            ? 'Nomor Telepon'
                                            : 'Alamat'}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-700">
                                        {activeTab === 'kontak'
                                            ? detailItem.nomor
                                            : detailItem.alamat}
                                    </p>
                                </div>

                                {activeTab === 'lokasi' && (
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Nomor Telepon
                                        </p>
                                        <p className="mt-1 text-sm text-gray-700">
                                            {detailItem.telepon || '-'}
                                        </p>
                                    </div>
                                )}

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Deskripsi
                                    </p>
                                    <p className="mt-1 text-sm leading-6 text-gray-700">
                                        {detailItem.deskripsi || '-'}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                    <StatusBadge status={detailItem.status} />

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                bukaEdit(detailItem);
                                                setDetailItem(null);
                                            }}
                                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                toggleStatus(detailItem.id)
                                            }
                                            className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                                        >
                                            {detailItem.status === 'aktif'
                                                ? 'Nonaktifkan'
                                                : 'Aktifkan'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
