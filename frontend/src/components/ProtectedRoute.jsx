
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Memeriksa autentikasi...
            </div>
        );
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.peran)) {
        if (user.peran === 'super_admin') {
            return <Navigate to="/super-admin/dashboard" replace />;
        }

        if (user.peran === 'admin') {
            return <Navigate to="/admin/dashboard" replace />;
        }

        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
