
import { useMemo, useState } from 'react';
import {
    FileBarChart,
    Users,
    Newspaper,
    MessageSquare,
    Vote,
    CalendarDays,
    Download,
    TrendingUp,
    Activity,
    ClipboardList,
    Filter,
    FileSpreadsheet,
} from 'lucide-react';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import DashboardLayout from '../../layouts/DashboardLayout';

const dataBulanan = [
    { bulan: 'Jul', pengguna: 120, postingan: 85, partisipasi: 65 },
    { bulan: 'Agu', pengguna: 150, postingan: 100, partisipasi: 80 },
    { bulan: 'Sep', pengguna: 180, postingan: 130, partisipasi: 95 },
    { bulan: 'Okt', pengguna: 210, postingan: 155, partisipasi: 120 },
    { bulan: 'Nov', pengguna: 250, postingan: 190, partisipasi: 145 },
    { bulan: 'Des', pengguna: 290, postingan: 220, partisipasi: 175 },
];

const dataKategori = [
    { nama: 'Pendidikan', jumlah: 35 },
    { nama: 'Lingkungan', jumlah: 28 },
    { nama: 'Fasilitas Umum', jumlah: 22 },
    { nama: 'Hukum', jumlah: 15 },
];

const laporanAwal = [
    { id: 1, kategori: 'Pengguna', nama: 'Total Pengguna Terdaftar', jumlah: 1250, perubahan: '+12%', status: 'meningkat' },
    { id: 2, kategori: 'Administrator', nama: 'Administrator Aktif', jumlah: 12, perubahan: '+2%', status: 'meningkat' },
    { id: 3, kategori: 'Informasi', nama: 'Informasi Resmi Dipublikasikan', jumlah: 86, perubahan: '+8%', status: 'meningkat' },
    { id: 4, kategori: 'Media Sosial', nama: 'Total Postingan Warga', jumlah: 540, perubahan: '+15%', status: 'meningkat' },
    { id: 5, kategori: 'Petisi', nama: 'Petisi Dibuat', jumlah: 34, perubahan: '+5%', status: 'meningkat' },
    { id: 6, kategori: 'Polling', nama: 'Polling Diselenggarakan', jumlah: 18, perubahan: '+3%', status: 'meningkat' },
    { id: 7, kategori: 'Panggung Aksi', nama: 'Agenda Kegiatan', jumlah: 25, perubahan: '-2%', status: 'menurun' },
    { id: 8, kategori: 'Bantuan Darurat', nama: 'Informasi Bantuan Aktif', jumlah: 15, perubahan: '0%', status: 'stabil' },
];

const warnaPie = ['#2563eb', '#f59e0b', '#10b981', '#8b5cf6'];

function StatCard({ title, value, description, icon: Icon, color }) {
    const warna = {
        blue: 'bg-blue-50 text-blue-700',
        orange: 'bg-orange-50 text-orange-700',
        green: 'bg-green-50 text-green-700',
        purple: 'bg-purple-50 text-purple-700',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">{title}</p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${warna[color]}`}>
                    <Icon size={23} />
                </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">{description}</p>
        </div>
    );
}

export default function LaporanSistem() {
    const [periode, setPeriode] = useState('6-bulan');
    const [kategori, setKategori] = useState('semua');

    const laporan = useMemo(() => {
        if (kategori === 'semua') return laporanAwal;
        return laporanAwal.filter(item => item.kategori === kategori);
    }, [kategori]);

    const grafik = useMemo(() => {
        if (periode === '3-bulan') return dataBulanan.slice(-3);
        if (periode === '1-bulan') return dataBulanan.slice(-1);
        return dataBulanan;
    }, [periode]);

    const eksporCSV = () => {
        const header = ['Kategori', 'Nama Laporan', 'Jumlah', 'Perubahan', 'Status'];
        const rows = laporan.map(item => [
            item.kategori,
            item.nama,
            item.jumlah,
            item.perubahan,
            item.status,
        ]);

        const csv = [header, ...rows]
            .map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(','))
            .join('\n');

        const blob = new Blob(['\uFEFF' + csv], {
            type: 'text/csv;charset=utf-8;',
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `laporan-sikap-${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <DashboardLayout
            title="Laporan Sistem"
            subtitle="Pantau statistik, perkembangan, dan rekapitulasi aktivitas SIKAP."
        >
            <div className="space-y-6">

                {/* Ringkasan */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total Pengguna"
                        value="1.250"
                        description="Akun warga yang terdaftar"
                        icon={Users}
                        color="blue"
                    />
                    <StatCard
                        title="Informasi Resmi"
                        value="86"
                        description="Konten resmi dipublikasikan"
                        icon={Newspaper}
                        color="orange"
                    />
                    <StatCard
                        title="Postingan Warga"
                        value="540"
                        description="Total aspirasi dan postingan"
                        icon={MessageSquare}
                        color="green"
                    />
                    <StatCard
                        title="Partisipasi Publik"
                        value="1.840"
                        description="Akumulasi suara dan dukungan"
                        icon={Vote}
                        color="purple"
                    />
                </div>

                {/* Filter periode */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
                    <div>
                        <h3 className="font-bold text-slate-800">Periode Laporan</h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Pilih rentang waktu untuk melihat perkembangan data.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            { value: '1-bulan', label: '1 Bulan' },
                            { value: '3-bulan', label: '3 Bulan' },
                            { value: '6-bulan', label: '6 Bulan' },
                        ].map(item => (
                            <button
                                key={item.value}
                                onClick={() => setPeriode(item.value)}
                                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                                    periode === item.value
                                        ? 'bg-blue-700 text-white'
                                        : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grafik aktivitas */}
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
                        <div className="mb-5">
                            <h3 className="font-bold text-slate-800">Perkembangan Aktivitas</h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Perbandingan pengguna, postingan, dan partisipasi publik.
                            </p>
                        </div>

                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={grafik}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="bulan" />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="pengguna" name="Pengguna" fill="#2563eb" radius={[5, 5, 0, 0]} />
                                    <Bar dataKey="postingan" name="Postingan" fill="#f59e0b" radius={[5, 5, 0, 0]} />
                                    <Bar dataKey="partisipasi" name="Partisipasi" fill="#10b981" radius={[5, 5, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <h3 className="font-bold text-slate-800">Kategori Aspirasi</h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Distribusi laporan berdasarkan kategori.
                        </p>

                        <div className="mt-4 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={dataKategori}
                                        dataKey="jumlah"
                                        nameKey="nama"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={85}
                                        label
                                    >
                                        {dataKategori.map((item, index) => (
                                            <Cell key={item.nama} fill={warnaPie[index]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="space-y-2">
                            {dataKategori.map((item, index) => (
                                <div key={item.nama} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <span
                                            className="h-2.5 w-2.5 rounded-full"
                                            style={{ backgroundColor: warnaPie[index] }}
                                        />
                                        {item.nama}
                                    </div>
                                    <span className="font-semibold text-slate-800">{item.jumlah}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tabel laporan */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-bold text-slate-800">Rekapitulasi Laporan</h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Ringkasan data seluruh modul SIKAP.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <select
                                value={kategori}
                                onChange={e => setKategori(e.target.value)}
                                className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="semua">Semua Kategori</option>
                                {[...new Set(laporanAwal.map(item => item.kategori))].map(item => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>

                            <button
                                onClick={eksporCSV}
                                className="flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                            >
                                <Download size={17} />
                                Ekspor CSV
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                                <tr>
                                    <th className="px-5 py-4">Kategori</th>
                                    <th className="px-5 py-4">Nama Laporan</th>
                                    <th className="px-5 py-4">Jumlah</th>
                                    <th className="px-5 py-4">Perubahan</th>
                                    <th className="px-5 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {laporan.map(item => (
                                    <tr key={item.id} className="hover:bg-slate-50">
                                        <td className="px-5 py-4 text-slate-600">{item.kategori}</td>
                                        <td className="px-5 py-4 font-medium text-slate-800">{item.nama}</td>
                                        <td className="px-5 py-4 font-bold text-slate-800">{item.jumlah.toLocaleString('id-ID')}</td>
                                        <td className={`px-5 py-4 font-semibold ${
                                            item.status === 'menurun'
                                                ? 'text-red-600'
                                                : item.status === 'meningkat'
                                                    ? 'text-green-600'
                                                    : 'text-slate-500'
                                        }`}>
                                            {item.perubahan}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                item.status === 'menurun'
                                                    ? 'bg-red-50 text-red-700'
                                                    : item.status === 'meningkat'
                                                        ? 'bg-green-50 text-green-700'
                                                        : 'bg-slate-100 text-slate-600'
                                            }`}>
                                                {item.status === 'meningkat' ? 'Meningkat' : item.status === 'menurun' ? 'Menurun' : 'Stabil'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {laporan.length === 0 && (
                        <div className="py-12 text-center text-sm text-slate-500">
                            Tidak ada laporan pada kategori ini.
                        </div>
                    )}
                </div>

                {/* Catatan */}
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-3">
                        <Activity size={19} className="mt-0.5 shrink-0 text-amber-700" />
                        <div>
                            <h4 className="font-semibold text-amber-900">Catatan Laporan</h4>
                            <p className="mt-1 text-sm leading-relaxed text-amber-800">
                                Seluruh angka dan grafik pada halaman ini merupakan data
                                simulasi untuk rancangan frontend. Data laporan sebenarnya
                                akan dihitung dari database dan aktivitas backend Laravel.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
