
import { useState } from 'react';
import {
    Settings,
    Landmark,
    ShieldCheck,
    Bell,
    Mail,
    Globe,
    Save,
    RotateCcw,
    Info,
    LockKeyhole,
    Eye,
    EyeOff,
    CheckCircle2,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';

const pengaturanAwal = {
    namaAplikasi: 'SIKAP',
    namaLengkap: 'Sistem Informasi Kebijakan dan Aspirasi Publik',
    deskripsi: 'Platform digital untuk menyampaikan aspirasi dan mengakses informasi publik.',
    email: 'admin@sikap.id',
    telepon: '021-12345678',
    website: 'https://sikap.id',
    alamat: 'Indonesia',
    pemeliharaan: false,
    verifikasiEmail: true,
    batasLogin: true,
    durasiSesi: '60',
    notifikasiLogin: true,
    notifikasiLaporan: true,
    notifikasiPengguna: true,
    notifikasiSistem: true,
};

function Toggle({ checked, onChange, label, description }) {
    return (
        <div className="flex items-center justify-between gap-4 py-4">
            <div>
                <p className="font-semibold text-slate-800">{label}</p>
                {description && (
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                )}
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    checked ? 'bg-blue-700' : 'bg-slate-300'
                }`}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        checked ? 'left-6' : 'left-1'
                    }`}
                />
            </button>
        </div>
    );
}

function InputField({ label, value, onChange, placeholder, type = 'text', description }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {description && (
                <p className="mt-1.5 text-xs text-slate-500">{description}</p>
            )}
        </div>
    );
}

function SectionCard({ icon: Icon, title, description, children }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 border-b border-slate-100 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={21} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                </div>
            </div>
            <div className="space-y-5 p-5">{children}</div>
        </section>
    );
}

export default function PengaturanSistem() {
    const [pengaturan, setPengaturan] = useState(pengaturanAwal);
    const [tabAktif, setTabAktif] = useState('umum');
    const [notifikasi, setNotifikasi] = useState('');
    const [passwordTerlihat, setPasswordTerlihat] = useState(false);

    const ubahNilai = (field, value) => {
        setPengaturan(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const simpanPengaturan = () => {
        if (!pengaturan.namaAplikasi.trim() || !pengaturan.email.trim()) {
            setNotifikasi('Nama aplikasi dan email wajib diisi.');
            setTimeout(() => setNotifikasi(''), 3000);
            return;
        }

        setNotifikasi('Pengaturan berhasil disimpan sementara.');
        setTimeout(() => setNotifikasi(''), 3000);
    };

    const resetPengaturan = () => {
        if (!window.confirm('Yakin ingin mengembalikan semua pengaturan ke nilai awal?')) {
            return;
        }

        setPengaturan(pengaturanAwal);
        setNotifikasi('Pengaturan berhasil dikembalikan.');
        setTimeout(() => setNotifikasi(''), 3000);
    };

    const tabs = [
        { id: 'umum', label: 'Umum', icon: Landmark },
        { id: 'keamanan', label: 'Keamanan', icon: ShieldCheck },
        { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
    ];

    return (
        <DashboardLayout
            title="Pengaturan Sistem"
            subtitle="Kelola konfigurasi dan preferensi utama platform SIKAP."
        >
            <div className="space-y-6">

                {notifikasi && (
                    <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
                        <CheckCircle2 size={18} />
                        {notifikasi}
                    </div>
                )}

                {/* Tab navigasi */}
                <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">
                    {tabs.map(tab => {
                        const Icon = tab.icon;

                        return (
                            <button
                                key={tab.id}
                                onClick={() => setTabAktif(tab.id)}
                                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                                    tabAktif === tab.id
                                        ? 'bg-blue-700 text-white'
                                        : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                <Icon size={17} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Pengaturan umum */}
                {tabAktif === 'umum' && (
                    <div className="space-y-6">
                        <SectionCard
                            icon={Landmark}
                            title="Identitas Aplikasi"
                            description="Informasi dasar platform SIKAP."
                        >
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <InputField
                                    label="Nama Aplikasi"
                                    value={pengaturan.namaAplikasi}
                                    onChange={value => ubahNilai('namaAplikasi', value)}
                                />
                                <InputField
                                    label="Nama Lengkap Aplikasi"
                                    value={pengaturan.namaLengkap}
                                    onChange={value => ubahNilai('namaLengkap', value)}
                                />
                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Deskripsi Aplikasi
                                    </label>
                                    <textarea
                                        rows="3"
                                        value={pengaturan.deskripsi}
                                        onChange={e => ubahNilai('deskripsi', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard
                            icon={Globe}
                            title="Informasi Kontak"
                            description="Kontak resmi pengelola platform."
                        >
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <InputField
                                    label="Email Resmi"
                                    type="email"
                                    value={pengaturan.email}
                                    onChange={value => ubahNilai('email', value)}
                                />
                                <InputField
                                    label="Nomor Telepon"
                                    value={pengaturan.telepon}
                                    onChange={value => ubahNilai('telepon', value)}
                                />
                                <InputField
                                    label="Website"
                                    value={pengaturan.website}
                                    onChange={value => ubahNilai('website', value)}
                                />
                                <InputField
                                    label="Alamat"
                                    value={pengaturan.alamat}
                                    onChange={value => ubahNilai('alamat', value)}
                                />
                            </div>
                        </SectionCard>

                        <SectionCard
                            icon={Settings}
                            title="Status Sistem"
                            description="Pengaturan ketersediaan layanan."
                        >
                            <Toggle
                                label="Mode Pemeliharaan"
                                description="Batasi akses pengguna saat sistem sedang diperbaiki."
                                checked={pengaturan.pemeliharaan}
                                onChange={value => ubahNilai('pemeliharaan', value)}
                            />

                            {pengaturan.pemeliharaan && (
                                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                    Mode pemeliharaan aktif pada simulasi ini. Belum memengaruhi akses aplikasi sebenarnya.
                                </div>
                            )}
                        </SectionCard>
                    </div>
                )}

                {/* Pengaturan keamanan */}
                {tabAktif === 'keamanan' && (
                    <div className="space-y-6">
                        <SectionCard
                            icon={ShieldCheck}
                            title="Keamanan Akun"
                            description="Atur kebijakan keamanan autentikasi pengguna."
                        >
                            <Toggle
                                label="Verifikasi Email"
                                description="Mewajibkan pengguna melakukan verifikasi email."
                                checked={pengaturan.verifikasiEmail}
                                onChange={value => ubahNilai('verifikasiEmail', value)}
                            />

                            <div className="border-t border-slate-100">
                                <Toggle
                                    label="Pembatasan Percobaan Login"
                                    description="Membatasi percobaan login yang gagal berulang kali."
                                    checked={pengaturan.batasLogin}
                                    onChange={value => ubahNilai('batasLogin', value)}
                                />
                            </div>

                            <div className="border-t border-slate-100 pt-4">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Durasi Sesi Login
                                </label>
                                <select
                                    value={pengaturan.durasiSesi}
                                    onChange={e => ubahNilai('durasiSesi', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 md:max-w-xs"
                                >
                                    <option value="30">30 Menit</option>
                                    <option value="60">1 Jam</option>
                                    <option value="120">2 Jam</option>
                                    <option value="480">8 Jam</option>
                                </select>
                                <p className="mt-2 text-xs text-slate-500">
                                    Durasi sesi yang diinginkan sebelum pengguna harus login kembali.
                                </p>
                            </div>
                        </SectionCard>

                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                            <div className="flex items-start gap-3">
                                <LockKeyhole size={19} className="mt-0.5 shrink-0 text-amber-700" />
                                <div>
                                    <h4 className="font-semibold text-amber-900">Perhatian Keamanan</h4>
                                    <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                        Pengaturan keamanan ini masih berupa simulasi tampilan.
                                        Kebijakan autentikasi sebenarnya harus diterapkan di backend Laravel.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Pengaturan notifikasi */}
                {tabAktif === 'notifikasi' && (
                    <SectionCard
                        icon={Bell}
                        title="Notifikasi Sistem"
                        description="Atur jenis notifikasi yang ingin diterima pengelola."
                    >
                        <Toggle
                            label="Notifikasi Login"
                            description="Memberikan pemberitahuan saat terdapat aktivitas login."
                            checked={pengaturan.notifikasiLogin}
                            onChange={value => ubahNilai('notifikasiLogin', value)}
                        />

                        <div className="border-t border-slate-100">
                            <Toggle
                                label="Notifikasi Laporan"
                                description="Memberikan pemberitahuan saat ada laporan atau pengaduan baru."
                                checked={pengaturan.notifikasiLaporan}
                                onChange={value => ubahNilai('notifikasiLaporan', value)}
                            />
                        </div>

                        <div className="border-t border-slate-100">
                            <Toggle
                                label="Notifikasi Pengguna"
                                description="Memberikan pemberitahuan saat ada pengguna baru."
                                checked={pengaturan.notifikasiPengguna}
                                onChange={value => ubahNilai('notifikasiPengguna', value)}
                            />
                        </div>

                        <div className="border-t border-slate-100">
                            <Toggle
                                label="Notifikasi Sistem"
                                description="Memberikan pemberitahuan terkait kondisi dan pemeliharaan sistem."
                                checked={pengaturan.notifikasiSistem}
                                onChange={value => ubahNilai('notifikasiSistem', value)}
                            />
                        </div>
                    </SectionCard>
                )}

                {/* Aksi */}
                <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row">
                    <button
                        onClick={resetPengaturan}
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        <RotateCcw size={17} />
                        Reset Pengaturan
                    </button>

                    <button
                        onClick={simpanPengaturan}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                        <Save size={17} />
                        Simpan Pengaturan
                    </button>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <div className="flex items-start gap-3">
                        <Info size={19} className="mt-0.5 shrink-0 text-blue-700" />
                        <p className="text-sm leading-relaxed text-blue-800">
                            Perubahan pada halaman ini belum tersimpan secara permanen.
                            Setelah integrasi backend, konfigurasi akan disimpan ke database
                            dan diterapkan sesuai kewenangan Super Administrator.
                        </p>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
