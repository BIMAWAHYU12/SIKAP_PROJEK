
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';

export default function DashboardLayout({
    children,
    title = 'Beranda',
    subtitle = 'Ringkasan aktivitas dan layanan publik',
}) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            navigate('/login', { replace: true });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                onLogout={handleLogout}
            />

            <div className="min-h-screen lg:pl-64">
                <Header
                    user={user}
                    title={title}
                    subtitle={subtitle}
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="mx-auto max-w-7xl p-5 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
