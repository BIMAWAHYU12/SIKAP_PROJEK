
import React, { useState } from 'react';
import {
    CalendarDays,
    MapPin,
    Clock3,
    Users,
    Megaphone,
    Navigation,
    ChevronRight,
    X,
    CheckCircle2,
    CalendarCheck,
    Search,
    Filter,
    ShieldCheck,
    Route,
    Target,
    Info,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

// Data agenda aksi statis
const initialActions = [
    {
        id: 1,
        judul: 'Aksi Peduli Pendidikan untuk Semua',
        kategori: 'Pendidikan',
        tanggal: '2026-12-05',
        waktu: '08.00 - 12.00 WIB',
        lokasi: 'Monumen Nasional, Jakarta Pusat',
        titikKumpul: 'Area Silang Monas Barat Daya',
        peserta: 245,
        kapasitas: 500,
        status: 'Akan Datang',
        deskripsi:
            'Kegiatan penyampaian aspirasi masyarakat mengenai pemerataan akses pendidikan dan peningkatan kualitas fasilitas pendidikan.',
        tuntutan: [
            'Pemerataan akses pendidikan yang berkualitas.',
            'Peningkatan fasilitas dan sarana pendidikan.',
            'Transparansi anggaran pendidikan.',
        ],
        rute: [
            'Titik kumpul Monas Barat Daya',
            'Jalan Medan Merdeka Selatan',
            'Area depan Balai Kota Jakarta',
        ],
        pembaruan: [
            {
                waktu: '30 November 2026, 09.00 WIB',
                isi: 'Persiapan koordinasi peserta dan relawan sedang berlangsung.',
            },
        ],
    },
    {
        id: 2,
        judul: 'Gerakan Lingkungan Bersih dan Sehat',
        kategori: 'Lingkungan',
        tanggal: '2026-12-08',
        waktu: '07.00 - 11.00 WIB',
        lokasi: 'Lapangan Sempur, Bogor',
        titikKumpul: 'Pintu Utama Lapangan Sempur',
        peserta: 128,
        kapasitas: 300,
        status: 'Akan Datang',
        deskripsi:
            'Gerakan bersama untuk mendorong pengelolaan sampah yang lebih baik, menjaga kebersihan lingkungan, dan meningkatkan kesadaran masyarakat.',
        tuntutan: [
            'Peningkatan pengelolaan sampah terpadu.',
            'Penyediaan fasilitas tempat sampah umum.',
            'Edukasi kebersihan lingkungan secara berkelanjutan.',
        ],
        rute: [
            'Lapangan Sempur',
            'Jalan Jalak Harupat',
            'Kawasan Kebun Raya Bogor',
        ],
        pembaruan: [
            {
                waktu: '29 November 2026, 14.00 WIB',
                isi: 'Koordinasi relawan lingkungan telah dimulai.',
            },
        ],
    },
    {
        id: 3,
        judul: 'Suara Masyarakat untuk Pelayanan Publik',
        kategori: 'Fasilitas Umum',
        tanggal: '2026-12-12',
        waktu: '09.00 - 13.00 WIB',
        lokasi: 'Alun-Alun Kota Depok',
        titikKumpul: 'Sisi Utara Alun-Alun',
        peserta: 87,
        kapasitas: 250,
        status: 'Akan Datang',
        deskripsi:
            'Forum penyampaian aspirasi masyarakat untuk mendorong pelayanan publik yang transparan, mudah diakses, dan responsif.',
        tuntutan: [
            'Peningkatan kualitas pelayanan publik.',
            'Transparansi proses pengaduan masyarakat.',
            'Penyediaan akses informasi yang mudah.',
        ],
        rute: [
            'Alun-Alun Kota Depok',
            'Jalan Boulevard Grand Depok City',
            'Area pusat pelayanan publik',
        ],
        pembaruan: [],
    },
    {
        id: 4,
        judul: 'Forum Aspirasi Kesejahteraan Masyarakat',
        kategori: 'Ekonomi',
        tanggal: '2026-11-30',
        waktu: '13.00 - 16.00 WIB',
        lokasi: 'Balai Warga Cibinong, Bogor',
        titikKumpul: 'Halaman Balai Warga',
        peserta: 96,
        kapasitas: 150,
        status: 'Berlangsung',
        deskripsi:
            'Forum dialog masyarakat untuk membahas peluang pemberdayaan ekonomi dan akses pelatihan keterampilan kerja.',
        tuntutan: [
            'Perluasan program pelatihan kerja.',
            'Dukungan untuk usaha kecil masyarakat.',
            'Pemerataan informasi peluang kerja.',
        ],
        rute: [
            'Halaman Balai Warga',
            'Ruang Pertemuan Utama',
        ],
        pembaruan: [
            {
                waktu: '30 November 2026, 12.30 WIB',
                isi: 'Registrasi peserta telah dibuka.',
            },
        ],
    },
];

const categories = [
    'Semua',
    'Pendidikan',
    'Lingkungan',
    'Fasilitas Umum',
    'Ekonomi',
];

function formatTanggal(tanggal) {
    return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export default function PanggungAksi() {
    const [actions] = useState(initialActions);
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [activeTab, setActiveTab] = useState('semua');
    const [search, setSearch] = useState('');
    const [selectedAction, setSelectedAction] = useState(null);
    const [attending, setAttending] = useState([]);

    const filteredActions = actions.filter((action) => {
        const matchesCategory =
            activeCategory === 'Semua' ||
            action.kategori === activeCategory;

        const matchesSearch =
            `${action.judul} ${action.lokasi} ${action.kategori}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesTab =
            activeTab === 'semua' ||
            (activeTab === 'akan-datang' &&
                action.status === 'Akan Datang') ||
            (activeTab === 'berlangsung' &&
                action.status === 'Berlangsung');

        return matchesCategory && matchesSearch && matchesTab;
    });

    const handleRSVP = (actionId) => {
        setAttending((prev) =>
            prev.includes(actionId)
                ? prev.filter((id) => id !== actionId)
                : [...prev, actionId]
        );
    };

    const totalPeserta = actions.reduce(
        (total, action) => total + action.peserta,
        0
    );

    return (
        <DashboardLayout
            title="Panggung Aksi"
            subtitle="Pantau agenda dan partisipasi kegiatan publik"
        >
            <div className="space-y-6">

                {/* Hero */}
                <section className="overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-xl">
                            <div className="mb-3 flex items-center gap-2 text-blue-200">
                                <Megaphone size={18} />
                                <span className="text-sm font-medium">
                                    Ruang Partisipasi Publik
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                                Suarakan Aspirasi Melalui Aksi Nyata
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-blue-100">
                                Temukan agenda kegiatan publik, pelajari
                                tuntutannya, dan ikut berpartisipasi dalam
                                kegiatan masyarakat.
                            </p>
                        </div>

                        <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full bg-white/10 md:flex">
                            <Users size={66} strokeWidth={1.4} />
                        </div>
                    </div>
                </section>

                {/* Statistik */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <StatCard
                        icon={CalendarDays}
                        label="Total Agenda"
                        value={actions.length}
                        description="Agenda terdaftar"
                    />

                    <StatCard
                        icon={Users}
                        label="Total Partisipan"
                        value={totalPeserta.toLocaleString('id-ID')}
                        description="Peserta seluruh agenda"
                    />

                    <StatCard
                        icon={CalendarCheck}
                        label="Agenda Diikuti"
                        value={attending.length}
                        description="Konfirmasi kehadiran kamu"
                    />
                </section>

                {/* Agenda */}
                <section>
                    <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Agenda Kegiatan Publik
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Temukan kegiatan dan pantau informasi terbaru.
                            </p>
                        </div>

                        <div className="relative w-full md:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari agenda..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Tab status */}
                    <div className="mb-5 flex gap-2 overflow-x-auto border-b border-slate-200">
                        {[
                            { id: 'semua', label: 'Semua Agenda' },
                            { id: 'akan-datang', label: 'Akan Datang' },
                            { id: 'berlangsung', label: 'Berlangsung' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold ${
                                    activeTab === tab.id
                                        ? 'border-[#173F75] text-[#173F75]'
                                        : 'border-transparent text-slate-500'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Filter kategori */}
                    <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                                    activeCategory === category
                                        ? 'bg-[#173F75] text-white'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Kartu agenda */}
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        {filteredActions.length > 0 ? (
                            filteredActions.map((action) => (
                                <ActionCard
                                    key={action.id}
                                    action={action}
                                    isAttending={attending.includes(action.id)}
                                    onDetail={() => setSelectedAction(action)}
                                    onRSVP={() => handleRSVP(action.id)}
                                />
                            ))
                        ) : (
                            <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-12 text-center">
                                <CalendarDays
                                    size={42}
                                    className="mx-auto text-slate-300"
                                />
                                <h4 className="mt-4 font-bold text-slate-700">
                                    Agenda tidak ditemukan
                                </h4>
                                <p className="mt-2 text-sm text-slate-400">
                                    Coba gunakan kata kunci atau kategori lain.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Pengingat */}
                <section className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <ShieldCheck
                        size={22}
                        className="mt-0.5 shrink-0 text-[#173F75]"
                    />
                    <div>
                        <h4 className="text-sm font-bold text-[#173F75]">
                            Partisipasi yang Aman dan Tertib
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            Pastikan membaca informasi agenda, mengikuti
                            arahan penyelenggara, menjaga ketertiban, dan
                            menghormati hak masyarakat lainnya.
                        </p>
                    </div>
                </section>
            </div>

            {/* Modal detail agenda */}
            {selectedAction && (
                <ActionDetailModal
                    action={selectedAction}
                    isAttending={attending.includes(selectedAction.id)}
                    onRSVP={() => handleRSVP(selectedAction.id)}
                    onClose={() => setSelectedAction(null)}
                />
            )}
        </DashboardLayout>
    );
}

// Kartu statistik
function StatCard({ icon: Icon, label, value, description }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-800">
                        {value}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                        {description}
                    </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                    <Icon size={23} />
                </div>
            </div>
        </div>
    );
}

// Kartu agenda
function ActionCard({ action, isAttending, onDetail, onRSVP }) {
    const progress = Math.min(
        (action.peserta / action.kapasitas) * 100,
        100
    );

    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="p-5 md:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                        {action.kategori}
                    </span>

                    <StatusBadge status={action.status} />
                </div>

                <h4 className="text-lg font-bold leading-snug text-slate-800">
                    {action.judul}
                </h4>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {action.deskripsi}
                </p>

                <div className="mt-5 space-y-3">
                    <InfoRow
                        icon={CalendarDays}
                        text={formatTanggal(action.tanggal)}
                    />

                    <InfoRow
                        icon={Clock3}
                        text={action.waktu}
                    />

                    <InfoRow
                        icon={MapPin}
                        text={action.lokasi}
                    />

                    <InfoRow
                        icon={Users}
                        text={`${action.peserta} peserta terdaftar`}
                    />
                </div>

                <div className="mt-5">
                    <div className="mb-2 flex justify-between text-xs">
                        <span className="font-medium text-slate-500">
                            Partisipasi peserta
                        </span>
                        <span className="font-semibold text-slate-700">
                            {action.peserta}/{action.kapasitas}
                        </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full rounded-full bg-[#489C76]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <button
                        onClick={onDetail}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                        Detail Agenda
                        <ChevronRight size={16} />
                    </button>

                    <button
                        onClick={onRSVP}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                            isAttending
                                ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                : 'bg-[#173F75] text-white hover:bg-blue-900'
                        }`}
                    >
                        {isAttending ? (
                            <>
                                <CheckCircle2 size={17} />
                                Terdaftar
                            </>
                        ) : (
                            <>
                                <CalendarCheck size={17} />
                                Ikut Agenda
                            </>
                        )}
                    </button>
                </div>
            </div>
        </article>
    );
}

// Informasi baris
function InfoRow({ icon: Icon, text }) {
    return (
        <div className="flex items-start gap-3 text-sm text-slate-500">
            <Icon size={17} className="mt-0.5 shrink-0 text-[#173F75]" />
            <span>{text}</span>
        </div>
    );
}

// Badge status
function StatusBadge({ status }) {
    const isLive = status === 'Berlangsung';

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isLive
                    ? 'bg-green-50 text-green-700'
                    : 'bg-blue-50 text-blue-700'
            }`}
        >
            {isLive ? '● Berlangsung' : 'Akan Datang'}
        </span>
    );
}

// Modal detail agenda
function ActionDetailModal({
    action,
    isAttending,
    onRSVP,
    onClose,
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
                    <h3 className="text-lg font-bold text-slate-800">
                        Detail Agenda
                    </h3>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-6 p-5 md:p-6">
                    <div>
                        <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                            {action.kategori}
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-slate-800">
                            {action.judul}
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-slate-500">
                            {action.deskripsi}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                        <InfoRow
                            icon={CalendarDays}
                            text={formatTanggal(action.tanggal)}
                        />
                        <InfoRow
                            icon={Clock3}
                            text={action.waktu}
                        />
                        <InfoRow
                            icon={MapPin}
                            text={action.lokasi}
                        />
                        <InfoRow
                            icon={Users}
                            text={`${action.peserta} peserta`}
                        />
                    </div>

                    {/* Titik kumpul */}
                    <div>
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                            <MapPin size={18} className="text-[#173F75]" />
                            Titik Kumpul
                        </h4>

                        <div className="rounded-xl border border-slate-200 p-4">
                            <p className="text-sm font-semibold text-slate-700">
                                {action.titikKumpul}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                                {action.lokasi}
                            </p>
                        </div>
                    </div>

                    {/* Rute */}
                    <div>
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                            <Route size={18} className="text-[#173F75]" />
                            Rute Kegiatan
                        </h4>

                        <div className="space-y-3 pl-2">
                            {action.rute.map((lokasi, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#173F75]">
                                            {index + 1}
                                        </div>
                                        {index !== action.rute.length - 1 && (
                                            <div className="h-6 w-0.5 bg-blue-100" />
                                        )}
                                    </div>

                                    <p className="pt-1 text-sm text-slate-600">
                                        {lokasi}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tuntutan */}
                    <div>
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                            <Target size={18} className="text-[#173F75]" />
                            Poin Aspirasi dan Tuntutan
                        </h4>

                        <div className="space-y-2">
                            {action.tuntutan.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-3"
                                >
                                    <span className="text-sm font-bold text-[#173F75]">
                                        {index + 1}.
                                    </span>
                                    <p className="text-sm leading-relaxed text-slate-600">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pembaruan lapangan */}
                    <div>
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                            <Info size={18} className="text-[#173F75]" />
                            Pembaruan Lapangan
                        </h4>

                        {action.pembaruan.length > 0 ? (
                            <div className="space-y-3">
                                {action.pembaruan.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-slate-200 p-4"
                                    >
                                        <p className="text-xs font-semibold text-[#173F75]">
                                            {item.waktu}
                                        </p>
                                        <p className="mt-2 text-sm text-slate-600">
                                            {item.isi}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
                                Belum ada pembaruan dari penyelenggara.
                            </p>
                        )}
                    </div>

                    <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-4">
                        <ShieldCheck
                            size={18}
                            className="mt-0.5 shrink-0 text-[#173F75]"
                        />
                        <p className="text-xs leading-relaxed text-slate-600">
                            Pastikan mengikuti informasi resmi dan arahan
                            penyelenggara selama kegiatan berlangsung.
                        </p>
                    </div>

                    <button
                        onClick={onRSVP}
                        className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                            isAttending
                                ? 'bg-green-50 text-green-700 hover:bg-green-100'
                                : 'bg-[#173F75] text-white hover:bg-blue-900'
                        }`}
                    >
                        {isAttending ? (
                            <>
                                <CheckCircle2 size={18} />
                                Batalkan Kehadiran
                            </>
                        ) : (
                            <>
                                <CalendarCheck size={18} />
                                Konfirmasi Kehadiran
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
