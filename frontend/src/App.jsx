
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// ========================================
// AUTENTIKASI
// ========================================

import Login from './pages/Login';
import Register from './pages/Register';

// ========================================
// DASHBOARD
// ========================================

import DashboardWarga from './pages/warga/DashboardWarga';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import DashboardSuperAdmin from './pages/super-admin/DashboardSuperAdmin';

// ========================================
// HALAMAN WARGA
// ========================================

import AkunSaya from './pages/warga/AkunSaya';
import BantuanDarurat from './pages/warga/BantuanDarurat';
import InformasiResmi from './pages/warga/InformasiResmi';
import MediaSosial from './pages/warga/MediaSosial';
import PanggungAksi from './pages/warga/PanggungAksi';

// ========================================
// HALAMAN ADMIN
// ========================================

import AkunAdmin from './pages/admin/AkunAdmin';
import BantuanDaruratAdmin from './pages/admin/BantuanDaruratAdmin';
import InformasiAdmin from './pages/admin/InformasiAdmin';
import MediaSosialAdmin from './pages/admin/MediaSosialAdmin';
import PanggungAksiAdmin from './pages/admin/PanggungAksiAdmin';

// ========================================
// HALAMAN SUPER ADMIN
// ========================================

import AkunSuperAdmin from './pages/super-admin/AkunSuperAdmin';
import ManajemenAdmin from './pages/super-admin/ManajemenAdmin';
import ManajemenPengguna from './pages/super-admin/ManajemenPengguna';
import ManajemenHakAkses from './pages/super-admin/ManajemenHakAkses';
import MonitoringAktivitas from './pages/super-admin/MonitoringAktivitas';
import PengaturanSistem from './pages/super-admin/PengaturanSistem';
import KelolaBanner from './pages/super-admin/KelolaBanner';

// ========================================
// KONFIGURASI ROLE
// ========================================

const wargaRole = ['user'];

const adminRoles = ['admin', 'super_admin'];

const superAdminRole = ['super_admin'];

const semuaRole = ['user', 'admin', 'super_admin'];

// ========================================
// HALAMAN AWAL BERDASARKAN ROLE
// ========================================

function HomeRoute() {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-[#173F75]" />

                    <p className="text-sm font-medium text-gray-600">
                        Memuat SIKAP...
                    </p>
                </div>
            </div>
        );
    }

    // Guest diarahkan ke tampilan Portal Warga
    if (!isAuthenticated || !user) {
        return <DashboardWarga />;
    }

    // Arahkan pengguna sesuai role
    if (user.peran === 'super_admin') {
        return <Navigate to="/super-admin/dashboard" replace />;
    }

    if (user.peran === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    if (user.peran === 'user') {
        return <Navigate to="/dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
}

// ========================================
// APP
// ========================================

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    {/* ==================================
                        HALAMAN AWAL
                    ================================== */}

                    <Route
                        path="/"
                        element={<HomeRoute />}
                    />


                    {/* ==================================
                        AUTENTIKASI
                    ================================== */}

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />


                    {/* ==================================
                        DASHBOARD WARGA
                        WARGA + GUEST
                    ================================== */}

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute
                                allowedRoles={wargaRole}
                                allowGuest
                            >
                                <DashboardWarga />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        HALAMAN PUBLIK WARGA
                        SEMUA ROLE + GUEST
                    ================================== */}

                    <Route
                        path="/informasi"
                        element={
                            <ProtectedRoute
                                allowedRoles={semuaRole}
                                allowGuest
                            >
                                <InformasiResmi />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/media-sosial"
                        element={
                            <ProtectedRoute
                                allowedRoles={semuaRole}
                                allowGuest
                            >
                                <MediaSosial />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/panggung-aksi"
                        element={
                            <ProtectedRoute
                                allowedRoles={semuaRole}
                                allowGuest
                            >
                                <PanggungAksi />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/bantuan-darurat"
                        element={
                            <ProtectedRoute
                                allowedRoles={semuaRole}
                                allowGuest
                            >
                                <BantuanDarurat />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        AKUN WARGA
                        KHUSUS WARGA LOGIN
                    ================================== */}

                    <Route
                        path="/akun"
                        element={
                            <ProtectedRoute
                                allowedRoles={wargaRole}
                            >
                                <AkunSaya />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        DASHBOARD ADMIN
                        ADMIN + SUPER ADMIN
                    ================================== */}

                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute
                                allowedRoles={adminRoles}
                            >
                                <DashboardAdmin />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        OPERASIONAL ADMIN
                        ADMIN + SUPER ADMIN
                    ================================== */}

                    <Route
                        path="/admin/informasi"
                        element={
                            <ProtectedRoute
                                allowedRoles={adminRoles}
                            >
                                <InformasiAdmin />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/media-sosial"
                        element={
                            <ProtectedRoute
                                allowedRoles={adminRoles}
                            >
                                <MediaSosialAdmin />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/panggung-aksi"
                        element={
                            <ProtectedRoute
                                allowedRoles={adminRoles}
                            >
                                <PanggungAksiAdmin />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/bantuan-darurat"
                        element={
                            <ProtectedRoute
                                allowedRoles={adminRoles}
                            >
                                <BantuanDaruratAdmin />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        AKUN ADMIN
                        KHUSUS ADMIN
                    ================================== */}

                    <Route
                        path="/admin/akun"
                        element={
                            <ProtectedRoute
                                allowedRoles={['admin']}
                            >
                                <AkunAdmin />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        DASHBOARD SUPER ADMIN
                    ================================== */}

                    <Route
                        path="/super-admin/dashboard"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <DashboardSuperAdmin />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        MANAJEMEN SISTEM SUPER ADMIN
                    ================================== */}

                    <Route
                        path="/super-admin/admin"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <ManajemenAdmin />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/super-admin/pengguna"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <ManajemenPengguna />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/super-admin/hak-akses"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <ManajemenHakAkses />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/super-admin/aktivitas"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <MonitoringAktivitas />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/super-admin/pengaturan"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <PengaturanSistem />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/super-admin/banner"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <KelolaBanner />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        AKUN SUPER ADMIN
                    ================================== */}

                    <Route
                        path="/super-admin/akun"
                        element={
                            <ProtectedRoute
                                allowedRoles={superAdminRole}
                            >
                                <AkunSuperAdmin />
                            </ProtectedRoute>
                        }
                    />


                    {/* ==================================
                        HALAMAN TIDAK DITEMUKAN
                    ================================== */}

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
