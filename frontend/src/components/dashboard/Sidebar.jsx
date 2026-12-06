
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Newspaper,
    MessageSquareText,
    Vote,
    LifeBuoy,
    UserRound,
    LogOut,
    Landmark,
    X,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';

const menuByRole = {
    user: [
        { name: 'Beranda', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Informasi Resmi', path: '/informasi', icon: Newspaper },
        { name: 'Media Sosial', path: '/media-sosial', icon: MessageSquareText },
        { name: 'Panggung Aksi', path: '/panggung-aksi', icon: Vote },
        { name: 'Bantuan Darurat', path: '/bantuan-darurat', icon: LifeBuoy },
    ],

    admin: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Informasi Resmi', path: '/admin/informasi', icon: Newspaper },
        { name: 'Moderasi Media Sosial', path: '/admin/media-sosial', icon: MessageSquareText },
        { name: 'Panggung Aksi', path: '/admin/panggung-aksi', icon: Vote },
        { name: 'Bantuan Darurat', path: '/admin/bantuan-darurat', icon: LifeBuoy },
    ],

    super_admin: [
        { name: 'Dashboard', path: '/super-admin/dashboard', icon: LayoutDashboard },
        { name: 'Informasi Resmi', path: '/informasi', icon: Newspaper },
        { name: 'Media Sosial', path: '/media-sosial', icon: MessageSquareText },
        { name: 'Panggung Aksi', path: '/panggung-aksi', icon: Vote },
        { name: 'Bantuan Darurat', path: '/bantuan-darurat', icon: LifeBuoy },
    ],
};

const roleLabels = {
    user: 'Portal Warga',
    admin: 'Panel Administrator',
    super_admin: 'Panel Super Administrator',
};

const accountPaths = {
    user: '/akun',
    admin: '/admin/akun',
    super_admin: '/super-admin/akun',
};

export default function Sidebar({ open, onClose, onLogout }) {
    const { user } = useAuth();

    const role = user?.peran || 'user';
    const menuItems = menuByRole[role] || menuByRole.user;
    const roleLabel = roleLabels[role] || 'Portal SIKAP';
    const accountPath = accountPaths[role] || '/akun';

    return (
        <>
            {/* Overlay Mobile */}
            {open && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 flex w-64 flex-col
                    bg-[#173F75] text-white
                    transition-transform duration-300
                    lg:translate-x-0
                    ${open ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                            <Landmark size={23} />
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold tracking-wide">
                                SIKAP
                            </h1>

                            <p className="text-[11px] text-blue-200">
                                {roleLabel}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Menu */}
                <div className="flex-1 overflow-y-auto px-4 py-7">
                    <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                        Menu Utama
                    </p>

                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={
                                        item.path === '/dashboard' ||
                                        item.path === '/admin/dashboard' ||
                                        item.path === '/super-admin/dashboard'
                                    }
                                    onClick={onClose}
                                    className={({ isActive }) => `
                                        flex items-center gap-3 rounded-xl px-4 py-3
                                        text-sm font-medium transition-all
                                        ${
                                            isActive
                                                ? 'bg-white text-[#173F75] shadow-sm'
                                                : 'text-blue-100 hover:bg-white/10 hover:text-white'
                                        }
                                    `}
                                >
                                    <Icon size={19} />
                                    {item.name}
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* Pengaturan */}
                    <p className="mb-4 mt-9 px-3 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                        Pengaturan
                    </p>

                    <NavLink
                        to={accountPath}
                        end
                        onClick={onClose}
                        className={({ isActive }) => `
                            flex items-center gap-3 rounded-xl px-4 py-3
                            text-sm font-medium transition-all
                            ${
                                isActive
                                    ? 'bg-white text-[#173F75] shadow-sm'
                                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                            }
                        `}
                    >
                        <UserRound size={19} />
                        Akun Saya
                    </NavLink>
                </div>

                {/* Footer */}
                <div className="border-t border-white/10 p-4">
                    <div className="mb-3 rounded-xl bg-white/10 p-3">
                        <p className="text-xs font-semibold">
                            {role === 'user'
                                ? 'Suara Anda Berarti'
                                : 'Panel Pengelolaan SIKAP'}
                        </p>

                        <p className="mt-1 text-[11px] leading-relaxed text-blue-200">
                            {role === 'user'
                                ? 'Bersama membangun lingkungan yang lebih baik.'
                                : 'Kelola informasi dan layanan publik melalui SIKAP.'}
                        </p>
                    </div>

                    <button
                        onClick={onLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white transition hover:bg-red-500/20 hover:text-red-200"
                    >
                        <LogOut size={19} />
                        Keluar
                    </button>
                </div>
            </aside>
        </>
    );
}
