
import React, { useMemo, useState } from 'react';
import {
    Newspaper,
    FileSignature,
    Vote,
    Plus,
    Search,
    Pencil,
    Trash2,
    Eye,
    X,
    CalendarDays,
    Tag,
    Users,
    CheckCircle2,
    Clock3,
    AlertCircle,
    Filter,
    BarChart3,
    FileText,
    Send,
    Save,
    ChevronLeft,
    ChevronRight,
    Megaphone,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const kategoriBerita = [
    'Pendidikan',
    'Hukum',
    'Lingkungan',
    'Ekonomi',
    'Fasilitas Umum',
];

const beritaAwal = [
    {
        id: 1,
        judul: 'Pemerintah Tingkatkan Kualitas Fasilitas Pendidikan',
        kategori: 'Pendidikan',
        tanggal: '2026-12-01',
        status: 'Terbit',
        penulis: 'Admin SIKAP',
        ringkasan:
            'Program peningkatan fasilitas pendidikan dilakukan untuk mendukung kualitas pembelajaran masyarakat.',
    },
    {
        id: 2,
        judul: 'Sosialisasi Kebijakan Pelayanan Publik',
        kategori: 'Hukum',
        tanggal: '2026-11-28',
        status: 'Terbit',
        penulis: 'Admin SIKAP',
        ringkasan:
            'Masyarakat dapat mengikuti sosialisasi mengenai kebijakan dan pelayanan publik.',
    },
    {
        id: 3,
        judul: 'Program Pengelolaan Lingkungan Berbasis Masyarakat',
        kategori: 'Lingkungan',
        tanggal: '2026-11-25',
        status: 'Draft',
        penulis: 'Admin SIKAP',
        ringkasan:
            'Program kolaborasi warga dalam menjaga kebersihan dan kelestarian lingkungan.',
    },
];

const petisiAwal = [
    {
        id: 1,
        judul: 'Peningkatan Fasilitas Transportasi Umum',
        kategori: 'Fasilitas Umum',
        target: 1000,
        terkumpul: 725,
        status: 'Pengumpulan',
        tanggal: '2026-12-20',
        anonim: true,
    },
    {
        id: 2,
        judul: 'Penyediaan Ruang Terbuka Hijau',
        kategori: 'Lingkungan',
        target: 500,
        terkumpul: 500,
        status: 'Terkirim',
        tanggal: '2026-11-25',
        anonim: true,
    },
    {
        id: 3,
        judul: 'Perbaikan Akses Pendidikan Daerah',
        kategori: 'Pendidikan',
        target: 800,
        terkumpul: 320,
        status: 'Pengumpulan',
        tanggal: '2026-12-15',
        anonim: false,
    },
];

const pollingAwal = [
    {
        id: 1,
        judul: 'Prioritas Pembangunan Fasilitas Publik',
        kategori: 'Fasilitas Umum',
        pilihan: [
            { nama: 'Perbaikan Jalan', suara: 120 },
            { nama: 'Penerangan Jalan', suara: 85 },
            { nama: 'Transportasi Umum', suara: 65 },
        ],
        status: 'Aktif',
        berakhir: '2026-12-15',
    },
    {
        id: 2,
        judul: 'Program Lingkungan yang Dibutuhkan Warga',
        kategori: 'Lingkungan',
        pilihan: [
            { nama: 'Pengelolaan Sampah', suara: 90 },
            { nama: 'Penanaman Pohon', suara: 110 },
        ],
        status: 'Selesai',
        berakhir: '2026-11-25',
    },
];

const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

const formatAngka = (angka) =>
    new Intl.NumberFormat('id-ID').format(angka || 0);

function StatusBadge({ status }) {
    const styles = {
        Terbit: 'bg-emerald-50 text-emerald-700',
        Draft: 'bg-slate-100 text-slate-600',
        Pengumpulan: 'bg-blue-50 text-blue-700',
        Terkirim: 'bg-violet-50 text-violet-700',
        Diterima: 'bg-emerald-50 text-emerald-700',
        Ditolak: 'bg-red-50 text-red-700',
        Aktif: 'bg-emerald-50 text-emerald-700',
        Selesai: 'bg-slate-100 text-slate-600',
    };

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || 'bg-slate-100 text-slate-600'}`}>
            {status}
        </span>
    );
}

function StatCard({ icon: Icon, label, value, color, description }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon size={21} />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
            <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>
    );
}

function Modal({ title, subtitle, onClose, children, wide = false }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className={`max-h-[90vh] w-full ${wide ? 'max-w-2xl' : 'max-w-lg'} overflow-y-auto rounded-2xl bg-white shadow-2xl`}>
                <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-100 bg-white p-5">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

function Field({ label, children, required = false }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {children}
        </div>
    );
}

const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#173F75] focus:ring-2 focus:ring-blue-100';

export default function InformasiAdmin() {
    const [activeTab, setActiveTab] = useState('berita');

    const [berita, setBerita] = useState(beritaAwal);
    const [petisi, setPetisi] = useState(petisiAwal);
    const [polling, setPolling] = useState(pollingAwal);

    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('Semua');
    const [filterKategori, setFilterKategori] = useState('Semua');

    const [modal, setModal] = useState(null);
    const [formError, setFormError] = useState('');

    const [formBerita, setFormBerita] = useState({
        judul: '',
        kategori: 'Pendidikan',
        tanggal: '2026-12-06',
        ringkasan: '',
        status: 'Draft',
    });

    const [formPetisi, setFormPetisi] = useState({
        judul: '',
        kategori: 'Pendidikan',
        target: 500,
        tanggal: '2026-12-20',
        status: 'Pengumpulan',
        anonim: true,
    });

    const [formPolling, setFormPolling] = useState({
        judul: '',
        kategori: 'Pendidikan',
        pilihan: ['', ''],
        berakhir: '2026-12-20',
        status: 'Aktif',
    });

    const statistik = useMemo(() => ({
        berita: berita.length,
        beritaTerbit: berita.filter((item) => item.status === 'Terbit').length,
        petisi: petisi.length,
        totalTandaTangan: petisi.reduce((total, item) => total + item.terkumpul, 0),
        polling: polling.length,
        pollingAktif: polling.filter((item) => item.status === 'Aktif').length,
    }), [berita, petisi, polling]);

    const resetFilter = () => {
        setSearch('');
        setFilterStatus('Semua');
        setFilterKategori('Semua');
    };

    const openCreate = () => {
        setFormError('');

        if (activeTab === 'berita') {
            setFormBerita({
                judul: '',
                kategori: 'Pendidikan',
                tanggal: '2026-12-06',
                ringkasan: '',
                status: 'Draft',
            });
        }

        if (activeTab === 'petisi') {
            setFormPetisi({
                judul: '',
                kategori: 'Pendidikan',
                target: 500,
                tanggal: '2026-12-20',
                status: 'Pengumpulan',
                anonim: true,
            });
        }

        if (activeTab === 'polling') {
            setFormPolling({
                judul: '',
                kategori: 'Pendidikan',
                pilihan: ['', ''],
                berakhir: '2026-12-20',
                status: 'Aktif',
            });
        }

        setModal({ type: activeTab, mode: 'create' });
    };

    const openEdit = (type, item) => {
        setFormError('');

        if (type === 'berita') {
            setFormBerita({
                judul: item.judul,
                kategori: item.kategori,
                tanggal: item.tanggal,
                ringkasan: item.ringkasan,
                status: item.status,
            });
        }

        if (type === 'petisi') {
            setFormPetisi({
                judul: item.judul,
                kategori: item.kategori,
                target: item.target,
                tanggal: item.tanggal,
                status: item.status,
                anonim: item.anonim,
            });
        }

        if (type === 'polling') {
            setFormPolling({
                judul: item.judul,
                kategori: item.kategori,
                pilihan: item.pilihan.map((p) => p.nama),
                berakhir: item.berakhir,
                status: item.status,
            });
        }

        setModal({ type, mode: 'edit', id: item.id });
    };

    const openDetail = (type, item) => {
        setModal({ type, mode: 'detail', item });
    };

    const handleDelete = (type, id) => {
        const confirmed = window.confirm(
            'Yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.'
        );

        if (!confirmed) return;

        if (type === 'berita') {
            setBerita((prev) => prev.filter((item) => item.id !== id));
        }

        if (type === 'petisi') {
            setPetisi((prev) => prev.filter((item) => item.id !== id));
        }

        if (type === 'polling') {
            setPolling((prev) => prev.filter((item) => item.id !== id));
        }
    };

    const saveBerita = (e) => {
        e.preventDefault();
        setFormError('');

        if (!formBerita.judul.trim() || !formBerita.ringkasan.trim()) {
            setFormError('Judul dan ringkasan berita wajib diisi.');
            return;
        }

        if (modal.mode === 'create') {
            setBerita((prev) => [
                {
                    id: Date.now(),
                    ...formBerita,
                    penulis: 'Admin SIKAP',
                },
                ...prev,
            ]);
        } else {
            setBerita((prev) =>
                prev.map((item) =>
                    item.id === modal.id
                        ? { ...item, ...formBerita }
                        : item
                )
            );
        }

        setModal(null);
    };

    const savePetisi = (e) => {
        e.preventDefault();
        setFormError('');

        if (!formPetisi.judul.trim() || Number(formPetisi.target) < 1) {
            setFormError('Judul dan target tanda tangan harus diisi dengan benar.');
            return;
        }

        if (modal.mode === 'create') {
            setPetisi((prev) => [
                {
                    id: Date.now(),
                    ...formPetisi,
                    target: Number(formPetisi.target),
                    terkumpul: 0,
                },
                ...prev,
            ]);
        } else {
            setPetisi((prev) =>
                prev.map((item) =>
                    item.id === modal.id
                        ? {
                            ...item,
                            ...formPetisi,
                            target: Number(formPetisi.target),
                        }
                        : item
                )
            );
        }

        setModal(null);
    };

    const savePolling = (e) => {
        e.preventDefault();
        setFormError('');

        const pilihanValid = formPolling.pilihan
            .map((item) => item.trim())
            .filter(Boolean);

        if (!formPolling.judul.trim() || pilihanValid.length < 2) {
            setFormError('Judul dan minimal dua pilihan polling wajib diisi.');
            return;
        }

        if (modal.mode === 'create') {
            setPolling((prev) => [
                {
                    id: Date.now(),
                    judul: formPolling.judul,
                    kategori: formPolling.kategori,
                    pilihan: pilihanValid.map((nama) => ({
                        nama,
                        suara: 0,
                    })),
                    berakhir: formPolling.berakhir,
                    status: formPolling.status,
                },
                ...prev,
            ]);
        } else {
            setPolling((prev) =>
                prev.map((item) =>
                    item.id === modal.id
                        ? {
                            ...item,
                            judul: formPolling.judul,
                            kategori: formPolling.kategori,
                            pilihan: pilihanValid.map((nama, index) => ({
                                nama,
                                suara: item.pilihan[index]?.suara || 0,
                            })),
                            berakhir: formPolling.berakhir,
                            status: formPolling.status,
                        }
                        : item
                )
            );
        }

        setModal(null);
    };

    const tambahPilihan = () => {
        setFormPolling((prev) => ({
            ...prev,
            pilihan: [...prev.pilihan, ''],
        }));
    };

    const ubahPilihan = (index, value) => {
        setFormPolling((prev) => ({
            ...prev,
            pilihan: prev.pilihan.map((item, i) =>
                i === index ? value : item
            ),
        }));
    };

    const hapusPilihan = (index) => {
        setFormPolling((prev) => ({
            ...prev,
            pilihan: prev.pilihan.filter((_, i) => i !== index),
        }));
    };

    const dataAktif = useMemo(() => {
        let data = [];

        if (activeTab === 'berita') data = berita;
        if (activeTab === 'petisi') data = petisi;
        if (activeTab === 'polling') data = polling;

        return data.filter((item) => {
            const cocokSearch = item.judul
                .toLowerCase()
                .includes(search.toLowerCase());

            const cocokKategori =
                filterKategori === 'Semua' ||
                item.kategori === filterKategori;

            const cocokStatus =
                filterStatus === 'Semua' ||
                item.status === filterStatus;

            return cocokSearch && cocokKategori && cocokStatus;
        });
    }, [
        activeTab,
        berita,
        petisi,
        polling,
        search,
        filterStatus,
        filterKategori,
    ]);

    const tabs = [
        { id: 'berita', label: 'Berita & Informasi', icon: Newspaper },
        { id: 'petisi', label: 'Petisi', icon: FileSignature },
        { id: 'polling', label: 'Polling', icon: Vote },
    ];

    const judulHalaman = {
        berita: 'Daftar Berita & Informasi',
        petisi: 'Daftar Petisi',
        polling: 'Daftar Polling',
    };

    const statusOptions = {
        berita: ['Semua', 'Terbit', 'Draft'],
        petisi: ['Semua', 'Pengumpulan', 'Terkirim', 'Diterima', 'Ditolak'],
        polling: ['Semua', 'Aktif', 'Selesai'],
    };

    const tombolTambah = {
        berita: 'Tambah Berita',
        petisi: 'Buat Petisi',
        polling: 'Buat Polling',
    };

    return (
        <DashboardLayout
            title="Kelola Informasi Resmi"
            subtitle="Kelola berita, petisi, dan polling untuk masyarakat."
        >
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Pusat Pengelolaan Konten
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Atur informasi resmi dan partisipasi masyarakat melalui SIKAP.
                        </p>
                    </div>

                    <button
                        onClick={openCreate}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173F75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#102F59]"
                    >
                        <Plus size={18} />
                        {tombolTambah[activeTab]}
                    </button>
                </div>

                {/* Statistik */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <StatCard
                        icon={Newspaper}
                        label="Total Berita"
                        value={statistik.berita}
                        description={`${statistik.beritaTerbit} berita telah diterbitkan`}
                        color="bg-blue-50 text-blue-700"
                    />
                    <StatCard
                        icon={FileSignature}
                        label="Total Petisi"
                        value={statistik.petisi}
                        description={`${formatAngka(statistik.totalTandaTangan)} tanda tangan terkumpul`}
                        color="bg-orange-50 text-orange-600"
                    />
                    <StatCard
                        icon={Vote}
                        label="Total Polling"
                        value={statistik.polling}
                        description={`${statistik.pollingAktif} polling masih aktif`}
                        color="bg-violet-50 text-violet-700"
                    />
                </div>

                {/* Tabs */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-4 pt-3">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => {
                                        setActiveTab(tab.id);
                                        resetFilter();
                                    }}
                                    className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                                        active
                                            ? 'border-[#173F75] text-[#173F75]'
                                            : 'border-transparent text-slate-500 hover:text-slate-800'
                                    }`}
                                >
                                    <Icon size={17} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="p-4 sm:p-6">
                        {/* Judul dan filter */}
                        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    {judulHalaman[activeTab]}
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    Menampilkan {dataAktif.length} data
                                </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="relative sm:col-span-1">
                                    <Search
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Cari judul..."
                                        className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#173F75]"
                                    />
                                </div>

                                <select
                                    value={filterKategori}
                                    onChange={(e) => setFilterKategori(e.target.value)}
                                    className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#173F75]"
                                >
                                    <option value="Semua">Semua Kategori</option>
                                    {kategoriBerita.map((kategori) => (
                                        <option key={kategori} value={kategori}>
                                            {kategori}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#173F75]"
                                >
                                    {statusOptions[activeTab].map((status) => (
                                        <option key={status} value={status}>
                                            {status === 'Semua' ? 'Semua Status' : status}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Tabel Berita */}
                        {activeTab === 'berita' && (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left">
                                    <thead>
                                        <tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                                            <th className="px-4 py-4 font-semibold">Informasi</th>
                                            <th className="px-4 py-4 font-semibold">Kategori</th>
                                            <th className="px-4 py-4 font-semibold">Tanggal</th>
                                            <th className="px-4 py-4 font-semibold">Status</th>
                                            <th className="px-4 py-4 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataAktif.map((item) => (
                                            <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                                                <td className="px-4 py-4">
                                                    <p className="max-w-sm text-sm font-semibold text-slate-800">
                                                        {item.judul}
                                                    </p>
                                                    <p className="mt-1 max-w-sm truncate text-xs text-slate-400">
                                                        {item.ringkasan}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-4 text-sm text-slate-600">
                                                    {item.kategori}
                                                </td>
                                                <td className="px-4 py-4 text-sm text-slate-500">
                                                    {formatTanggal(item.tanggal)}
                                                </td>
                                                <td className="px-4 py-4">
                                                    <StatusBadge status={item.status} />
                                                </td>
                                                <td className="px-4 py-4">
                                                    <div className="flex justify-end gap-1">
                                                        <button onClick={() => openDetail('berita', item)} title="Detail" className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700">
                                                            <Eye size={17} />
                                                        </button>
                                                        <button onClick={() => openEdit('berita', item)} title="Edit" className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700">
                                                            <Pencil size={17} />
                                                        </button>
                                                        <button onClick={() => handleDelete('berita', item.id)} title="Hapus" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600">
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {dataAktif.length === 0 && <EmptyState />}
                            </div>
                        )}

                        {/* Tabel Petisi */}
                        {activeTab === 'petisi' && (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left">
                                    <thead>
                                        <tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                                            <th className="px-4 py-4 font-semibold">Judul Petisi</th>
                                            <th className="px-4 py-4 font-semibold">Tanda Tangan</th>
                                            <th className="px-4 py-4 font-semibold">Batas Waktu</th>
                                            <th className="px-4 py-4 font-semibold">Status</th>
                                            <th className="px-4 py-4 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataAktif.map((item) => {
                                            const progress = Math.min(
                                                100,
                                                Math.round((item.terkumpul / item.target) * 100)
                                            );

                                            return (
                                                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                                                    <td className="px-4 py-4">
                                                        <p className="max-w-xs text-sm font-semibold text-slate-800">
                                                            {item.judul}
                                                        </p>
                                                        <p className="mt-1 text-xs text-slate-400">
                                                            {item.kategori}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="w-40">
                                                            <div className="mb-2 flex justify-between text-xs">
                                                                <span className="font-semibold text-slate-700">
                                                                    {formatAngka(item.terkumpul)}
                                                                </span>
                                                                <span className="text-slate-400">
                                                                    {formatAngka(item.target)}
                                                                </span>
                                                            </div>
                                                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                                                <div
                                                                    className="h-full rounded-full bg-[#173F75]"
                                                                    style={{ width: `${progress}%` }}
                                                                />
                                                            </div>
                                                            <p className="mt-1 text-xs text-slate-400">
                                                                {progress}% tercapai
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 text-sm text-slate-500">
                                                        {formatTanggal(item.tanggal)}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <StatusBadge status={item.status} />
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="flex justify-end gap-1">
                                                            <button onClick={() => openDetail('petisi', item)} title="Detail" className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700">
                                                                <Eye size={17} />
                                                            </button>
                                                            <button onClick={() => openEdit('petisi', item)} title="Edit" className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700">
                                                                <Pencil size={17} />
                                                            </button>
                                                            <button onClick={() => handleDelete('petisi', item.id)} title="Hapus" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600">
                                                                <Trash2 size={17} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                {dataAktif.length === 0 && <EmptyState />}
                            </div>
                        )}

                        {/* Tabel Polling */}
                        {activeTab === 'polling' && (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left">
                                    <thead>
                                        <tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                                            <th className="px-4 py-4 font-semibold">Polling</th>
                                            <th className="px-4 py-4 font-semibold">Total Suara</th>
                                            <th className="px-4 py-4 font-semibold">Berakhir</th>
                                            <th className="px-4 py-4 font-semibold">Status</th>
                                            <th className="px-4 py-4 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataAktif.map((item) => {
                                            const totalSuara = item.pilihan.reduce(
                                                (total, p) => total + p.suara,
                                                0
                                            );

                                            return (
                                                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                                                    <td className="px-4 py-4">
                                                        <p className="max-w-xs text-sm font-semibold text-slate-800">
                                                            {item.judul}
                                                        </p>
                                                        <p className="mt-1 text-xs text-slate-400">
                                                            {item.kategori}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4 text-sm font-semibold text-slate-700">
                                                        {formatAngka(totalSuara)} suara
                                                    </td>
                                                    <td className="px-4 py-4 text-sm text-slate-500">
                                                        {formatTanggal(item.berakhir)}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <StatusBadge status={item.status} />
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="flex justify-end gap-1">
                                                            <button onClick={() => openDetail('polling', item)} title="Hasil polling" className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700">
                                                                <BarChart3 size={17} />
                                                            </button>
                                                            <button onClick={() => openEdit('polling', item)} title="Edit" className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700">
                                                                <Pencil size={17} />
                                                            </button>
                                                            <button onClick={() => handleDelete('polling', item.id)} title="Hapus" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600">
                                                                <Trash2 size={17} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                                {dataAktif.length === 0 && <EmptyState />}
                            </div>
                        )}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                            <p className="text-xs text-slate-400">
                                Data ditampilkan berdasarkan filter yang dipilih.
                            </p>
                            <button
                                onClick={resetFilter}
                                className="text-xs font-semibold text-[#173F75] hover:underline"
                            >
                                Reset filter
                            </button>
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <AlertCircle className="shrink-0 text-[#173F75]" size={20} />
                    <div>
                        <p className="text-sm font-semibold text-[#173F75]">
                            Informasi pengelolaan konten
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            Halaman ini masih menggunakan data contoh. Perubahan data hanya
                            berlaku selama halaman aplikasi berjalan dan belum tersimpan ke
                            database Laravel.
                        </p>
                    </div>
                </div>
            </div>

            {/* MODAL BERITA */}
            {modal?.type === 'berita' && modal.mode !== 'detail' && (
                <Modal
                    title={modal.mode === 'create' ? 'Tambah Berita' : 'Edit Berita'}
                    subtitle="Lengkapi informasi berita resmi yang akan dikelola."
                    onClose={() => setModal(null)}
                    wide
                >
                    <form onSubmit={saveBerita} className="space-y-4">
                        <Field label="Judul Berita" required>
                            <input
                                className={inputClass}
                                value={formBerita.judul}
                                onChange={(e) => setFormBerita({ ...formBerita, judul: e.target.value })}
                                placeholder="Masukkan judul berita"
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Kategori" required>
                                <select
                                    className={inputClass}
                                    value={formBerita.kategori}
                                    onChange={(e) => setFormBerita({ ...formBerita, kategori: e.target.value })}
                                >
                                    {kategoriBerita.map((kategori) => (
                                        <option key={kategori}>{kategori}</option>
                                    ))}
                                </select>
                            </Field>

                            <Field label="Tanggal Publikasi" required>
                                <input
                                    type="date"
                                    className={inputClass}
                                    value={formBerita.tanggal}
                                    onChange={(e) => setFormBerita({ ...formBerita, tanggal: e.target.value })}
                                />
                            </Field>
                        </div>

                        <Field label="Ringkasan Berita" required>
                            <textarea
                                rows={5}
                                className={inputClass}
                                value={formBerita.ringkasan}
                                onChange={(e) => setFormBerita({ ...formBerita, ringkasan: e.target.value })}
                                placeholder="Tuliskan ringkasan berita..."
                            />
                        </Field>

                        <Field label="Status Publikasi">
                            <select
                                className={inputClass}
                                value={formBerita.status}
                                onChange={(e) => setFormBerita({ ...formBerita, status: e.target.value })}
                            >
                                <option value="Draft">Draft</option>
                                <option value="Terbit">Terbit</option>
                            </select>
                        </Field>

                        {formError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{formError}</p>}

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                            <button type="button" onClick={() => setModal(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">
                                Batal
                            </button>
                            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-2.5 text-sm font-semibold text-white">
                                <Save size={16} />
                                Simpan Berita
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* MODAL PETISI */}
            {modal?.type === 'petisi' && modal.mode !== 'detail' && (
                <Modal
                    title={modal.mode === 'create' ? 'Buat Petisi' : 'Edit Petisi'}
                    subtitle="Atur informasi dan target partisipasi petisi."
                    onClose={() => setModal(null)}
                >
                    <form onSubmit={savePetisi} className="space-y-4">
                        <Field label="Judul Petisi" required>
                            <input
                                className={inputClass}
                                value={formPetisi.judul}
                                onChange={(e) => setFormPetisi({ ...formPetisi, judul: e.target.value })}
                                placeholder="Masukkan judul petisi"
                            />
                        </Field>

                        <Field label="Kategori">
                            <select
                                className={inputClass}
                                value={formPetisi.kategori}
                                onChange={(e) => setFormPetisi({ ...formPetisi, kategori: e.target.value })}
                            >
                                {kategoriBerita.map((kategori) => (
                                    <option key={kategori}>{kategori}</option>
                                ))}
                            </select>
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Target Tanda Tangan" required>
                                <input
                                    type="number"
                                    min="1"
                                    className={inputClass}
                                    value={formPetisi.target}
                                    onChange={(e) => setFormPetisi({ ...formPetisi, target: e.target.value })}
                                />
                            </Field>

                            <Field label="Batas Waktu">
                                <input
                                    type="date"
                                    className={inputClass}
                                    value={formPetisi.tanggal}
                                    onChange={(e) => setFormPetisi({ ...formPetisi, tanggal: e.target.value })}
                                />
                            </Field>
                        </div>

                        <Field label="Status Petisi">
                            <select
                                className={inputClass}
                                value={formPetisi.status}
                                onChange={(e) => setFormPetisi({ ...formPetisi, status: e.target.value })}
                            >
                                <option value="Pengumpulan">Pengumpulan</option>
                                <option value="Terkirim">Terkirim</option>
                                <option value="Diterima">Diterima</option>
                                <option value="Ditolak">Ditolak</option>
                            </select>
                        </Field>

                        <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3">
                            <input
                                type="checkbox"
                                checked={formPetisi.anonim}
                                onChange={(e) => setFormPetisi({ ...formPetisi, anonim: e.target.checked })}
                                className="h-4 w-4 accent-[#173F75]"
                            />
                            <span className="text-sm text-slate-700">
                                Izinkan tanda tangan secara anonim
                            </span>
                        </label>

                        {formError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{formError}</p>}

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                            <button type="button" onClick={() => setModal(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">
                                Batal
                            </button>
                            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-2.5 text-sm font-semibold text-white">
                                <Save size={16} />
                                Simpan Petisi
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* MODAL POLLING */}
            {modal?.type === 'polling' && modal.mode !== 'detail' && (
                <Modal
                    title={modal.mode === 'create' ? 'Buat Polling' : 'Edit Polling'}
                    subtitle="Buat pertanyaan dan pilihan jawaban untuk warga."
                    onClose={() => setModal(null)}
                >
                    <form onSubmit={savePolling} className="space-y-4">
                        <Field label="Pertanyaan Polling" required>
                            <textarea
                                rows={3}
                                className={inputClass}
                                value={formPolling.judul}
                                onChange={(e) => setFormPolling({ ...formPolling, judul: e.target.value })}
                                placeholder="Tuliskan pertanyaan polling..."
                            />
                        </Field>

                        <Field label="Kategori">
                            <select
                                className={inputClass}
                                value={formPolling.kategori}
                                onChange={(e) => setFormPolling({ ...formPolling, kategori: e.target.value })}
                            >
                                {kategoriBerita.map((kategori) => (
                                    <option key={kategori}>{kategori}</option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Pilihan Jawaban" required>
                            <div className="space-y-2">
                                {formPolling.pilihan.map((pilihan, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            className={inputClass}
                                            value={pilihan}
                                            onChange={(e) => ubahPilihan(index, e.target.value)}
                                            placeholder={`Pilihan ${index + 1}`}
                                        />
                                        {formPolling.pilihan.length > 2 && (
                                            <button
                                                type="button"
                                                onClick={() => hapusPilihan(index)}
                                                className="rounded-xl p-3 text-red-500 hover:bg-red-50"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={tambahPilihan}
                                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#173F75]"
                            >
                                <Plus size={16} />
                                Tambah Pilihan
                            </button>
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Tanggal Berakhir">
                                <input
                                    type="date"
                                    className={inputClass}
                                    value={formPolling.berakhir}
                                    onChange={(e) => setFormPolling({ ...formPolling, berakhir: e.target.value })}
                                />
                            </Field>

                            <Field label="Status Polling">
                                <select
                                    className={inputClass}
                                    value={formPolling.status}
                                    onChange={(e) => setFormPolling({ ...formPolling, status: e.target.value })}
                                >
                                    <option value="Aktif">Aktif</option>
                                    <option value="Selesai">Selesai</option>
                                </select>
                            </Field>
                        </div>

                        {formError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{formError}</p>}

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                            <button type="button" onClick={() => setModal(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">
                                Batal
                            </button>
                            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#173F75] px-5 py-2.5 text-sm font-semibold text-white">
                                <Save size={16} />
                                Simpan Polling
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* MODAL DETAIL */}
            {modal?.mode === 'detail' && (
                <Modal
                    title="Detail Informasi"
                    subtitle="Informasi lengkap konten yang dipilih."
                    onClose={() => setModal(null)}
                    wide
                >
                    {modal.type === 'berita' && (
                        <div className="space-y-4">
                            <StatusBadge status={modal.item.status} />
                            <h3 className="text-xl font-bold text-slate-800">
                                {modal.item.judul}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                                <span className="flex items-center gap-1">
                                    <Tag size={14} /> {modal.item.kategori}
                                </span>
                                <span className="flex items-center gap-1">
                                    <CalendarDays size={14} /> {formatTanggal(modal.item.tanggal)}
                                </span>
                            </div>
                            <p className="text-sm leading-7 text-slate-600">
                                {modal.item.ringkasan}
                            </p>
                        </div>
                    )}

                    {modal.type === 'petisi' && (
                        <div className="space-y-4">
                            <StatusBadge status={modal.item.status} />
                            <h3 className="text-xl font-bold text-slate-800">
                                {modal.item.judul}
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-slate-50 p-4">
                                    <p className="text-xs text-slate-400">Tanda tangan terkumpul</p>
                                    <p className="mt-1 text-xl font-bold text-slate-800">
                                        {formatAngka(modal.item.terkumpul)}
                                    </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4">
                                    <p className="text-xs text-slate-400">Target tanda tangan</p>
                                    <p className="mt-1 text-xl font-bold text-slate-800">
                                        {formatAngka(modal.item.target)}
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-500">
                                Kategori: {modal.item.kategori}
                            </p>
                            <p className="text-sm text-slate-500">
                                Batas waktu: {formatTanggal(modal.item.tanggal)}
                            </p>
                            <p className="text-sm text-slate-500">
                                Tanda tangan anonim: {modal.item.anonim ? 'Diizinkan' : 'Tidak diizinkan'}
                            </p>
                        </div>
                    )}

                    {modal.type === 'polling' && (
                        <div className="space-y-4">
                            <StatusBadge status={modal.item.status} />
                            <h3 className="text-xl font-bold text-slate-800">
                                {modal.item.judul}
                            </h3>
                            <p className="text-sm text-slate-500">
                                Berakhir: {formatTanggal(modal.item.berakhir)}
                            </p>
                            <div className="space-y-4">
                                {modal.item.pilihan.map((pilihan, index) => {
                                    const total = modal.item.pilihan.reduce(
                                        (sum, item) => sum + item.suara,
                                        0
                                    );
                                    const persen = total
                                        ? Math.round((pilihan.suara / total) * 100)
                                        : 0;

                                    return (
                                        <div key={index}>
                                            <div className="mb-2 flex justify-between gap-3 text-sm">
                                                <span className="font-medium text-slate-700">
                                                    {pilihan.nama}
                                                </span>
                                                <span className="text-slate-500">
                                                    {pilihan.suara} suara ({persen}%)
                                                </span>
                                            </div>
                                            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                                                <div
                                                    className="h-full rounded-full bg-[#173F75]"
                                                    style={{ width: `${persen}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
                        <button
                            onClick={() => setModal(null)}
                            className="rounded-xl bg-[#173F75] px-5 py-2.5 text-sm font-semibold text-white"
                        >
                            Tutup
                        </button>
                    </div>
                </Modal>
            )}
        </DashboardLayout>
    );
}

function EmptyState() {
    return (
        <div className="py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Search size={24} />
            </div>
            <h4 className="mt-4 font-semibold text-slate-700">
                Data tidak ditemukan
            </h4>
            <p className="mt-1 text-sm text-slate-400">
                Coba ubah kata kunci atau filter pencarian.
            </p>
        </div>
    );
}
