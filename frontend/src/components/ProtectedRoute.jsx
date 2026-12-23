
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({
    children,
    allowedRoles = [],
    allowGuest = false,
}) {
    const { user, loading, isAuthenticated } = useAuth();

    // Menunggu pemeriksaan autentikasi selesai
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-[#173F75]" />

                    <p className="text-sm font-medium text-gray-600">
                        Memeriksa autentikasi...
                    </p>
                </div>
            </div>
        );
    }

    // Pengunjung belum login
    if (!isAuthenticated || !user) {
        if (allowGuest) {
            return children;
        }

        return <Navigate to="/" replace />;
    }

    // Memeriksa role pengguna
    if (!allowedRoles.includes(user.peran)) {
        switch (user.peran) {
            case 'super_admin':
                return (
                    <Navigate
                        to="/super-admin/dashboard"
                        replace
                    />
                );

            case 'admin':
                return (
                    <Navigate
                        to="/admin/dashboard"
                        replace
                    />
                );

            case 'user':
                return (
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                );

            default:
                return <Navigate to="/" replace />;
        }
    }

    return children;
}
