
import {
    ShieldCheck,
    Users,
    UserCog,
    Crown,
    Check,
    X,
    LockKeyhole,
    Info,
    LayoutDashboard,
    Newspaper,
    MessageSquare,
    CalendarDays,
    Siren,
    UserRound,
    Settings,
    FileText,
    UserPlus,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout';

const roleInfo = {
    user: {
        nama: 'Warga',
        kode: 'USER',
        deskripsi: 'Pengguna umum yang berpartisipasi dalam layanan publik.',
        icon: Users,
        warna: 'blue',
    },
    admin: {
        nama: 'Administrator',
        kode: 'ADMIN',
        deskripsi: 'Pengelola konten dan aktivitas platform SIKAP.',
        icon: UserCog,
        warna: 'orange',
    },
    super_admin: {
        nama: 'Super Administrator',
        kode: 'SUPER ADMIN',
        deskripsi: 'Memiliki kendali pengelolaan administrator dan sistem.',
        icon: Crown,
        warna: 'purple',
    },
};

const hakAkses = [
    {
        kategori: 'Umum',
        icon: LayoutDashboard,
        items: [
            {
                nama: 'Dashboard',
                deskripsi: 'Melihat ringkasan informasi dan aktivitas sistem.',
                user: true,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Akun Saya',
                deskripsi: 'Melihat dan mengelola informasi akun pribadi.',
                user: true,
                admin: true,
                super_admin: true,
            },
        ],
    },
    {
        kategori: 'Informasi Resmi',
        icon: Newspaper,
        items: [
            {
                nama: 'Melihat Informasi Resmi',
                deskripsi: 'Mengakses berita dan informasi publik.',
                user: true,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Mengelola Informasi',
                deskripsi: 'Membuat, mengubah, dan menghapus konten informasi.',
                user: false,
                admin: true,
                super_admin: true,
            },
        ],
    },
    {
        kategori: 'Media Sosial',
        icon: MessageSquare,
        items: [
            {
                nama: 'Mengakses Media Sosial',
                deskripsi: 'Melihat dan berinteraksi dengan postingan.',
                user: true,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Mengelola Postingan',
                deskripsi: 'Membuat dan mengelola postingan.',
                user: false,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Moderasi Postingan',
                deskripsi: 'Meninjau dan menangani laporan atau konten bermasalah.',
                user: false,
                admin: true,
                super_admin: true,
            },
        ],
    },
    {
        kategori: 'Panggung Aksi',
        icon: CalendarDays,
        items: [
            {
                nama: 'Mengakses Panggung Aksi',
                deskripsi: 'Melihat agenda dan kegiatan publik.',
                user: true,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Mengelola Kegiatan',
                deskripsi: 'Membuat, mengubah, dan mengelola agenda kegiatan.',
                user: false,
                admin: true,
                super_admin: true,
            },
        ],
    },
    {
        kategori: 'Bantuan Darurat',
        icon: Siren,
        items: [
            {
                nama: 'Mengakses Bantuan Darurat',
                deskripsi: 'Melihat informasi kontak dan layanan bantuan.',
                user: true,
                admin: true,
                super_admin: true,
            },
        ],
    },
    {
        kategori: 'Manajemen Sistem',
        icon: Settings,
        items: [
            {
                nama: 'Melihat Laporan Sistem',
                deskripsi: 'Mengakses laporan dan data aktivitas platform.',
                user: false,
                admin: true,
                super_admin: true,
            },
            {
                nama: 'Manajemen Pengguna',
                deskripsi: 'Melihat dan mengelola akun warga.',
                user: false,
                admin: false,
                super_admin: true,
            },
            {
                nama: 'Manajemen Administrator',
                deskripsi: 'Menambahkan, mengubah, dan menghapus akun admin.',
                user: false,
                admin: false,
                super_admin: true,
            },
            {
                nama: 'Manajemen Hak Akses',
                deskripsi: 'Melihat pembagian kewenangan setiap role.',
                user: false,
                admin: false,
                super_admin: true,
            },
        ],
    },
];

const semuaIzin = hakAkses.flatMap((kategori) => kategori.items);

function RoleCard({ roleKey, selected }) {
    const role = roleInfo[roleKey];
    const Icon = role.icon;
    const totalIzin = semuaIzin.filter((item) => item[roleKey]).length;

    const warna = {
        blue: {
            icon: 'bg-blue-50 text-blue-700',
            border: 'border-blue-500 ring-2 ring-blue-100',
        },
        orange: {
            icon: 'bg-orange-50 text-orange-700',
            border: 'border-orange-500 ring-2 ring-orange-100',
        },
        purple: {
            icon: 'bg-purple-50 text-purple-700',
            border: 'border-purple-500 ring-2 ring-purple-100',
        },
    };

    return (
        <div
            className={`rounded-2xl border bg-white p-5 shadow-sm ${
                selected ? warna[role.warna].border : 'border-slate-200'
            }`}
        >
            <div className="flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${warna[role.warna].icon}`}>
                    <Icon size={24} />
                </div>

                {selected && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        Role Anda
                    </span>
                )}
            </div>

            <h3 className="mt-4 font-bold text-slate-800">
                {role.nama}
            </h3>

            <p className="mt-1 text-xs font-semibold tracking-wide text-slate-400">
                {role.kode}
            </p>

            <p className="mt-3 min-h-10 text-sm leading-relaxed text-slate-500">
                {role.deskripsi}
            </p>

            <div className="mt-4 border-t border-slate-100 pt-3">
                <span className="text-2xl font-bold text-slate-800">
                    {totalIzin}
                </span>
                <span className="ml-2 text-sm text-slate-500">
                    dari {semuaIzin.length} hak akses
                </span>
            </div>
        </div>
    );
}

function StatusAkses({ aktif }) {
    return aktif ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            <Check size={14} />
            Diizinkan
        </span>
    ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
            <X size={14} />
            Tidak Diizinkan
        </span>
    );
}

export default function ManajemenHakAkses() {
    const roleAktif = 'super_admin';

    return (
        <DashboardLayout
            title="Manajemen Hak Akses"
            subtitle="Informasi pembagian kewenangan setiap role pengguna SIKAP."
        >
            <div className="space-y-6">

                {/* HEADER */}
                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Pembagian Hak Akses
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Lihat kewenangan masing-masing role dalam menggunakan fitur SIKAP.
                    </p>
                </div>

                {/* ROLE CARDS */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {Object.keys(roleInfo).map((key) => (
                        <RoleCard
                            key={key}
                            roleKey={key}
                            selected={key === roleAktif}
                        />
                    ))}
                </div>

                {/* INFORMASI */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-white p-2 text-blue-700">
                            <ShieldCheck size={22} />
                        </div>

                        <div>
                            <h3 className="font-bold text-blue-900">
                                Tentang Hak Akses SIKAP
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-blue-800">
                                Setiap role memiliki kewenangan yang berbeda.
                                Warga menggunakan layanan publik, Administrator
                                mengelola operasional platform, sedangkan Super
                                Administrator memiliki kewenangan pengelolaan
                                akun administrator dan pengguna.
                            </p>
                        </div>
                    </div>
                </div>

                {/* MATRIX TABLE */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 p-5">
                        <h3 className="font-bold text-slate-800">
                            Matriks Hak Akses
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Perbandingan kewenangan berdasarkan role pengguna.
                        </p>
                    </div>

                    {hakAkses.map((kategori) => {
                        const Icon = kategori.icon;

                        return (
                            <div key={kategori.kategori}>
                                <div className="flex items-center gap-2 bg-slate-50 px-5 py-3">
                                    <Icon size={17} className="text-blue-700" />
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                        {kategori.kategori}
                                    </h4>
                                </div>

                                <div className="divide-y divide-slate-100">
                                    {kategori.items.map((item) => (
                                        <div
                                            key={item.nama}
                                            className="grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center"
                                        >
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {item.nama}
                                                </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                                    {item.deskripsi}
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-3 gap-2">
                                                {Object.keys(roleInfo).map((key) => (
                                                    <div
                                                        key={key}
                                                        className="flex flex-col items-center gap-2"
                                                    >
                                                        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                                                            {roleInfo[key].kode}
                                                        </span>
                                                        <StatusAkses aktif={item[key]} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* KETERANGAN */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                    <div className="flex items-start gap-3">
                        <LockKeyhole size={20} className="mt-0.5 shrink-0 text-amber-700" />

                        <div>
                            <h3 className="font-bold text-amber-900">
                                Informasi Keamanan
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                Halaman ini berfungsi sebagai informasi pembagian
                                hak akses, bukan pengaturan permission secara
                                langsung. Pembatasan akses sebenarnya tetap
                                diterapkan melalui autentikasi, role, dan
                                middleware pada backend Laravel.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
