
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    CalendarDays,
    MapPin,
    Users,
    Plus,
    Search,
    X,
    Clock,
    Eye,
    Route,
    Megaphone,
    ClipboardList,
    Save,
    LoaderCircle,
    AlertCircle,
    Navigation,
    ShieldCheck,
    ImagePlus,
    ExternalLink,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';

const API_STORAGE_URL = (
    import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
).replace(/\/api\/?$/, '');

const statusOptions = [
    { value: 'akan_datang', label: 'Akan Datang' },
    { value: 'berlangsung', label: 'Berlangsung' },
    { value: 'selesai', label: 'Selesai' },
];

const formAwal = {
    judul: '',
    deskripsi: '',
    gambar: null,
    waktu_mulai: '',
    rute: '',
    tuntutan: '',
    titik_kumpul: '',
    link_gmaps: '',
    posko: '',
};

function formatTanggal(waktu) {
    if (!waktu) return '-';

    const tanggal = new Date(waktu);

    if (Number.isNaN(tanggal.getTime())) return '-';

    return tanggal.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatWaktu(waktu) {
    if (!waktu) return '-';

    const tanggal = new Date(waktu);

    if (Number.isNaN(tanggal.getTime())) return '-';

    return tanggal.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }) + ' WIB';
}

function getGambarUrl(gambar) {
    if (!gambar) return null;

    if (gambar.startsWith('http')) return gambar;

    return `${API_STORAGE_URL}/storage/${gambar}`;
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
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            style[status] || style.akan_datang
        }`}>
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

function Field({ label, required, children }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label} {required && '*'}
            </label>
            {children}
        </div>
    );
}

const inputClass =
    'w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-50';

export default function PanggungAksiAdmin() {
    const [agenda, setAgenda] = useState([]);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('semua');

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(formAwal);
    const [previewGambar, setPreviewGambar] = useState('');

    const [selectedAgenda, setSelectedAgenda] = useState(null);

    const loadAgenda = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get('/aksi');
            setAgenda(response.data?.data || []);
        } catch (err) {
            console.error('Gagal mengambil agenda:', err);

            setError(
                err.response?.data?.message ||
                'Gagal mengambil data agenda. Periksa koneksi backend.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAgenda();
    }, [loadAgenda]);

    useEffect(() => {
        if (!form.gambar) {
            setPreviewGambar('');
            return;
        }

        const url = URL.createObjectURL(form.gambar);
        setPreviewGambar(url);

        return () => URL.revokeObjectURL(url);
    }, [form.gambar]);

    const totalPeserta = agenda.reduce(
        (total, item) => total + Number(item.rsvp_count || 0),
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
            const kataKunci = search.toLowerCase();

            const cocokSearch =
                (item.judul || '').toLowerCase().includes(kataKunci) ||
                (item.titik_kumpul || '').toLowerCase().includes(kataKunci) ||
                (item.rute || '').toLowerCase().includes(kataKunci);

            const cocokStatus =
                filterStatus === 'semua' ||
                item.status === filterStatus;

            return cocokSearch && cocokStatus;
        });
    }, [agenda, search, filterStatus]);

    const bukaTambah = () => {
        setForm(formAwal);
        setShowForm(true);
    };

    const tutupForm = () => {
        if (submitting) return;

        setShowForm(false);
        setForm(formAwal);
    };

    const ubahForm = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const simpanAgenda = async (event) => {
        event.preventDefault();

        if (!form.tuntutan.trim()) {
            alert('Masukkan minimal satu tuntutan atau tujuan aspirasi.');
            return;
        }

        if (!form.posko.trim()) {
            alert('Masukkan minimal satu informasi posko.');
            return;
        }

        if (!form.link_gmaps.trim()) {
            alert('Masukkan link Google Maps lokasi kegiatan.');
            return;
        }

        const tuntutan = form.tuntutan
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean);

        const posko = form.posko
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean);

        if (tuntutan.length === 0 || posko.length === 0) {
            alert('Tuntutan dan informasi posko wajib diisi.');
            return;
        }

        try {
            setSubmitting(true);

            const payload = new FormData();

            payload.append('judul', form.judul.trim());
            payload.append('deskripsi', form.deskripsi.trim());
            payload.append('waktu_mulai', form.waktu_mulai);
            payload.append('rute', form.rute.trim());
            payload.append('titik_kumpul', form.titik_kumpul.trim());
            payload.append('link_gmaps', form.link_gmaps.trim());

            if (form.gambar) {
                payload.append('gambar', form.gambar);
            }

            tuntutan.forEach((item, index) => {
                payload.append(`tuntutan[${index}]`, item);
            });

            posko.forEach((item, index) => {
                payload.append(`posko[${index}]`, item);
            });

            await api.post('/aksi', payload);

            setShowForm(false);
            setForm(formAwal);

            await loadAgenda();

            alert('Agenda kegiatan berhasil ditambahkan.');
        } catch (err) {
            console.error('Gagal menyimpan agenda:', err);

            const errors = err.response?.data?.errors;
            const validationMessage = errors
                ? Object.values(errors).flat().join('\n')
                : '';

            alert(
                validationMessage ||
                err.response?.data?.message ||
                'Gagal menyimpan agenda kegiatan.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const ubahStatus = async (id, status) => {
        try {
            setUpdatingStatus(true);

            const response = await api.patch(
                `/aksi/${id}/status`,
                { status }
            );

            const updated = response.data?.data;

            setAgenda((prev) =>
                prev.map((item) =>
                    item.id === id
                        ? { ...item, ...(updated || {}), status }
                        : item
                )
            );

            setSelectedAgenda((prev) =>
                prev?.id === id
                    ? { ...prev, ...(updated || {}), status }
                    : prev
            );
        } catch (err) {
            console.error('Gagal mengubah status:', err);

            alert(
                err.response?.data?.message ||
                'Gagal memperbarui status kegiatan.'
            );
        } finally {
            setUpdatingStatus(false);
        }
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
                            Kelola agenda dan pantau partisipasi masyarakat.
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

                {/* ERROR */}
                {error && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={19} className="mt-0.5 shrink-0" />
                        <div className="flex-1">{error}</div>
                        <button
                            onClick={loadAgenda}
                            className="font-semibold underline"
                        >
                            Coba lagi
                        </button>
                    </div>
                )}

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
                            placeholder="Cari nama kegiatan, lokasi, atau rute..."
                            className={`${inputClass} pl-10`}
                        />
                    </div>

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className={`${inputClass} bg-white lg:w-52`}
                    >
                        <option value="semua">Semua Status</option>
                        {statusOptions.map((status) => (
                            <option key={status.value} value={status.value}>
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

                    {loading ? (
                        <div className="rounded-xl border border-gray-100 bg-white py-16 text-center">
                            <LoaderCircle
                                size={30}
                                className="mx-auto animate-spin text-blue-600"
                            />
                            <p className="mt-3 text-sm text-gray-500">
                                Memuat agenda kegiatan...
                            </p>
                        </div>
                    ) : agendaDitampilkan.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
                            <CalendarDays
                                size={38}
                                className="mx-auto text-gray-300"
                            />

                            <h3 className="mt-3 font-semibold text-gray-700">
                                Agenda tidak ditemukan
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Belum ada agenda atau tidak sesuai dengan pencarian.
                            </p>
                        </div>
                    ) : (
                        agendaDitampilkan.map((item) => (
                            <article
                                key={item.id}
                                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                            >
                                {item.gambar && (
                                    <img
                                        src={getGambarUrl(item.gambar)}
                                        alt={item.judul}
                                        className="h-52 w-full object-cover sm:h-64"
                                    />
                                )}

                                <div className="p-5">
                                    <div className="flex flex-col justify-between gap-4 lg:flex-row">
                                        <div className="flex-1">
                                            <StatusBadge status={item.status} />

                                            <h3 className="mt-3 text-lg font-bold text-gray-800">
                                                {item.judul}
                                            </h3>

                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                                {item.deskripsi}
                                            </p>

                                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <CalendarDays size={17} className="text-blue-600" />
                                                    {formatTanggal(item.waktu_mulai)}
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Clock size={17} className="text-blue-600" />
                                                    {formatWaktu(item.waktu_mulai)}
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <MapPin size={17} className="text-blue-600" />
                                                    {item.titik_kumpul}
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Users size={17} className="text-blue-600" />
                                                    {Number(item.rsvp_count || 0)} peserta RSVP
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start lg:justify-end">
                                            <button
                                                onClick={() => setSelectedAgenda(item)}
                                                title="Detail agenda"
                                                className="rounded-lg border border-blue-100 p-2.5 text-blue-700 hover:bg-blue-50"
                                            >
                                                <Eye size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>

                {/* FORM TAMBAH */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                        <div className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-5">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Tambah Agenda Kegiatan
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Lengkapi informasi kegiatan publik.
                                    </p>
                                </div>

                                <button
                                    onClick={tutupForm}
                                    disabled={submitting}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={simpanAgenda} className="space-y-5 p-5">

                                <Field label="Nama Kegiatan" required>
                                    <input
                                        required
                                        maxLength={200}
                                        value={form.judul}
                                        onChange={(e) => ubahForm('judul', e.target.value)}
                                        placeholder="Contoh: Aksi Peduli Lingkungan"
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Deskripsi Kegiatan" required>
                                    <textarea
                                        required
                                        rows={3}
                                        value={form.deskripsi}
                                        onChange={(e) => ubahForm('deskripsi', e.target.value)}
                                        placeholder="Jelaskan tujuan dan gambaran kegiatan..."
                                        className={inputClass}
                                    />
                                </Field>

                                {/* UPLOAD GAMBAR */}
                                <Field label="Gambar Agenda">
                                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
                                        <ImagePlus size={30} className="text-blue-600" />

                                        <span className="mt-2 text-sm font-semibold text-gray-700">
                                            Pilih gambar agenda
                                        </span>

                                        <span className="mt-1 text-xs text-gray-400">
                                            JPG, JPEG, PNG, atau WEBP. Maksimal 5 MB.
                                        </span>

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];

                                                if (!file) return;

                                                if (file.size > 5 * 1024 * 1024) {
                                                    alert('Ukuran gambar maksimal 5 MB.');
                                                    e.target.value = '';
                                                    return;
                                                }

                                                ubahForm('gambar', file);
                                            }}
                                        />
                                    </label>

                                    {previewGambar && (
                                        <div className="relative mt-3 overflow-hidden rounded-xl border border-gray-200">
                                            <img
                                                src={previewGambar}
                                                alt="Preview gambar agenda"
                                                className="max-h-64 w-full object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => ubahForm('gambar', null)}
                                                className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50"
                                                title="Hapus gambar"
                                            >
                                                <X size={17} />
                                            </button>
                                        </div>
                                    )}
                                </Field>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <Field label="Tanggal dan Waktu" required>
                                        <input
                                            required
                                            type="datetime-local"
                                            value={form.waktu_mulai}
                                            onChange={(e) => ubahForm('waktu_mulai', e.target.value)}
                                            className={inputClass}
                                        />
                                    </Field>

                                    <Field label="Titik Kumpul" required>
                                        <input
                                            required
                                            maxLength={150}
                                            value={form.titik_kumpul}
                                            onChange={(e) => ubahForm('titik_kumpul', e.target.value)}
                                            placeholder="Lokasi peserta berkumpul"
                                            className={inputClass}
                                        />
                                    </Field>
                                </div>

                                <Field label="Rute Kegiatan" required>
                                    <textarea
                                        required
                                        rows={2}
                                        value={form.rute}
                                        onChange={(e) => ubahForm('rute', e.target.value)}
                                        placeholder="Contoh: Alun-Alun → Jalan Sudirman → Taman Kota"
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Link Google Maps" required>
                                    <div className="relative">
                                        <Navigation
                                            size={18}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            required
                                            type="url"
                                            value={form.link_gmaps}
                                            onChange={(e) => ubahForm('link_gmaps', e.target.value)}
                                            placeholder="https://maps.app.goo.gl/..."
                                            className={`${inputClass} pl-10`}
                                        />
                                    </div>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Salin link lokasi dari aplikasi Google Maps.
                                    </p>
                                </Field>

                                <Field label="Tuntutan atau Tujuan Aspirasi" required>
                                    <textarea
                                        required
                                        rows={3}
                                        value={form.tuntutan}
                                        onChange={(e) => ubahForm('tuntutan', e.target.value)}
                                        placeholder={'Tuliskan satu tuntutan per baris.\nContoh:\nPerbaikan fasilitas umum\nPeningkatan pelayanan publik'}
                                        className={inputClass}
                                    />

                                    <p className="mt-1 text-xs text-gray-400">
                                        Setiap baris akan disimpan sebagai satu tuntutan.
                                    </p>
                                </Field>

                                <div className="rounded-xl border border-gray-100 p-4">
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <ShieldCheck size={18} className="text-blue-600" />
                                        Informasi Posko
                                    </h4>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Masukkan informasi posko, satu informasi per baris.
                                    </p>

                                    <textarea
                                        required
                                        rows={3}
                                        value={form.posko}
                                        onChange={(e) => ubahForm('posko', e.target.value)}
                                        placeholder={'Contoh:\nPosko utama - Area parkir Alun-Alun\nPosko medis - Dekat pintu masuk'}
                                        className={`${inputClass} mt-4`}
                                    />
                                </div>

                                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={tutupForm}
                                        disabled={submitting}
                                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {submitting ? (
                                            <LoaderCircle size={17} className="animate-spin" />
                                        ) : (
                                            <Save size={17} />
                                        )}

                                        {submitting ? 'Menyimpan...' : 'Simpan Agenda'}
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
                                        <StatusBadge status={selectedAgenda.status} />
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

                                {selectedAgenda.gambar && (
                                    <img
                                        src={getGambarUrl(selectedAgenda.gambar)}
                                        alt={selectedAgenda.judul}
                                        className="max-h-72 w-full rounded-xl object-cover"
                                    />
                                )}

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <CalendarDays size={19} className="text-blue-700" />
                                        <p className="mt-2 text-xs text-gray-500">Tanggal</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {formatTanggal(selectedAgenda.waktu_mulai)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <Clock size={19} className="text-blue-700" />
                                        <p className="mt-2 text-xs text-gray-500">Waktu</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {formatWaktu(selectedAgenda.waktu_mulai)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <MapPin size={19} className="text-blue-700" />
                                        <p className="mt-2 text-xs text-gray-500">Titik Kumpul</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {selectedAgenda.titik_kumpul || '-'}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <Users size={19} className="text-blue-700" />
                                        <p className="mt-2 text-xs text-gray-500">Peserta RSVP</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {Number(selectedAgenda.rsvp_count || 0)} orang
                                        </p>
                                    </div>
                                </div>

                                {/* GOOGLE MAPS */}
                                {selectedAgenda.link_gmaps && (
                                    <a
                                        href={selectedAgenda.link_gmaps}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                                    >
                                        <MapPin size={18} />
                                        Buka Lokasi di Google Maps
                                        <ExternalLink size={16} />
                                    </a>
                                )}

                                <div>
                                    <h4 className="font-semibold text-gray-800">
                                        Deskripsi Kegiatan
                                    </h4>
                                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
                                        {selectedAgenda.deskripsi || '-'}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <Route size={17} />
                                        Rute Kegiatan
                                    </h4>
                                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
                                        {selectedAgenda.rute || '-'}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <Megaphone size={17} />
                                        Tuntutan atau Tujuan
                                    </h4>

                                    <ul className="mt-2 list-inside list-disc space-y-2 text-sm leading-6 text-gray-600">
                                        {Array.isArray(selectedAgenda.tuntutan) &&
                                        selectedAgenda.tuntutan.length > 0 ? (
                                            selectedAgenda.tuntutan.map((item, index) => (
                                                <li key={index}>{item}</li>
                                            ))
                                        ) : (
                                            <li>-</li>
                                        )}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-gray-800">
                                        <ShieldCheck size={17} />
                                        Informasi Posko
                                    </h4>

                                    <ul className="mt-2 list-inside list-disc space-y-2 text-sm leading-6 text-gray-600">
                                        {Array.isArray(selectedAgenda.posko) &&
                                        selectedAgenda.posko.length > 0 ? (
                                            selectedAgenda.posko.map((item, index) => (
                                                <li key={index}>
                                                    {typeof item === 'string'
                                                        ? item
                                                        : JSON.stringify(item)}
                                                </li>
                                            ))
                                        ) : (
                                            <li>-</li>
                                        )}
                                    </ul>
                                </div>

                                {/* UBAH STATUS */}
                                <div className="rounded-xl border border-gray-100 p-4">
                                    <h4 className="font-semibold text-gray-800">
                                        Ubah Status Kegiatan
                                    </h4>

                                    <select
                                        value={selectedAgenda.status}
                                        disabled={updatingStatus}
                                        onChange={(e) =>
                                            ubahStatus(selectedAgenda.id, e.target.value)
                                        }
                                        className={`${inputClass} mt-3 bg-white disabled:opacity-60`}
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

                                    {updatingStatus && (
                                        <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                            <LoaderCircle size={14} className="animate-spin" />
                                            Memperbarui status...
                                        </p>
                                    )}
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
