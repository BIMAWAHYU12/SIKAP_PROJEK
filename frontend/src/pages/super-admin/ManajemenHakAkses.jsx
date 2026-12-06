
import { useState } from 'react';
import {
    ShieldCheck,
    Users,
    UserCog,
    Crown,
    Check,
    X,
    RotateCcw,
    Save,
    LockKeyhole,
    Info,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';

const hakAksesAwal = [
    {
        id: 'dashboard',
        nama: 'Melihat Dashboard',
        deskripsi: 'Mengakses halaman dashboard sesuai role.',
        kategori: 'Umum',
        user: true,
        admin: true,
        super_admin: true,
    },
    {
        id: 'informasi',
        nama: 'Melihat Informasi Resmi',
        deskripsi: 'Mengakses berita, petisi, dan polling.',
        kategori: 'Informasi Resmi',
        user: true,
        admin: true,
        super_admin: true,
    },
    {
        id: 'kelola_informasi',
        nama: 'Mengelola Informasi',
        deskripsi: 'Membuat, mengubah, dan menghapus informasi.',
        kategori: 'Informasi Resmi',
        user: false,
        admin: true,
        super_admin: true,
    },
    {
        id: 'media_sosial',
        nama: 'Mengakses Media Sosial',
        deskripsi: 'Melihat dan berinteraksi dengan postingan warga.',
        kategori: 'Media Sosial',
        user: true,
        admin: true,
        super_admin: true,
    },
    {
        id: 'moderasi',
        nama: 'Moderasi Postingan',
        deskripsi: 'Meninjau, menyembunyikan, dan menghapus postingan.',
        kategori: 'Media Sosial',
        user: false,
        admin: true,
        super_admin: true,
    },
    {
        id: 'panggung_aksi',
        nama: 'Mengakses Panggung Aksi',
        deskripsi: 'Melihat agenda dan kegiatan publik.',
        kategori: 'Panggung Aksi',
        user: true,
        admin: true,
        super_admin: true,
    },
    {
        id: 'kelola_aksi',
        nama: 'Mengelola Panggung Aksi',
        deskripsi: 'Membuat dan mengelola agenda kegiatan.',
        kategori: 'Panggung Aksi',
        user: false,
        admin: true,
        super_admin: true,
    },
    {
        id: 'bantuan',
        nama: 'Mengakses Bantuan Darurat',
        deskripsi: 'Melihat informasi kontak dan lokasi bantuan.',
        kategori: 'Bantuan Darurat',
        user: true,
        admin: true,
        super_admin: true,
    },
    {
        id: 'kelola_bantuan',
        nama: 'Mengelola Bantuan Darurat',
        deskripsi: 'Mengelola kontak dan lokasi bantuan.',
        kategori: 'Bantuan Darurat',
        user: false,
        admin: true,
        super_admin: true,
    },
    {
        id: 'manajemen_pengguna',
        nama: 'Manajemen Pengguna',
        deskripsi: 'Melihat dan mengelola akun pengguna.',
        kategori: 'Manajemen Sistem',
        user: false,
        admin: false,
        super_admin: true,
    },
    {
        id: 'manajemen_admin',
        nama: 'Manajemen Administrator',
        deskripsi: 'Menambahkan dan mengelola akun administrator.',
        kategori: 'Manajemen Sistem',
        user: false,
        admin: false,
        super_admin: true,
    },
    {
        id: 'hak_akses',
        nama: 'Mengatur Hak Akses',
        deskripsi: 'Mengatur izin akses setiap role.',
        kategori: 'Manajemen Sistem',
        user: false,
        admin: false,
        super_admin: true,
    },
    {
        id: 'laporan',
        nama: 'Melihat Laporan Sistem',
        deskripsi: 'Mengakses laporan dan statistik sistem.',
        kategori: 'Manajemen Sistem',
        user: false,
        admin: false,
        super_admin: true,
    },
    {
        id: 'pengaturan',
        nama: 'Pengaturan Sistem',
        deskripsi: 'Mengubah konfigurasi sistem.',
        kategori: 'Manajemen Sistem',
        user: false,
        admin: false,
        super_admin: true,
    },
];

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
        deskripsi: 'Pengelola konten dan aktivitas platform.',
        icon: UserCog,
        warna: 'orange',
    },
    super_admin: {
        nama: 'Super Administrator',
        kode: 'SUPER ADMIN',
        deskripsi: 'Memiliki kendali penuh terhadap sistem.',
        icon: Crown,
        warna: 'purple',
    },
};

const kategoriUrutan = [
    'Umum',
    'Informasi Resmi',
    'Media Sosial',
    'Panggung Aksi',
    'Bantuan Darurat',
    'Manajemen Sistem',
];

export default function ManajemenHakAkses() {
    const [hakAkses, setHakAkses] = useState(hakAksesAwal);
    const [roleAktif, setRoleAktif] = useState('admin');
    const [notifikasi, setNotifikasi] = useState('');

    const role = roleInfo[roleAktif];

    const jumlahIzin = hakAkses.filter(item => item[roleAktif]).length;

    const ubahHakAkses = (id) => {
        if (roleAktif === 'super_admin') {
            setNotifikasi('Hak akses Super Administrator tidak dapat diubah.');
            setTimeout(() => setNotifikasi(''), 3000);
            return;
        }

        setHakAkses(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, [roleAktif]: !item[roleAktif] }
                    : item
            )
        );
    };

    const simpanPerubahan = () => {
        setNotifikasi('Perubahan hak akses berhasil disimpan sementara.');
        setTimeout(() => setNotifikasi(''), 3000);
    };

    const resetHakAkses = () => {
        if (!window.confirm('Kembalikan hak akses ke pengaturan awal?')) return;

        setHakAkses(hakAksesAwal);
        setNotifikasi('Hak akses berhasil dikembalikan ke pengaturan awal.');
        setTimeout(() => setNotifikasi(''), 3000);
    };

    return (
        <DashboardLayout
            title="Manajemen Hak Akses"
            subtitle="Atur izin dan kewenangan setiap role pengguna SIKAP."
        >
            <div className="space-y-6">

                {notifikasi && (
                    <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
                        <Info size={18} />
                        {notifikasi}
                    </div>
                )}

                {/* Statistik */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {Object.entries(roleInfo).map(([key, item]) => {
                        const Icon = item.icon;
                        const total = hakAkses.filter(data => data[key]).length;

                        return (
                            <button
                                key={key}
                                onClick={() => setRoleAktif(key)}
                                className={`rounded-2xl border bg-white p-5 text-left transition ${
                                    roleAktif === key
                                        ? 'border-blue-500 ring-2 ring-blue-100'
                                        : 'border-slate-200 hover:border-blue-300'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                        <Icon size={22} />
                                    </div>
                                    {roleAktif === key && (
                                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                            Dipilih
                                        </span>
                                    )}
                                </div>

                                <h3 className="mt-4 font-bold text-slate-800">
                                    {item.nama}
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    {item.deskripsi}
                                </p>
                                <div className="mt-4 border-t border-slate-100 pt-3">
                                    <span className="text-2xl font-bold text-slate-800">
                                        {total}
                                    </span>
                                    <span className="ml-2 text-sm text-slate-500">
                                        dari {hakAkses.length} izin aktif
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Informasi role */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <ShieldCheck size={25} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Pengaturan {role.nama}
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Role: {role.kode}
                                </p>
                            </div>
                        </div>

                        <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                            {jumlahIzin} izin aktif
                        </span>
                    </div>

                    <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                        <Info size={17} className="mt-0.5 shrink-0" />
                        {roleAktif === 'super_admin'
                            ? 'Role Super Administrator memiliki akses penuh dan pengaturannya dikunci.'
                            : 'Aktifkan atau nonaktifkan izin sesuai kewenangan role yang dipilih.'}
                    </div>
                </div>

                {/* Daftar izin */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-bold text-slate-800">
                                Daftar Izin Akses
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Pengaturan izin untuk {role.nama}
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {kategoriUrutan.map(kategori => {
                            const items = hakAkses.filter(
                                item => item.kategori === kategori
                            );

                            if (!items.length) return null;

                            return (
                                <div key={kategori}>
                                    <div className="bg-slate-50 px-5 py-3">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                            {kategori}
                                        </h4>
                                    </div>

                                    {items.map(item => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                                        >
                                            <div>
                                                <p className="font-semibold text-slate-800">
                                                    {item.nama}
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    {item.deskripsi}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => ubahHakAkses(item.id)}
                                                disabled={roleAktif === 'super_admin'}
                                                className={`flex w-fit items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                                    item[roleAktif]
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-slate-100 text-slate-500'
                                                }`}
                                            >
                                                {item[roleAktif] ? (
                                                    <>
                                                        <Check size={15} />
                                                        Aktif
                                                    </>
                                                ) : (
                                                    <>
                                                        <X size={15} />
                                                        Nonaktif
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-slate-50 p-5 sm:flex-row">
                        <button
                            onClick={resetHakAkses}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                        >
                            <RotateCcw size={17} />
                            Reset Pengaturan
                        </button>

                        <button
                            onClick={simpanPerubahan}
                            disabled={roleAktif === 'super_admin'}
                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save size={17} />
                            Simpan Perubahan
                        </button>
                    </div>
                </div>

                {/* Catatan */}
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-3">
                        <LockKeyhole size={19} className="mt-0.5 shrink-0 text-amber-700" />
                        <div>
                            <h4 className="font-semibold text-amber-900">
                                Catatan Keamanan
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                Saat ini pengaturan hak akses masih menggunakan
                                data simulasi frontend. Pembatasan akses yang
                                sebenarnya wajib diterapkan dan divalidasi di
                                backend Laravel agar tidak dapat dilewati melalui
                                browser.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
