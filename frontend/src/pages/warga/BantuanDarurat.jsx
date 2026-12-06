
import React, { useState } from 'react';
import {
    Phone,
    ShieldCheck,
    HeartPulse,
    Scale,
    Siren,
    MapPin,
    Navigation,
    BookOpen,
    ChevronDown,
    ChevronUp,
    Copy,
    Check,
    ExternalLink,
    Search,
    Clock,
    Info,
    AlertTriangle,
    X,
    LifeBuoy,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

// Data kontak bantuan statis
const emergencyContacts = [
    {
        id: 1,
        nama: 'Polisi',
        nomor: '110',
        kategori: 'Keamanan',
        deskripsi: 'Layanan kepolisian untuk pelaporan tindak kejahatan dan keadaan darurat.',
        icon: ShieldCheck,
        warna: 'blue',
    },
    {
        id: 2,
        nama: 'Ambulans / Medis',
        nomor: '119',
        kategori: 'Medis',
        deskripsi: 'Layanan kegawatdaruratan medis dan bantuan ambulans.',
        icon: HeartPulse,
        warna: 'red',
    },
    {
        id: 3,
        nama: 'Pemadam Kebakaran',
        nomor: '113',
        kategori: 'Keamanan',
        deskripsi: 'Layanan pemadam kebakaran dan penyelamatan keadaan darurat.',
        icon: Siren,
        warna: 'orange',
    },
    {
        id: 4,
        nama: 'Bantuan Hukum',
        nomor: null,
        kategori: 'Hukum',
        deskripsi: 'Cari lembaga bantuan hukum terdekat untuk konsultasi dan pendampingan.',
        icon: Scale,
        warna: 'green',
    },
];

// Data lokasi bantuan statis
const safeLocations = [
    {
        id: 1,
        nama: 'RSUD Cibinong',
        kategori: 'Medis',
        alamat: 'Jl. KSR Dadi Kusmayadi No. 27, Cibinong, Bogor',
        jarak: 'Contoh lokasi',
        icon: HeartPulse,
        warna: 'red',
        deskripsi: 'Fasilitas pelayanan kesehatan dan penanganan medis.',
    },
    {
        id: 2,
        nama: 'Kantor Kepolisian',
        kategori: 'Keamanan',
        alamat: 'Cibinong, Kabupaten Bogor',
        jarak: 'Contoh lokasi',
        icon: ShieldCheck,
        warna: 'blue',
        deskripsi: 'Tempat pelaporan dan permintaan bantuan keamanan.',
    },
    {
        id: 3,
        nama: 'Lembaga Bantuan Hukum',
        kategori: 'Hukum',
        alamat: 'Kabupaten Bogor',
        jarak: 'Contoh lokasi',
        icon: Scale,
        warna: 'green',
        deskripsi: 'Tempat mendapatkan informasi dan pendampingan hukum.',
    },
    {
        id: 4,
        nama: 'Titik Evakuasi',
        kategori: 'Evakuasi',
        alamat: 'Area publik Kabupaten Bogor',
        jarak: 'Contoh lokasi',
        icon: MapPin,
        warna: 'orange',
        deskripsi: 'Titik berkumpul sementara dalam kondisi darurat.',
    },
];

// Hak-hak hukum
const legalRights = [
    {
        id: 1,
        judul: 'Hak Mendapatkan Bantuan Hukum',
        deskripsi:
            'Setiap orang berhak mendapatkan bantuan hukum sesuai ketentuan peraturan perundang-undangan.',
        dasar: 'UU Nomor 16 Tahun 2011 tentang Bantuan Hukum.',
    },
    {
        id: 2,
        judul: 'Hak atas Perlakuan yang Adil',
        deskripsi:
            'Setiap orang berhak diperlakukan secara adil dan mendapatkan perlindungan hukum.',
        dasar: 'Prinsip perlindungan hak asasi manusia dan ketentuan hukum yang berlaku.',
    },
    {
        id: 3,
        judul: 'Hak Menyampaikan Pendapat',
        deskripsi:
            'Setiap warga negara memiliki hak menyampaikan pendapat di muka umum sesuai ketentuan hukum.',
        dasar: 'UU Nomor 9 Tahun 1998 tentang Kemerdekaan Menyampaikan Pendapat di Muka Umum.',
    },
    {
        id: 4,
        judul: 'Hak Mendapatkan Perlindungan',
        deskripsi:
            'Setiap orang berhak memperoleh perlindungan atas keamanan diri dan hak-haknya.',
        dasar: 'UU Nomor 39 Tahun 1999 tentang Hak Asasi Manusia.',
    },
];

const filters = ['Semua', 'Medis', 'Hukum', 'Keamanan', 'Evakuasi'];

export default function BantuanDarurat() {
    const [activeFilter, setActiveFilter] = useState('Semua');
    const [search, setSearch] = useState('');
    const [expandedRights, setExpandedRights] = useState([]);
    const [copiedNumber, setCopiedNumber] = useState('');
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [showEmergencyInfo, setShowEmergencyInfo] = useState(false);

    const filteredLocations = safeLocations.filter((location) => {
        const matchesFilter =
            activeFilter === 'Semua' ||
            location.kategori === activeFilter;

        const matchesSearch =
            `${location.nama} ${location.alamat} ${location.kategori}`
                .toLowerCase()
                .includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const handleCopy = async (number) => {
        try {
            await navigator.clipboard.writeText(number);
            setCopiedNumber(number);
            setTimeout(() => setCopiedNumber(''), 2000);
        } catch {
            alert(`Nomor bantuan: ${number}`);
        }
    };

    const toggleRight = (id) => {
        setExpandedRights((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const handleCall = (number) => {
        window.location.href = `tel:${number}`;
    };

    return (
        <DashboardLayout
            title="Bantuan Darurat"
            subtitle="Akses cepat informasi dan layanan bantuan"
        >
            <div className="space-y-6">

                {/* Hero */}
                <section className="overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-xl">
                            <div className="mb-3 flex items-center gap-2 text-blue-200">
                                <LifeBuoy size={19} />
                                <span className="text-sm font-medium">
                                    Pusat Bantuan SIKAP
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                                Kamu Tidak Sendirian, Bantuan Ada di Sini
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-blue-100">
                                Temukan akses bantuan hukum, medis, dan
                                keamanan serta informasi penting ketika
                                menghadapi situasi darurat.
                            </p>

                            <button
                                onClick={() => setShowEmergencyInfo(true)}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#173F75] hover:bg-blue-50"
                            >
                                <Info size={17} />
                                Panduan Keadaan Darurat
                            </button>
                        </div>

                        <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full bg-white/10 md:flex">
                            <LifeBuoy size={76} strokeWidth={1.3} />
                        </div>
                    </div>
                </section>

                {/* Peringatan */}
                <section className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
                    <AlertTriangle
                        size={22}
                        className="mt-0.5 shrink-0 text-red-600"
                    />
                    <div>
                        <h3 className="text-sm font-bold text-red-800">
                            Dalam kondisi darurat?
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-red-700">
                            Utamakan keselamatan diri. Hubungi layanan
                            darurat resmi sesuai kebutuhan dan cari tempat
                            yang aman. Jangan menunggu respons dari aplikasi
                            SIKAP untuk keadaan yang mengancam keselamatan.
                        </p>
                    </div>
                </section>

                {/* Kontak darurat */}
                <section>
                    <div className="mb-5">
                        <h3 className="text-xl font-bold text-slate-800">
                            Kontak Bantuan Darurat
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Hubungi layanan bantuan sesuai kebutuhanmu.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {emergencyContacts.map((contact) => (
                            <ContactCard
                                key={contact.id}
                                contact={contact}
                                copiedNumber={copiedNumber}
                                onCopy={handleCopy}
                                onCall={handleCall}
                            />
                        ))}
                    </div>
                </section>

                {/* Hak hukum */}
                <section>
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                            <BookOpen size={22} />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Kartu Saku Hak-Hak Hukum
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Kenali hak dasar yang perlu kamu ketahui.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {legalRights.map((right) => {
                            const expanded = expandedRights.includes(right.id);

                            return (
                                <div
                                    key={right.id}
                                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                                >
                                    <button
                                        onClick={() => toggleRight(right.id)}
                                        className="flex w-full items-center justify-between gap-3 p-4 text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#173F75]">
                                                <Scale size={18} />
                                            </div>

                                            <span className="text-sm font-semibold text-slate-700">
                                                {right.judul}
                                            </span>
                                        </div>

                                        {expanded ? (
                                            <ChevronUp
                                                size={19}
                                                className="shrink-0 text-slate-400"
                                            />
                                        ) : (
                                            <ChevronDown
                                                size={19}
                                                className="shrink-0 text-slate-400"
                                            />
                                        )}
                                    </button>

                                    {expanded && (
                                        <div className="border-t border-slate-100 bg-slate-50 p-4">
                                            <p className="text-sm leading-relaxed text-slate-600">
                                                {right.deskripsi}
                                            </p>

                                            <div className="mt-3 rounded-lg bg-blue-50 p-3">
                                                <p className="text-xs font-semibold text-[#173F75]">
                                                    Dasar hukum
                                                </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                                    {right.dasar}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Lokasi aman */}
                <section>
                    <div className="mb-5">
                        <h3 className="text-xl font-bold text-slate-800">
                            Peta Lokasi Bantuan
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Temukan fasilitas medis, hukum, keamanan,
                            dan titik evakuasi.
                        </p>
                    </div>

                    {/* Area peta statis */}
                    <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 p-6">
                        <div className="absolute inset-0 opacity-40">
                            <div className="absolute left-0 top-1/3 h-3 w-full rotate-[-15deg] bg-white" />
                            <div className="absolute left-0 top-2/3 h-3 w-full rotate-[12deg] bg-white" />
                            <div className="absolute left-1/4 top-0 h-full w-3 rotate-[20deg] bg-white" />
                            <div className="absolute left-2/3 top-0 h-full w-3 rotate-[-12deg] bg-white" />
                        </div>

                        <div className="relative z-10 max-w-sm rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#173F75]">
                                <MapPin size={25} />
                            </div>

                            <h4 className="mt-3 font-bold text-slate-800">
                                Peta Lokasi Bantuan
                            </h4>

                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                Tampilan peta interaktif akan diintegrasikan
                                pada tahap pengembangan berikutnya.
                            </p>
                        </div>

                        <span className="absolute left-[15%] top-[20%] rounded-full bg-red-500 p-2 text-white shadow">
                            <HeartPulse size={15} />
                        </span>

                        <span className="absolute right-[18%] top-[25%] rounded-full bg-blue-600 p-2 text-white shadow">
                            <ShieldCheck size={15} />
                        </span>

                        <span className="absolute bottom-[18%] left-[25%] rounded-full bg-green-600 p-2 text-white shadow">
                            <Scale size={15} />
                        </span>

                        <span className="absolute bottom-[20%] right-[20%] rounded-full bg-orange-500 p-2 text-white shadow">
                            <MapPin size={15} />
                        </span>
                    </div>

                    {/* Pencarian lokasi */}
                    <div className="relative mt-5">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari lokasi bantuan..."
                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* Filter lokasi */}
                    <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                                    activeFilter === filter
                                        ? 'bg-[#173F75] text-white'
                                        : 'border border-slate-200 bg-white text-slate-600'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Daftar lokasi */}
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {filteredLocations.map((location) => (
                            <LocationCard
                                key={location.id}
                                location={location}
                                onClick={() => setSelectedLocation(location)}
                            />
                        ))}

                        {filteredLocations.length === 0 && (
                            <div className="col-span-full rounded-xl bg-white p-8 text-center text-sm text-slate-500">
                                Lokasi bantuan tidak ditemukan.
                            </div>
                        )}
                    </div>
                </section>

                {/* Informasi tambahan */}
                <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <div className="flex items-start gap-3">
                        <ShieldCheck
                            size={22}
                            className="mt-0.5 shrink-0 text-[#173F75]"
                        />

                        <div>
                            <h4 className="text-sm font-bold text-[#173F75]">
                                Utamakan Keselamatan
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                Informasi dalam halaman ini merupakan
                                panduan awal. Pastikan memeriksa kembali
                                nomor layanan, alamat, dan ketersediaan
                                fasilitas melalui sumber resmi.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            {/* Modal panduan darurat */}
            {showEmergencyInfo && (
                <InfoModal onClose={() => setShowEmergencyInfo(false)} />
            )}

            {/* Modal lokasi */}
            {selectedLocation && (
                <LocationModal
                    location={selectedLocation}
                    onClose={() => setSelectedLocation(null)}
                />
            )}
        </DashboardLayout>
    );
}

// Kartu kontak
function ContactCard({ contact, copiedNumber, onCopy, onCall }) {
    const Icon = contact.icon;

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-700',
        red: 'bg-red-50 text-red-600',
        orange: 'bg-orange-50 text-orange-600',
        green: 'bg-green-50 text-green-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorClasses[contact.warna]}`}>
                    <Icon size={24} />
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    {contact.kategori}
                </span>
            </div>

            <h4 className="mt-4 text-base font-bold text-slate-800">
                {contact.nama}
            </h4>

            <p className="mt-1 min-h-10 text-xs leading-relaxed text-slate-500">
                {contact.deskripsi}
            </p>

            {contact.nomor ? (
                <>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-3">
                        <span className="text-xl font-bold tracking-wider text-slate-800">
                            {contact.nomor}
                        </span>

                        <button
                            onClick={() => onCopy(contact.nomor)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-[#173F75]"
                            title="Salin nomor"
                        >
                            {copiedNumber === contact.nomor ? (
                                <Check size={18} />
                            ) : (
                                <Copy size={18} />
                            )}
                        </button>
                    </div>

                    <button
                        onClick={() => onCall(contact.nomor)}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F75] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                    >
                        <Phone size={16} />
                        Hubungi Sekarang
                    </button>
                </>
            ) : (
                <a
                    href="https://bphn.go.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F75] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                >
                    <Scale size={16} />
                    Cari Bantuan Hukum
                    <ExternalLink size={14} />
                </a>
            )}
        </div>
    );
}

// Kartu lokasi
function LocationCard({ location, onClick }) {
    const Icon = location.icon;

    const colorClasses = {
        blue: 'bg-blue-50 text-blue-700',
        red: 'bg-red-50 text-red-600',
        orange: 'bg-orange-50 text-orange-600',
        green: 'bg-green-50 text-green-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colorClasses[location.warna]}`}>
                    <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-slate-800">
                        {location.nama}
                    </h4>

                    <span className="mt-1 inline-block text-xs text-slate-400">
                        {location.kategori}
                    </span>
                </div>
            </div>

            <div className="mt-4 flex items-start gap-2">
                <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-slate-400"
                />

                <p className="text-xs leading-relaxed text-slate-500">
                    {location.alamat}
                </p>
            </div>

            <button
                onClick={onClick}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-[#173F75] transition hover:bg-blue-50"
            >
                <Navigation size={16} />
                Lihat Detail
            </button>
        </div>
    );
}

// Modal panduan
function InfoModal({ onClose }) {
    return (
        <ModalWrapper onClose={onClose}>
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800">
                        Panduan Keadaan Darurat
                    </h3>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mt-5 space-y-4">
                    {[
                        'Pastikan kamu berada di tempat yang aman.',
                        'Hubungi layanan darurat sesuai jenis kejadian.',
                        'Sampaikan lokasi dan kondisi secara jelas.',
                        'Ikuti instruksi petugas atau pihak berwenang.',
                        'Hubungi keluarga atau orang terpercaya jika diperlukan.',
                    ].map((item, index) => (
                        <div key={index} className="flex gap-3">
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#173F75]">
                                {index + 1}
                            </div>

                            <p className="pt-1 text-sm leading-relaxed text-slate-600">
                                {item}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </ModalWrapper>
    );
}

// Modal detail lokasi
function LocationModal({ location, onClose }) {
    const Icon = location.icon;

    return (
        <ModalWrapper onClose={onClose}>
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800">
                        Detail Lokasi
                    </h3>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[#173F75]">
                    <Icon size={28} />
                </div>

                <h4 className="mt-4 text-xl font-bold text-slate-800">
                    {location.nama}
                </h4>

                <span className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    {location.kategori}
                </span>

                <div className="mt-5 flex items-start gap-3">
                    <MapPin size={19} className="mt-0.5 text-[#173F75]" />
                    <p className="text-sm leading-relaxed text-slate-600">
                        {location.alamat}
                    </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-500">
                    {location.deskripsi}
                </p>

                <div className="mt-5 rounded-xl bg-orange-50 p-4">
                    <p className="text-xs leading-relaxed text-orange-800">
                        Lokasi ini merupakan data contoh untuk tampilan
                        awal. Verifikasi alamat dan keberadaan fasilitas
                        sebelum menggunakannya.
                    </p>
                </div>
            </div>
        </ModalWrapper>
    );
}

// Wrapper modal
function ModalWrapper({ children, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
}
