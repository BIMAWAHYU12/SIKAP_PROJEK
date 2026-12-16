
import { useMemo, useState } from 'react';
import {
    Activity,
    Search,
    Filter,
    Eye,
    X,
    Clock,
    User,
    ShieldCheck,
    AlertTriangle,
    LogIn,
    FileText,
    MessageSquare,
    Users,
    Settings,
    CalendarDays,
    RefreshCw,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';

const aktivitasAwal = [
    {
        id: 1,
        nama: 'Andi Saputra',
        email: 'andi@email.com',
        role: 'admin',
        aktivitas: 'Membuat informasi resmi',
        kategori: 'Informasi',
        detail: 'Membuat berita berjudul "Program Peningkatan Fasilitas Pendidikan".',
        waktu: '2026-12-06T07:30:00',
        status: 'berhasil',
        ip: '192.168.1.10',
    },
    {
        id: 2,
        nama: 'Siti Rahmawati',
        email: 'siti@email.com',
        role: 'user',
        aktivitas: 'Membuat postingan',
        kategori: 'Media Sosial',
        detail: 'Membuat postingan aspirasi mengenai kondisi jalan rusak.',
        waktu: '2026-12-06T07:15:00',
        status: 'berhasil',
        ip: '192.168.1.15',
    },
    {
        id: 3,
        nama: 'Bima Wahyu',
        email: 'bima@email.com',
        role: 'super_admin',
        aktivitas: 'Mengubah hak akses',
        kategori: 'Sistem',
        detail: 'Mengubah konfigurasi izin akses untuk role Administrator.',
        waktu: '2026-12-06T06:50:00',
        status: 'berhasil',
        ip: '192.168.1.20',
    },
    {
        id: 4,
        nama: 'Budi Santoso',
        email: 'budi@email.com',
        role: 'user',
        aktivitas: 'Login gagal',
        kategori: 'Autentikasi',
        detail: 'Percobaan login gagal karena email atau kata sandi tidak sesuai.',
        waktu: '2026-12-06T06:30:00',
        status: 'mencurigakan',
        ip: '103.20.10.25',
    },
    {
        id: 5,
        nama: 'Dewi Anggraini',
        email: 'dewi@email.com',
        role: 'admin',
        aktivitas: 'Memoderasi postingan',
        kategori: 'Moderasi',
        detail: 'Menyembunyikan postingan yang dilaporkan oleh pengguna.',
        waktu: '2026-12-05T16:45:00',
        status: 'berhasil',
        ip: '192.168.1.12',
    },
    {
        id: 6,
        nama: 'Rizky Pratama',
        email: 'rizky@email.com',
        role: 'user',
        aktivitas: 'Mengisi polling',
        kategori: 'Partisipasi',
        detail: 'Mengirimkan suara pada polling kebijakan fasilitas umum.',
        waktu: '2026-12-05T15:20:00',
        status: 'berhasil',
        ip: '192.168.1.18',
    },
    {
        id: 7,
        nama: 'Andi Saputra',
        email: 'andi@email.com',
        role: 'admin',
        aktivitas: 'Menghapus informasi',
        kategori: 'Informasi',
        detail: 'Menghapus informasi yang sudah tidak berlaku.',
        waktu: '2026-12-05T14:10:00',
        status: 'berhasil',
        ip: '192.168.1.10',
    },
    {
        id: 8,
        nama: 'Nadia Putri',
        email: 'nadia@email.com',
        role: 'user',
        aktivitas: 'Login gagal',
        kategori: 'Autentikasi',
        detail: 'Percobaan login gagal berulang kali.',
        waktu: '2026-12-05T12:30:00',
        status: 'mencurigakan',
        ip: '103.20.10.25',
    },
    {
        id: 9,
        nama: 'Bima Wahyu',
        email: 'bima@email.com',
        role: 'super_admin',
        aktivitas: 'Menambahkan administrator',
        kategori: 'Manajemen Pengguna',
        detail: 'Menambahkan akun administrator baru ke dalam sistem.',
        waktu: '2026-12-04T10:00:00',
        status: 'berhasil',
        ip: '192.168.1.20',
    },
    {
        id: 10,
        nama: 'Fajar Hidayat',
        email: 'fajar@email.com',
        role: 'user',
        aktivitas: 'Mengirim laporan',
        kategori: 'Partisipasi',
        detail: 'Mengirim laporan terkait fasilitas umum.',
        waktu: '2026-12-04T09:15:00',
        status: 'berhasil',
        ip: '192.168.1.30',
    },
];

const formatWaktu = (waktu) => {
    return new Date(waktu).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const formatRelatif = (waktu) => {
    const selisih = Math.max(0, Date.now() - new Date(waktu).getTime());
    const menit = Math.floor(selisih / 60000);

    if (menit < 1) return 'Baru saja';
    if (menit < 60) return `${menit} menit lalu`;

    const jam = Math.floor(menit / 60);
    if (jam < 24) return `${jam} jam lalu`;

    const hari = Math.floor(jam / 24);
    return `${hari} hari lalu`;
};

const roleLabel = {
    user: 'Warga',
    admin: 'Administrator',
    super_admin: 'Super Admin',
};

function RoleBadge({ role }) {
    const warna = {
        user: 'bg-blue-50 text-blue-700',
        admin: 'bg-orange-50 text-orange-700',
        super_admin: 'bg-purple-50 text-purple-700',
    };

    return (
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${warna[role] || 'bg-slate-100 text-slate-600'}`}>
            {roleLabel[role] || role}
        </span>
    );
}

function StatusBadge({ status }) {
    if (status === 'mencurigakan') {
        return (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                <AlertTriangle size={13} />
                Mencurigakan
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
            <ShieldCheck size={13} />
            Berhasil
        </span>
    );
}

function StatCard({ title, value, description, icon: Icon, color }) {
    const warna = {
        blue: 'bg-blue-50 text-blue-700',
        green: 'bg-green-50 text-green-700',
        red: 'bg-red-50 text-red-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{title}</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-800">
                        {value}
                    </h3>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${warna[color]}`}>
                    <Icon size={23} />
                </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">{description}</p>
        </div>
    );
}

function DetailModal({ data, onClose }) {
    if (!data) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 p-5">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">
                            Detail Aktivitas
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Informasi lengkap riwayat aktivitas
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-4 p-5">
                    <div className="rounded-xl bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Aktivitas
                        </p>
                        <p className="mt-2 font-bold text-slate-800">
                            {data.aktivitas}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {data.detail}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-slate-500">Nama pengguna</p>
                            <p className="mt-1 font-semibold text-slate-800">{data.nama}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Email</p>
                            <p className="mt-1 break-all font-semibold text-slate-800">{data.email}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Role</p>
                            <div className="mt-1">
                                <RoleBadge role={data.role} />
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Kategori</p>
                            <p className="mt-1 font-semibold text-slate-800">{data.kategori}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Waktu kejadian</p>
                            <p className="mt-1 font-semibold text-slate-800">{formatWaktu(data.waktu)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Alamat IP</p>
                            <p className="mt-1 font-semibold text-slate-800">{data.ip}</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-sm text-slate-500">Status aktivitas</span>
                        <StatusBadge status={data.status} />
                    </div>
                </div>

                <div className="border-t border-slate-200 p-5">
                    <button
                        onClick={onClose}
                        className="w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function MonitoringAktivitas() {
    const [aktivitas, setAktivitas] = useState(aktivitasAwal);
    const [pencarian, setPencarian] = useState('');
    const [filterRole, setFilterRole] = useState('semua');
    const [filterKategori, setFilterKategori] = useState('semua');
    const [filterStatus, setFilterStatus] = useState('semua');
    const [tanggal, setTanggal] = useState('');
    const [aktivitasTerpilih, setAktivitasTerpilih] = useState(null);

    const hasilFilter = useMemo(() => {
        return aktivitas.filter(item => {
            const cocokCari =
                item.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
                item.email.toLowerCase().includes(pencarian.toLowerCase()) ||
                item.aktivitas.toLowerCase().includes(pencarian.toLowerCase());

            const cocokRole = filterRole === 'semua' || item.role === filterRole;
            const cocokKategori = filterKategori === 'semua' || item.kategori === filterKategori;
            const cocokStatus = filterStatus === 'semua' || item.status === filterStatus;
            const cocokTanggal = !tanggal || item.waktu.slice(0, 10) === tanggal;

            return cocokCari && cocokRole && cocokKategori && cocokStatus && cocokTanggal;
        });
    }, [aktivitas, pencarian, filterRole, filterKategori, filterStatus, tanggal]);

    const hariIni = new Date().toISOString().slice(0, 10);
    const totalHariIni = aktivitas.filter(item => item.waktu.slice(0, 10) === hariIni).length;
    const totalMencurigakan = aktivitas.filter(item => item.status === 'mencurigakan').length;

    const resetFilter = () => {
        setPencarian('');
        setFilterRole('semua');
        setFilterKategori('semua');
        setFilterStatus('semua');
        setTanggal('');
    };

    const muatUlang = () => {
        setAktivitas(aktivitasAwal);
        resetFilter();
        setAktivitasTerpilih(null);
    };

    return (
        <DashboardLayout
            title="Monitoring Aktivitas"
            subtitle="Pantau riwayat aktivitas dan keamanan sistem SIKAP."
        >
            <div className="space-y-6">

                {/* Statistik */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <StatCard
                        title="Total Aktivitas"
                        value={aktivitas.length}
                        description="Seluruh aktivitas dalam data simulasi"
                        icon={Activity}
                        color="blue"
                    />
                    <StatCard
                        title="Aktivitas Hari Ini"
                        value={totalHariIni}
                        description="Aktivitas yang tercatat hari ini"
                        icon={CalendarDays}
                        color="green"
                    />
                    <StatCard
                        title="Perlu Perhatian"
                        value={totalMencurigakan}
                        description="Aktivitas yang ditandai mencurigakan"
                        icon={AlertTriangle}
                        color="red"
                    />
                </div>

                {/* Filter */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-bold text-slate-800">Riwayat Aktivitas</h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Cari dan filter aktivitas yang tercatat.
                            </p>
                        </div>
                        <button
                            onClick={muatUlang}
                            className="flex w-fit items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                        >
                            <RefreshCw size={16} />
                            Muat Ulang
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
                        <div className="relative xl:col-span-2">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                value={pencarian}
                                onChange={e => setPencarian(e.target.value)}
                                placeholder="Cari nama atau aktivitas..."
                                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <select
                            value={filterRole}
                            onChange={e => setFilterRole(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="semua">Semua Role</option>
                            <option value="user">Warga</option>
                            <option value="admin">Administrator</option>
                            <option value="super_admin">Super Admin</option>
                        </select>

                        <select
                            value={filterKategori}
                            onChange={e => setFilterKategori(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="semua">Semua Kategori</option>
                            <option value="Autentikasi">Autentikasi</option>
                            <option value="Informasi">Informasi</option>
                            <option value="Media Sosial">Media Sosial</option>
                            <option value="Moderasi">Moderasi</option>
                            <option value="Partisipasi">Partisipasi</option>
                            <option value="Manajemen Pengguna">Manajemen Pengguna</option>
                            <option value="Sistem">Sistem</option>
                        </select>

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="semua">Semua Status</option>
                            <option value="berhasil">Berhasil</option>
                            <option value="mencurigakan">Mencurigakan</option>
                        </select>
                    </div>

                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={17} className="text-slate-400" />
                            <input
                                type="date"
                                value={tanggal}
                                onChange={e => setTanggal(e.target.value)}
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
                            />
                        </div>

                        <button
                            onClick={resetFilter}
                            className="w-fit text-sm font-semibold text-blue-700 hover:text-blue-900"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>

                {/* Daftar aktivitas */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                        <div>
                            <h3 className="font-bold text-slate-800">Daftar Aktivitas</h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Menampilkan {hasilFilter.length} dari {aktivitas.length} aktivitas
                            </p>
                        </div>
                        <Filter size={20} className="text-slate-400" />
                    </div>

                    {hasilFilter.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <Activity size={38} className="mx-auto text-slate-300" />
                            <h4 className="mt-3 font-semibold text-slate-700">
                                Aktivitas tidak ditemukan
                            </h4>
                            <p className="mt-1 text-sm text-slate-500">
                                Coba ubah kata kunci atau filter pencarian.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {hasilFilter.map(item => (
                                <div
                                    key={item.id}
                                    className="flex flex-col gap-4 px-5 py-4 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
                                >
                                    <div className="flex min-w-0 items-start gap-3">
                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                            item.status === 'mencurigakan'
                                                ? 'bg-red-50 text-red-600'
                                                : 'bg-blue-50 text-blue-700'
                                        }`}>
                                            {item.kategori === 'Autentikasi' ? (
                                                <LogIn size={19} />
                                            ) : item.kategori === 'Informasi' ? (
                                                <FileText size={19} />
                                            ) : item.kategori === 'Media Sosial' || item.kategori === 'Moderasi' ? (
                                                <MessageSquare size={19} />
                                            ) : item.kategori === 'Manajemen Pengguna' ? (
                                                <Users size={19} />
                                            ) : item.kategori === 'Sistem' ? (
                                                <Settings size={19} />
                                            ) : (
                                                <Activity size={19} />
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="font-semibold text-slate-800">
                                                {item.aktivitas}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-600">
                                                {item.nama}
                                            </p>
                                            <div className="mt-2 flex flex-wrap items-center gap-2">
                                                <RoleBadge role={item.role} />
                                                <StatusBadge status={item.status} />
                                                <span className="text-xs text-slate-400">
                                                    {item.kategori}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 md:justify-end">
                                        <div className="text-left md:text-right">
                                            <p className="flex items-center gap-1 text-xs text-slate-500 md:justify-end">
                                                <Clock size={13} />
                                                {formatRelatif(item.waktu)}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {formatWaktu(item.waktu)}
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setAktivitasTerpilih(item)}
                                            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                        >
                                            <Eye size={16} />
                                            Detail
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Catatan */}
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-700" />
                        <div>
                            <h4 className="font-semibold text-amber-900">
                                Catatan Monitoring
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                Data aktivitas pada halaman ini masih berupa simulasi.
                                Alamat IP dan aktivitas mencurigakan merupakan contoh,
                                bukan hasil pemantauan pengguna secara nyata. Nantinya
                                riwayat akan diambil dari log aktivitas backend Laravel.
                            </p>
                        </div>
                    </div>
                </div>

                <DetailModal
                    data={aktivitasTerpilih}
                    onClose={() => setAktivitasTerpilih(null)}
                />
            </div>
        </DashboardLayout>
    );
}
