
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  MessageSquare,
  Vote,
  AlertTriangle,
  Users,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  CalendarDays,
  RefreshCw,
  LoaderCircle,
  Newspaper,
  LifeBuoy,
  BarChart3,
  TrendingUp,
  Megaphone,
  ClipboardList,
  Activity,
  Eye,
  ChevronRight,
  CircleAlert,
  ChartNoAxesCombined,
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
} from 'recharts';

import DashboardLayout from '../../layouts/DashboardLayout';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

// ==========================================
// KONFIGURASI MENU
// ==========================================

const managementMenus = [
  {
    title: 'Kelola Informasi',
    description: 'Buat dan perbarui berita resmi, petisi, dan polling.',
    icon: FileText,
    path: '/admin/informasi',
    color: 'blue',
  },
  {
    title: 'Moderasi Media Sosial',
    description: 'Pantau postingan dan tindak lanjuti laporan warga.',
    icon: MessageSquare,
    path: '/admin/media-sosial',
    color: 'orange',
  },
  {
    title: 'Kelola Panggung Aksi',
    description: 'Atur agenda, lokasi, dan partisipasi kegiatan.',
    icon: CalendarDays,
    path: '/admin/panggung-aksi',
    color: 'green',
  },
  {
    title: 'Bantuan Darurat',
    description: 'Kelola informasi kontak dan lokasi bantuan.',
    icon: LifeBuoy,
    path: '/admin/bantuan-darurat',
    color: 'purple',
  },
  {
    title: 'Laporan Warga',
    description: 'Periksa laporan dan tindak lanjuti pelanggaran.',
    icon: ClipboardList,
    path: '/admin/media-sosial',
    color: 'red',
  },
];

// ==========================================
// HELPER
// ==========================================

const getArray = (response) => {
  const data = response?.data?.data;
  return Array.isArray(data) ? data : [];
};

const getDate = (value) => {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
};

const formatNumber = (value) =>
  Number(value || 0).toLocaleString('id-ID');

const formatDate = (value) => {
  const date = getDate(value);

  if (!date) return 'Tanggal tidak tersedia';

  return date.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const truncate = (value, length = 75) => {
  if (!value) return 'Tidak ada deskripsi';

  const text = String(value);

  return text.length > length
    ? `${text.slice(0, length)}...`
    : text;
};

const getStatus = (value) => {
  return String(value || '').toLowerCase().trim();
};

const getSixMonths = () => {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      key: `${date.getFullYear()}-${date.getMonth()}`,
      bulan: date.toLocaleDateString('id-ID', {
        month: 'short',
      }),
      postingan: 0,
      informasi: 0,
      petisi: 0,
      polling: 0,
    });
  }

  return months;
};

const countByMonth = (items, chart, field) => {
  items.forEach((item) => {
    const date = getDate(
      item.dibuat_pada || item.created_at || item.waktu_mulai
    );

    if (!date) return;

    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const month = chart.find((item) => item.key === key);

    if (month) month[field]++;
  });
};

// ==========================================
// KOMPONEN STATISTIK
// ==========================================

function StatisticCard({ title, value, description, icon: Icon, color, loading }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
    cyan: 'bg-cyan-50 text-cyan-600',
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold text-slate-800">
            {loading ? (
              <span className="inline-block h-8 w-16 animate-pulse rounded bg-slate-100" />
            ) : (
              formatNumber(value)
            )}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={23} />
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

// ==========================================
// KOMPONEN MENU
// ==========================================

function ManagementCard({ item }) {
  const Icon = item.icon;

  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <Link
      to={item.path}
      className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-3 ${colors[item.color]}`}>
          <Icon size={22} />
        </div>

        <ArrowUpRight
          size={19}
          className="text-slate-400 transition group-hover:text-blue-600"
        />
      </div>

      <h3 className="mt-4 font-semibold text-slate-800">
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        {item.description}
      </p>
    </Link>
  );
}

// ==========================================
// KOMPONEN STATUS
// ==========================================

function StatusBadge({ children, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    orange: 'bg-orange-50 text-orange-700',
    red: 'bg-red-50 text-red-700',
    gray: 'bg-slate-100 text-slate-600',
  };

  return (
    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
}

// ==========================================
// DASHBOARD ADMIN
// ==========================================

export default function DashboardAdmin() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState({
    konten: [],
    postingan: [],
    petisi: [],
    polling: [],
    laporan: [],
    aksi: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  // ========================================
  // AMBIL DATA API
  // ========================================

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    const endpoints = [
      { key: 'konten', url: '/konten?jenis=berita' },
      { key: 'postingan', url: '/postingan' },
      { key: 'petisi', url: '/petisi' },
      { key: 'polling', url: '/polling' },
      { key: 'laporan', url: '/laporan' },
      { key: 'aksi', url: '/aksi' },
    ];

    const results = await Promise.allSettled(
      endpoints.map((endpoint) => api.get(endpoint.url))
    );

    const newDashboard = {
      konten: [],
      postingan: [],
      petisi: [],
      polling: [],
      laporan: [],
      aksi: [],
    };

    const failed = [];

    results.forEach((result, index) => {
      const key = endpoints[index].key;

      if (result.status === 'fulfilled') {
        newDashboard[key] = getArray(result.value);
      } else {
        failed.push(key);
        console.error(`Gagal mengambil ${key}:`, result.reason);
      }
    });

    setDashboard(newDashboard);
    setLastUpdated(new Date());

    if (failed.length > 0) {
      setError(
        `Beberapa data belum berhasil dimuat: ${failed.join(', ')}. Periksa endpoint dan hak akses API.`
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // ========================================
  // STATISTIK
  // ========================================

  const statistics = useMemo(() => {
    const activePetitions = dashboard.petisi.filter(
      (item) => getStatus(item.status) === 'pengumpulan'
    );

    const activePolls = dashboard.polling.filter((item) => {
      const status = getStatus(item.status);
      const endDate = getDate(item.berakhir_pada);

      return (
        status !== 'selesai' &&
        status !== 'ditutup' &&
        (!endDate || endDate >= new Date())
      );
    });

    const upcomingActions = dashboard.aksi.filter((item) => {
      const status = getStatus(item.status);
      const date = getDate(item.waktu_mulai);

      return (
        status === 'akan_datang' &&
        date &&
        date >= new Date()
      );
    });

    return [
      {
        title: 'Informasi Resmi',
        value: dashboard.konten.length,
        description: 'Berita resmi yang diterbitkan',
        icon: Newspaper,
        color: 'blue',
      },
      {
        title: 'Postingan Warga',
        value: dashboard.postingan.length,
        description: 'Total aspirasi dan diskusi',
        icon: MessageSquare,
        color: 'orange',
      },
      {
        title: 'Petisi Aktif',
        value: activePetitions.length,
        description: 'Sedang mengumpulkan tanda tangan',
        icon: Vote,
        color: 'green',
      },
      {
        title: 'Polling Aktif',
        value: activePolls.length,
        description: 'Polling yang masih berlangsung',
        icon: BarChart3,
        color: 'purple',
      },
      {
        title: 'Laporan Masuk',
        value: dashboard.laporan.length,
        description: 'Total laporan yang tercatat',
        icon: AlertTriangle,
        color: 'red',
      },
      {
        title: 'Agenda Mendatang',
        value: upcomingActions.length,
        description: 'Kegiatan yang akan dilaksanakan',
        icon: CalendarDays,
        color: 'cyan',
      },
    ];
  }, [dashboard]);

  // ========================================
  // GRAFIK AKTIVITAS
  // ========================================

  const chartData = useMemo(() => {
    const months = getSixMonths();

    countByMonth(dashboard.postingan, months, 'postingan');
    countByMonth(dashboard.konten, months, 'informasi');
    countByMonth(dashboard.petisi, months, 'petisi');
    countByMonth(dashboard.polling, months, 'polling');

    return months;
  }, [dashboard]);

  // ========================================
  // RINGKASAN LAPORAN
  // ========================================

  const reportSummary = useMemo(() => {
    const reports = dashboard.laporan;

    const pending = reports.filter((item) => {
      const status = getStatus(item.status);

      return [
        'menunggu',
        'pending',
        'belum_ditinjau',
        'baru',
        'belum_diproses',
      ].includes(status);
    });

    const processed = reports.filter((item) => {
      const status = getStatus(item.status);

      return [
        'selesai',
        'ditindaklanjuti',
        'diproses',
        'ditangani',
      ].includes(status);
    });

    return {
      total: reports.length,
      pending: pending.length,
      processed: processed.length,
      items: reports.slice(0, 4),
    };
  }, [dashboard.laporan]);

  // ========================================
  // PETISI & POLLING
  // ========================================

  const petitionSummary = useMemo(() => {
    const petitions = dashboard.petisi;

    return {
      total: petitions.length,
      active: petitions.filter(
        (item) => getStatus(item.status) === 'pengumpulan'
      ).length,
      signed: petitions.reduce(
        (total, item) =>
          total + Number(item.tanda_tangan_count || 0),
        0
      ),
    };
  }, [dashboard.petisi]);

  const pollSummary = useMemo(() => {
    const polls = dashboard.polling;

    return {
      total: polls.length,
      votes: polls.reduce(
        (total, item) =>
          total + Number(item.suara_count || 0),
        0
      ),
    };
  }, [dashboard.polling]);

  // ========================================
  // AGENDA AKSI
  // ========================================

  const upcomingEvents = useMemo(() => {
    return dashboard.aksi
      .filter((item) => {
        const date = getDate(item.waktu_mulai);

        return (
          date &&
          date >= new Date() &&
          getStatus(item.status) !== 'selesai'
        );
      })
      .sort((a, b) => {
        return (
          getDate(a.waktu_mulai) - getDate(b.waktu_mulai)
        );
      })
      .slice(0, 4);
  }, [dashboard.aksi]);

  // ========================================
  // AKTIVITAS TERBARU
  // ========================================

  const recentActivities = useMemo(() => {
    const activities = [
      ...dashboard.konten.map((item) => ({
        id: `konten-${item.id}`,
        title: 'Informasi resmi diterbitkan',
        description: item.judul,
        date: item.dibuat_pada,
        icon: Newspaper,
        color: 'blue',
      })),

      ...dashboard.postingan.map((item) => ({
        id: `postingan-${item.id}`,
        title: 'Postingan warga dibuat',
        description: item.isi,
        date: item.dibuat_pada,
        icon: MessageSquare,
        color: 'orange',
      })),

      ...dashboard.petisi.map((item) => ({
        id: `petisi-${item.id}`,
        title: 'Petisi baru dibuat',
        description: item.judul,
        date: item.dibuat_pada,
        icon: Vote,
        color: 'green',
      })),

      ...dashboard.polling.map((item) => ({
        id: `polling-${item.id}`,
        title: 'Polling baru dibuat',
        description: item.pertanyaan,
        date: item.dibuat_pada,
        icon: BarChart3,
        color: 'purple',
      })),

      ...dashboard.aksi.map((item) => ({
        id: `aksi-${item.id}`,
        title: 'Agenda aksi dibuat',
        description: item.judul,
        date: item.dibuat_pada,
        icon: CalendarDays,
        color: 'cyan',
      })),
    ];

    return activities
      .filter((item) => getDate(item.date))
      .sort(
        (a, b) => getDate(b.date) - getDate(a.date)
      )
      .slice(0, 6);
  }, [dashboard]);

  // ========================================
  // TAMPILAN
  // ========================================

  return (
    <DashboardLayout
      title="Dashboard Admin"
      subtitle="Pusat monitoring dan pengelolaan aktivitas SIKAP."
    >
      <div className="space-y-8">

        {/* WELCOME */}
        <section className="relative overflow-hidden rounded-2xl bg-[#173F75] p-6 text-white md:p-8">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              PANEL ADMINISTRATOR
            </span>

            <h2 className="mt-4 text-2xl font-bold md:text-3xl">
              Selamat Datang, {user?.nama || 'Admin'}!
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-blue-100 md:text-base">
              Pantau kondisi sistem, kelola informasi publik,
              awasi aktivitas masyarakat, dan tindak lanjuti
              aspirasi warga melalui satu dashboard.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/admin/informasi"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <Plus size={18} />
                Tambah Informasi
              </Link>

              <Link
                to="/admin/media-sosial"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Eye size={17} />
                Pantau Warga
              </Link>
            </div>
          </div>

          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border-[30px] border-white/5" />
          <div className="absolute -bottom-20 right-32 h-52 w-52 rounded-full border-[30px] border-white/5" />
        </section>

        {/* STATUS API */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Ringkasan Sistem
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Statistik berdasarkan data yang tersedia di database.
            </p>

            {lastUpdated && (
              <p className="mt-1 text-xs text-slate-400">
                Diperbarui: {formatDate(lastUpdated)}
              </p>
            )}
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Muat Ulang Data
          </button>
        </div>

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-800">
            <CircleAlert size={19} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statistics.map((item) => (
            <StatisticCard
              key={item.title}
              {...item}
              loading={loading}
            />
          ))}
        </section>

        {/* CHART */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <ChartNoAxesCombined
                  size={20}
                  className="text-blue-600"
                />

                <h2 className="font-bold text-slate-800">
                  Tren Aktivitas Sistem
                </h2>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Perbandingan aktivitas selama enam bulan terakhir.
              </p>
            </div>

            <TrendingUp
              size={22}
              className="text-slate-400"
            />
          </div>

          {loading ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-400">
              <LoaderCircle size={20} className="mr-2 animate-spin" />
              Memuat grafik...
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="bulan"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                  />

                  <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                    }}
                  />

                  <Legend
                    wrapperStyle={{ fontSize: '12px' }}
                  />

                  <Bar
                    dataKey="postingan"
                    name="Postingan"
                    fill="#F97316"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="informasi"
                    name="Informasi"
                    fill="#2563EB"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="petisi"
                    name="Petisi"
                    fill="#16A34A"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="polling"
                    name="Polling"
                    fill="#9333EA"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* MONITORING */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Monitoring Pengelolaan
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Pantau laporan, petisi, dan partisipasi masyarakat.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

            {/* REPORT */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-red-50 p-2.5 text-red-600">
                  <AlertTriangle size={21} />
                </div>

                <StatusBadge color="red">
                  Laporan
                </StatusBadge>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-800">
                {loading ? '-' : formatNumber(reportSummary.total)}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Total laporan warga
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xl font-bold text-orange-600">
                    {loading ? '-' : formatNumber(reportSummary.pending)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Menunggu
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-green-600">
                    {loading ? '-' : formatNumber(reportSummary.processed)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Ditangani
                  </p>
                </div>
              </div>

              <Link
                to="/admin/media-sosial"
                className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Buka moderasi
                <ChevronRight size={17} />
              </Link>
            </div>

            {/* PETITION */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-green-50 p-2.5 text-green-600">
                  <Vote size={21} />
                </div>

                <StatusBadge color="green">
                  Petisi
                </StatusBadge>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-800">
                {loading ? '-' : formatNumber(petitionSummary.total)}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Total petisi masyarakat
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xl font-bold text-green-600">
                    {loading ? '-' : formatNumber(petitionSummary.active)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Pengumpulan
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-blue-600">
                    {loading ? '-' : formatNumber(petitionSummary.signed)}
                  </p>
                  <p className="text-xs text-slate-500">
                    Total tanda tangan
                  </p>
                </div>
              </div>

              <Link
                to="/admin/informasi"
                className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Kelola petisi
                <ChevronRight size={17} />
              </Link>
            </div>

            {/* POLLING */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-purple-50 p-2.5 text-purple-600">
                  <BarChart3 size={21} />
                </div>

                <StatusBadge color="blue">
                  Polling
                </StatusBadge>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-800">
                {loading ? '-' : formatNumber(pollSummary.total)}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Total polling masyarakat
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xl font-bold text-purple-600">
                  {loading ? '-' : formatNumber(pollSummary.votes)}
                </p>
                <p className="text-xs text-slate-500">
                  Total suara tercatat
                </p>
              </div>

              <Link
                to="/admin/informasi"
                className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Kelola polling
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* AGENDA DAN LAPORAN */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

          {/* UPCOMING ACTIONS */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-800">
                  Agenda Panggung Aksi
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Kegiatan yang akan datang.
                </p>
              </div>

              <CalendarDays size={21} className="text-blue-600" />
            </div>

            {loading ? (
              <p className="py-8 text-center text-sm text-slate-400">
                Memuat agenda...
              </p>
            ) : upcomingEvents.length === 0 ? (
              <div className="py-8 text-center">
                <CalendarDays
                  size={32}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 text-sm text-slate-500">
                  Belum ada agenda mendatang.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingEvents.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <span className="text-lg font-bold leading-none">
                        {getDate(item.waktu_mulai)?.getDate()}
                      </span>

                      <span className="mt-1 text-[10px] uppercase">
                        {getDate(item.waktu_mulai)?.toLocaleDateString('id-ID', {
                          month: 'short',
                        })}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.judul}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(item.waktu_mulai)}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.titik_kumpul || 'Lokasi belum tersedia'}
                      </p>
                    </div>

                    <StatusBadge color="green">
                      Akan datang
                    </StatusBadge>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/admin/panggung-aksi"
              className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Kelola agenda
              <ChevronRight size={17} />
            </Link>
          </div>

          {/* REPORT LIST */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-800">
                  Laporan Terbaru
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Laporan yang masuk ke sistem.
                </p>
              </div>

              <ClipboardList size={21} className="text-red-500" />
            </div>

            {loading ? (
              <p className="py-8 text-center text-sm text-slate-400">
                Memuat laporan...
              </p>
            ) : reportSummary.items.length === 0 ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  size={32}
                  className="mx-auto text-green-500"
                />

                <p className="mt-3 text-sm text-slate-500">
                  Belum ada laporan warga.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reportSummary.items.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.judul || item.alasan || `Laporan #${item.id}`}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {truncate(item.deskripsi || item.keterangan || item.alasan, 65)}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {formatDate(item.dibuat_pada)}
                      </p>
                    </div>

                    <StatusBadge
                      color={
                        ['selesai', 'ditindaklanjuti', 'ditangani'].includes(
                          getStatus(item.status)
                        )
                          ? 'green'
                          : 'orange'
                      }
                    >
                      {item.status || 'Tercatat'}
                    </StatusBadge>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/admin/media-sosial"
              className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Lihat moderasi
              <ChevronRight size={17} />
            </Link>
          </div>
        </section>

        {/* AKTIVITAS TERBARU */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Aktivitas Terbaru
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Informasi, postingan, petisi, polling, dan agenda terbaru.
              </p>
            </div>

            <Activity size={21} className="text-slate-400" />
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-10 text-sm text-slate-400">
              <LoaderCircle size={19} className="mr-2 animate-spin" />
              Memuat aktivitas...
            </div>
          ) : recentActivities.length === 0 ? (
            <div className="py-8 text-center">
              <Clock size={30} className="mx-auto text-slate-300" />

              <p className="mt-3 text-sm text-slate-500">
                Belum ada aktivitas yang dapat ditampilkan.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 py-4"
                  >
                    <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {activity.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {truncate(activity.description)}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {formatDate(activity.date)}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-400"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* QUICK ACCESS */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Pengelolaan Sistem
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Akses cepat ke seluruh fitur administrasi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {managementMenus.map((item) => (
              <ManagementCard
                key={item.title}
                item={item}
              />
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <Users
              size={21}
              className="mt-0.5 shrink-0 text-blue-600"
            />

            <div>
              <h3 className="text-sm font-semibold text-blue-900">
                Informasi Administrator
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-blue-700">
                Gunakan hak akses administrator dengan bijak.
                Pastikan informasi yang diterbitkan akurat,
                laporan ditindaklanjuti, dan aktivitas masyarakat
                dikelola secara bertanggung jawab.
              </p>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
