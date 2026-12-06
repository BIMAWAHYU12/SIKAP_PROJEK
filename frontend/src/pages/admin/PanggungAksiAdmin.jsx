
import { useMemo, useState } from 'react';
import {
    CalendarDays,
    MapPin,
    Users,
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Clock,
    Eye,
    Route,
    Megaphone,
    MessageSquareText,
    CheckCircle2,
    ClipboardList,
    Save,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const agendaAwal = [
    {
        id: 1,
        judul: 'Aksi Peduli Lingkungan dan Kebersihan',
        kategori: 'Lingkungan',
        tanggal: '2026-12-12',
        waktu: '08:00',
        lokasi: 'Alun-Alun Kota Bogor',
        titikKumpul: 'Area parkir utama Alun-Alun',
        rute: 'Alun-Alun → Jalan Sudirman → Taman Kota',
        deskripsi:
            'Kegiatan bersama masyarakat untuk meningkatkan kepedulian terhadap kebersihan lingkungan dan pengelolaan sampah.',
        tuntutan:
            'Peningkatan fasilitas kebersihan, pengelolaan sampah yang lebih baik, dan edukasi lingkungan.',
        status: 'akan_datang',
        peserta: 125,
        pembaruan: [
            'Informasi kegiatan telah dipublikasikan.',
        ],
    },
    {
        id: 2,
        judul: 'Forum Aspirasi Pendidikan',
        kategori: 'Pendidikan',
        tanggal: '2026-12-08',
        waktu: '09:00',
        lokasi: 'Gedung Serbaguna Depok',
        titikKumpul: 'Halaman depan gedung',
        rute: 'Tidak ada rute khusus',
        deskripsi:
            'Forum diskusi dan penyampaian aspirasi masyarakat mengenai pemerataan akses pendidikan.',
        tuntutan:
            'Peningkatan kualitas fasilitas pendidikan dan pemerataan bantuan pendidikan.',
        status: 'akan_datang',
        peserta: 87,
        pembaruan: [
            'Pendaftaran peserta telah dibuka.',
        ],
    },
    {
        id: 3,
        judul: 'Aksi Aspirasi Fasilitas Umum',
        kategori: 'Fasilitas Umum',
        tanggal: '2026-12-06',
        waktu: '07:30',
        lokasi: 'Lapangan Kecamatan Cibinong',
        titikKumpul: 'Pintu masuk lapangan',
        rute: 'Lapangan Kecamatan → Kantor Kecamatan',
        deskripsi:
            'Kegiatan penyampaian aspirasi terkait perbaikan fasilitas umum dan infrastruktur masyarakat.',
        tuntutan:
            'Perbaikan jalan lingkungan, penerangan jalan, dan fasilitas umum.',
        status: 'berlangsung',
        peserta: 210,
        pembaruan: [
            'Kegiatan telah dimulai.',
            'Peserta mulai berkumpul di titik kumpul.',
        ],
    },
];

const statusOptions = [
    { value: 'akan_datang', label: 'Akan Datang' },
    { value: 'berlangsung', label: 'Berlangsung' },
    { value: 'selesai', label: 'Selesai' },
];

const kategoriOptions = [
    'Pendidikan',
    'Hukum',
    'Lingkungan',
    'Ekonomi',
    'Fasilitas Umum',
    'Lainnya',
];

const formAwal = {
    judul: '',
    kategori: 'Pendidikan',
    tanggal: '',
    waktu: '',
    lokasi: '',
    titikKumpul: '',
    rute: '',
    deskripsi: '',
    tuntutan: '',
    status: 'akan_datang',
};

function formatTanggal(tanggal) {
    if (!tanggal) return '-';

    return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
        'id-ID',
        {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }
    );
}

function StatusBadge({ status }) {
    const style = {
        akan_datang: 'bg-blue-50 text-blue-700',
        berlangsung: 'bg-green-50 text-green-700',
        selesai: 'bg-gray-100 text-gray-600',
    };

    const label = {
        akan_datang: 'Akan Datang',
        berlangsung: 'Berlangsung',
        selesai: 'Selesai',
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                style[status] || style.akan_datang
            }`}
        >
            {label[status] || status}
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

export default function PanggungAksiAdmin() {
    const [agenda, setAgenda] = useState(agendaAwal);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('semua');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(formAwal);

    const [selectedAgenda, setSelectedAgenda] = useState(null);
    const [pembaruanBaru, setPembaruanBaru] = useState('');

    const totalPeserta = agenda.reduce(
        (total, item) => total + item.peserta,
        0
    );

    const agendaBerlangsung = agenda.filter(
        (item) => item.status === 'berlangsung'
    ).length;

    const agendaAkanDatang = agenda.filter(
        (item) => item.status === 'akan_datang'
    ).length;

    const agendaDitampilkan = useMemo(() => {
        return agenda.filter((item) => {
            const cocokSearch =
                item.judul.toLowerCase().includes(search.toLowerCase()) ||
                item.lokasi.toLowerCase().includes(search.toLowerCase()) ||
                item.kategori.toLowerCase().includes(search.toLowerCase());

            const cocokStatus =
                filterStatus === 'semua' ||
                item.status === filterStatus;

            return cocokSearch && cocokStatus;
        });
    }, [agenda, search, filterStatus]);

    const bukaTambah = () => {
        setEditingId(null);
        setForm(formAwal);
        setShowForm(true);
    };

    const bukaEdit = (item) => {
        setEditingId(item.id);

        setForm({
            judul: item.judul,
            kategori: item.kategori,
            tanggal: item.tanggal,
            waktu: item.waktu,
            lokasi: item.lokasi,
            titikKumpul: item.titikKumpul,
            rute: item.rute,
            deskripsi: item.deskripsi,
            tuntutan: item.tuntutan,
            status: item.status,
        });

        setShowForm(true);
    };

    const simpanAgenda = (event) => {
        event.preventDefault();

        if (
            !form.judul.trim() ||
            !form.tanggal ||
            !form.waktu ||
            !form.lokasi.trim()
        ) {
            alert('Lengkapi judul, tanggal, waktu, dan lokasi kegiatan.');
            return;
        }

        if (editingId) {
            setAgenda((prev) =>
                prev.map((item) =>
                    item.id === editingId
                        ? { ...item, ...form }
                        : item
                )
            );

            setSelectedAgenda((prev) =>
                prev?.id === editingId
                    ? { ...prev, ...form }
                    : prev
            );
        } else {
            const agendaBaru = {
                id: Date.now(),
                ...form,
                peserta: 0,
                pembaruan: [
                    'Agenda kegiatan berhasil dibuat.',
                ],
            };

            setAgenda((prev) => [agendaBaru, ...prev]);
        }

        setShowForm(false);
        setEditingId(null);
        setForm(formAwal);
    };

    const hapusAgenda = (id) => {
        const yakin = window.confirm(
            'Yakin ingin menghapus agenda kegiatan ini?'
        );

        if (!yakin) return;

        setAgenda((prev) =>
            prev.filter((item) => item.id !== id)
        );

        setSelectedAgenda((prev) =>
            prev?.id === id ? null : prev
        );
    };

    const ubahStatus = (id, status) => {
        setAgenda((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status }
                    : item
            )
        );

        setSelectedAgenda((prev) =>
            prev?.id === id
                ? { ...prev, status }
                : prev
        );
    };

    const tambahPembaruan = (id) => {
        if (!pembaruanBaru.trim()) {
            alert('Isi pembaruan terlebih dahulu.');
            return;
        }

        const teks = pembaruanBaru.trim();

        setAgenda((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          pembaruan: [
                              teks,
                              ...item.pembaruan,
                          ],
                      }
                    : item
            )
        );

        setSelectedAgenda((prev) =>
            prev?.id === id
                ? {
                      ...prev,
                      pembaruan: [
                          teks,
                          ...prev.pembaruan,
                      ],
                  }
                : prev
        );

        setPembaruanBaru('');
    };

    return (
        <DashboardLayout
            title="Panggung Aksi"
            subtitle="Kelola agenda dan kegiatan publik"
        >
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Manajemen Panggung Aksi
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Kelola agenda, peserta, dan informasi kegiatan publik.
                        </p>
                    </div>

                    <button
                        onClick={bukaTambah}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        <Plus size={18} />
                        Tambah Agenda
                    </button>
                </div>

                {/* STATISTIK */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={ClipboardList}
                        label="Total Agenda"
                        value={agenda.length}
                        color="bg-blue-50 text-blue-600"
                    />

                    <StatCard
                        icon={CalendarDays}
                        label="Akan Datang"
                        value={agendaAkanDatang}
                        color="bg-orange-50 text-orange-600"
                    />

                    <StatCard
                        icon={Megaphone}
                        label="Sedang Berlangsung"
                        value={agendaBerlangsung}
                        color="bg-green-50 text-green-600"
                    />

                    <StatCard
                        icon={Users}
                        label="Total Peserta RSVP"
                        value={totalPeserta}
                        color="bg-purple-50 text-purple-600"
                    />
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
                            placeholder="Cari nama kegiatan, lokasi, atau kategori..."
                            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    <select
                        value={filterStatus}
                        onChange={(e) =>
                            setFilterStatus(e.target.value)
                        }
                        className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="semua">Semua Status</option>
                        {statusOptions.map((status) => (
                            <option
                                key={status.value}
                                value={status.value}
                            >
                                {status.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* DAFTAR AGENDA */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-gray-800">
                            Daftar Agenda Kegiatan
                        </h3>

                        <span className="text-sm text-gray-500">
                            {agendaDitampilkan.length} agenda
                        </span>
                    </div>

                    {agendaDitampilkan.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
                            <CalendarDays
                                size={38}
                                className="mx-auto text-gray-300"
                            />

                            <h3 className="mt-3 font-semibold text-gray-700">
                                Agenda tidak ditemukan
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Coba ubah kata kunci atau filter pencarian.
                            </p>
                        </div>
                    ) : (
                        agendaDitampilkan.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex flex-col justify-between gap-4 lg:flex-row">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                {item.kategori}
                                            </span>

                                            <StatusBadge status={item.status} />
                                        </div>

                                        <h3 className="mt-3 text-lg font-bold text-gray-800">
                                            {item.judul}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                            {item.deskripsi}
                                        </p>

                                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <CalendarDays
                                                    size={17}
                                                    className="text-blue-600"
                                                />
                                                {formatTanggal(item.tanggal)}
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Clock
                                                    size={17}
                                                    className="text-blue-600"
                                                />
                                                {item.waktu} WIB
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <MapPin
                                                    size={17}
                                                    className="text-blue-600"
                                                />
                                                {item.lokasi}
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Users
                                                    size={17}
                                                    className="text-blue-600"
                                                />
                                                {item.peserta} peserta RSVP
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-start gap-2 lg:max-w-48 lg:justify-end">
                                        <button
                                            onClick={() =>
                                                setSelectedAgenda(item)
                                            }
                                            title="Detail agenda"
                                            className="rounded-lg border border-blue-100 p-2.5 text-blue-700 hover:bg-blue-50"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        <button
                                            onClick={() => bukaEdit(item)}
                                            title="Edit agenda"
                                            className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                            onClick={() =>
                                                hapusAgenda(item.id)
                                            }
                                            title="Hapus agenda"
                                            className="rounded-lg border border-red-100 p-2.5 text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>

                {/* FORM TAMBAH / EDIT */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        {editingId
                                            ? 'Edit Agenda Kegiatan'
                                            : 'Tambah Agenda Kegiatan'}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Lengkapi informasi kegiatan publik.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form
                                onSubmit={simpanAgenda}
                                className="space-y-5 p-5"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Nama Kegiatan *
                                    </label>

                                    <input
                                        required
                                        value={form.judul}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                judul: e.target.value,
                                            })
                                        }
                                        placeholder="Contoh: Aksi Peduli Lingkungan"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Kategori *
                                        </label>

                                        <select
                                            value={form.kategori}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    kategori: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            {kategoriOptions.map((kategori) => (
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
                                            Status *
                                        </label>

                                        <select
                                            value={form.status}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    status: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        >
                                            {statusOptions.map((status) => (
                                                <option
                                                    key={status.value}
                                                    value={status.value}
                                                >
                                                    {status.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Tanggal *
                                        </label>

                                        <input
                                            required
                                            type="date"
                                            value={form.tanggal}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    tanggal: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Waktu *
                                        </label>

                                        <input
                                            required
                                            type="time"
                                            value={form.waktu}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    waktu: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Lokasi Kegiatan *
                                    </label>

                                    <input
                                        required
                                        value={form.lokasi}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                lokasi: e.target.value,
                                            })
                                        }
                                        placeholder="Nama tempat dan alamat kegiatan"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Titik Kumpul
                                    </label>

                                    <input
                                        value={form.titikKumpul}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                titikKumpul: e.target.value,
                                            })
                                        }
                                        placeholder="Lokasi peserta berkumpul"
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Rute Kegiatan
                                    </label>

                                    <textarea
                                        rows={2}
                                        value={form.rute}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                rute: e.target.value,
                                            })
                                        }
                                        placeholder="Tuliskan rute kegiatan jika ada..."
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Deskripsi Kegiatan
                                    </label>

                                    <textarea
                                        rows={3}
                                        value={form.deskripsi}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                deskripsi: e.target.value,
                                            })
                                        }
                                        placeholder="Jelaskan tujuan dan gambaran kegiatan..."
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Tuntutan atau Tujuan Aspirasi
                                    </label>

                                    <textarea
                                        rows={3}
                                        value={form.tuntutan}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                tuntutan: e.target.value,
                                            })
                                        }
                                        placeholder="Tuliskan tuntutan atau tujuan yang ingin disampaikan..."
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                                    >
                                        <Save size={17} />
                                        {editingId
                                            ? 'Simpan Perubahan'
                                            : 'Simpan Agenda'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* DETAIL AGENDA */}
                {selectedAgenda && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                            <div className="flex items-start justify-between border-b border-gray-100 p-5">
                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                                        Detail Kegiatan
                                    </span>

                                    <h3 className="mt-2 text-xl font-bold text-gray-800">
                                        {selectedAgenda.judul}
                                    </h3>

                                    <div className="mt-3">
                                        <StatusBadge
                                            status={selectedAgenda.status}
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSelectedAgenda(null)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-5 p-5">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <CalendarDays
                                            size={19}
                                            className="text-blue-700"
                                        />
                                        <p className="mt-2 text-xs text-gray-500">
                                            Tanggal
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {formatTanggal(selectedAgenda.tanggal)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <Clock
                                            size={19}
                                            className="text-blue-700"
                                        />
                                        <p className="mt-2 text-xs text-gray-500">
                                            Waktu
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {selectedAgenda.waktu} WIB
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <MapPin
                                            size={19}
                                            className="text-blue-700"
                                        />
                                        <p className="mt-2 text-xs text-gray-500">
                                            Lokasi
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {selectedAgenda.lokasi}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <Users
                                            size={19}
                                            className="text-blue-700"
                                        />
                                        <p className="mt-2 text-xs text-gray-500">
                                            Peserta RSVP
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {selectedAgenda.peserta} orang
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-gray-800">
                                        Deskripsi Kegiatan
                                    </h4>
                                    <p className="mt-2 text-sm leading-7 text-gray-600">
                                        {selectedAgenda.deskripsi || '-'}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <MapPin size={17} />
                                        Titik Kumpul
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {selectedAgenda.titikKumpul || '-'}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <Route size={17} />
                                        Rute Kegiatan
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {selectedAgenda.rute || '-'}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <Megaphone size={17} />
                                        Tuntutan atau Tujuan
                                    </h4>
                                    <p className="mt-2 text-sm leading-7 text-gray-600">
                                        {selectedAgenda.tuntutan || '-'}
                                    </p>
                                </div>

                                {/* STATUS */}
                                <div className="rounded-xl border border-gray-100 p-4">
                                    <h4 className="font-semibold text-gray-800">
                                        Ubah Status Kegiatan
                                    </h4>

                                    <select
                                        value={selectedAgenda.status}
                                        onChange={(e) =>
                                            ubahStatus(
                                                selectedAgenda.id,
                                                e.target.value
                                            )
                                        }
                                        className="mt-3 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                                    >
                                        {statusOptions.map((status) => (
                                            <option
                                                key={status.value}
                                                value={status.value}
                                            >
                                                {status.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* PEMBARUAN LAPANGAN */}
                                <div className="rounded-xl border border-gray-100 p-4">
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <MessageSquareText size={18} />
                                        Pembaruan Informasi Lapangan
                                    </h4>

                                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                                        <input
                                            value={pembaruanBaru}
                                            onChange={(e) =>
                                                setPembaruanBaru(e.target.value)
                                            }
                                            placeholder="Tulis pembaruan kegiatan..."
                                            className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                                        />

                                        <button
                                            onClick={() =>
                                                tambahPembaruan(
                                                    selectedAgenda.id
                                                )
                                            }
                                            className="rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                                        >
                                            Tambahkan
                                        </button>
                                    </div>

                                    <div className="mt-5 space-y-4">
                                        {selectedAgenda.pembaruan.map(
                                            (update, index) => (
                                                <div
                                                    key={`${index}-${update}`}
                                                    className="flex gap-3"
                                                >
                                                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                                                        <CheckCircle2 size={15} />
                                                    </div>

                                                    <div>
                                                        <p className="text-sm leading-6 text-gray-700">
                                                            {update}
                                                        </p>
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            Pembaruan Admin
                                                        </p>
                                                    </div>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end border-t border-gray-100 pt-4">
                                    <button
                                        onClick={() => setSelectedAgenda(null)}
                                        className="rounded-lg bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                                    >
                                        Tutup
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
