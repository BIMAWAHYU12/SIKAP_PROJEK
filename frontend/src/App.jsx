
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';

import DashboardWarga from './pages/warga/DashboardWarga';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import DashboardSuperAdmin from './pages/super-admin/DashboardSuperAdmin';

import InformasiResmi from './pages/warga/InformasiResmi';
import MediaSosial from './pages/warga/MediaSosial';
import PanggungAksi from './pages/warga/PanggungAksi';
import AkunSaya from './pages/warga/AkunSaya';
import BantuanDarurat from './pages/warga/BantuanDarurat';

import InformasiAdmin from './pages/admin/InformasiAdmin';
import MediaSosialAdmin from './pages/admin/MediaSosialAdmin';
import PanggungAksiAdmin from './pages/admin/PanggungAksiAdmin';
import BantuanDaruratAdmin from './pages/admin/BantuanDaruratAdmin';
import AkunAdmin from './pages/admin/AkunAdmin';

import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Placeholder untuk halaman yang belum dibuat
function ComingSoon({ title }) {
    return (
        <DashboardLayout title={title} subtitle="Fitur SIKAP">
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <h2 className="text-xl font-bold text-slate-800">
                    {title}
                </h2>

                <p className="mt-2 text-slate-500">
                    Halaman ini sedang dalam tahap pengembangan.
                </p>
            </div>
        </DashboardLayout>
    );
}

function App() {
    const menuRoles = ['user', 'admin', 'super_admin'];

    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Halaman awal */}
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    {/* Autentikasi */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Dashboard Warga */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['user']}>
                                <DashboardWarga />
                            </ProtectedRoute>
                        }
                    />

                    {/* Dashboard Admin */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <DashboardAdmin />
                            </ProtectedRoute>
                        }
                    />

                    <Route
    path="/admin/informasi"
    element={
        <ProtectedRoute allowedRoles={['admin']}>
            <InformasiAdmin />
        </ProtectedRoute>
    }
/>

<Route
    path="/admin/media-sosial"
    element={
        <ProtectedRoute allowedRoles={['admin']}>
            <MediaSosialAdmin />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/panggung-aksi"
    element={
        <ProtectedRoute allowedRoles={['admin']}>
            <PanggungAksiAdmin />
        </ProtectedRoute>
    }
/>

<Route
    path="/admin/bantuan-darurat"
    element={
        <ProtectedRoute allowedRoles={['admin']}>
            <BantuanDaruratAdmin />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/akun"
    element={
        <ProtectedRoute allowedRoles={['admin']}>
            <AkunAdmin />
        </ProtectedRoute>
    }
/>

                    {/* Dashboard Super Admin */}
                    <Route
                        path="/super-admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['super_admin']}>
                                <DashboardSuperAdmin />
                            </ProtectedRoute>
                        }
                    />

                    {/* Informasi Resmi */}
                    <Route
                        path="/informasi"
                        element={
                            <ProtectedRoute allowedRoles={menuRoles}>
                                <InformasiResmi />
                            </ProtectedRoute>
                        }
                    />

                    {/* Media Sosial */}
                    <Route
                         path="/media-sosial"
    element={
        <ProtectedRoute allowedRoles={menuRoles}>
            <MediaSosial />
        </ProtectedRoute>
                        }
                    />

                    {/* Panggung Aksi */}
                    <Route
                        path="/panggung-aksi"
                        element={
                            <ProtectedRoute allowedRoles={menuRoles}>
            <PanggungAksi />
                            </ProtectedRoute>
                        }
                    />

                    {/* Bantuan Darurat */}
                    <Route
                        path="/bantuan-darurat"
                        element={
                            <ProtectedRoute allowedRoles={menuRoles}>
                                <BantuanDarurat/>
                            </ProtectedRoute>
                        }
                    />

                    {/* Akun Saya */}
                    <Route
                        path="/akun"
                        element={
                            <ProtectedRoute allowedRoles={menuRoles}>
                                <AkunSaya />
                            </ProtectedRoute>
                        }
                    />

                    {/* Halaman tidak ditemukan */}
                    <Route
                        path="*"
                        element={<Navigate to="/login" replace />}
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
