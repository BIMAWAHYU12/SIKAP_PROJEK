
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
    Users,
    ShieldCheck,
    Activity,
    Settings,
    Image,
    LogIn,
    UserPlus,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';

// ========================================
// MENU BERDASARKAN ROLE
// ========================================

const menuByRole = {
    // GUEST
    guest: [
        {
            title: 'Menu Utama',
            items: [
                { name: 'Beranda', path: '/dashboard', icon: LayoutDashboard },
                { name: 'Informasi Resmi', path: '/informasi', icon: Newspaper },
                { name: 'Media Sosial', path: '/media-sosial', icon: MessageSquareText },
                { name: 'Panggung Aksi', path: '/panggung-aksi', icon: Vote },
                { name: 'Bantuan Darurat', path: '/bantuan-darurat', icon: LifeBuoy },
            ],
        },
    ],

    // WARGA
    user: [
        {
            title: 'Menu Utama',
            items: [
                { name: 'Beranda', path: '/dashboard', icon: LayoutDashboard },
                { name: 'Informasi Resmi', path: '/informasi', icon: Newspaper },
                { name: 'Media Sosial', path: '/media-sosial', icon: MessageSquareText },
                { name: 'Panggung Aksi', path: '/panggung-aksi', icon: Vote },
                { name: 'Bantuan Darurat', path: '/bantuan-darurat', icon: LifeBuoy },
            ],
        },
    ],

    // ADMIN
    admin: [
        {
            title: 'Menu Utama',
            items: [
                { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
            ],
        },
        {
            title: 'Operasional',
            items: [
                { name: 'Informasi Resmi', path: '/admin/informasi', icon: Newspaper },
                { name: 'Moderasi Media Sosial', path: '/admin/media-sosial', icon: MessageSquareText },
                { name: 'Panggung Aksi', path: '/admin/panggung-aksi', icon: Vote },
                { name: 'Bantuan Darurat', path: '/admin/bantuan-darurat', icon: LifeBuoy },
            ],
        },
    ],

    // SUPER ADMIN
    super_admin: [
        {
            title: 'Menu Utama',
            items: [
                { name: 'Dashboard', path: '/super-admin/dashboard', icon: LayoutDashboard },
            ],
        },
        {
            title: 'Operasional Admin',
            items: [
                { name: 'Informasi Resmi', path: '/admin/informasi', icon: Newspaper },
                { name: 'Moderasi Media Sosial', path: '/admin/media-sosial', icon: MessageSquareText },
                { name: 'Panggung Aksi', path: '/admin/panggung-aksi', icon: Vote },
                { name: 'Bantuan Darurat', path: '/admin/bantuan-darurat', icon: LifeBuoy },
            ],
        },
        {
            title: 'Manajemen Sistem',
            items: [
                { name: 'Manajemen Admin', path: '/super-admin/admin', icon: UserRound },
                { name: 'Manajemen Pengguna', path: '/super-admin/pengguna', icon: Users },
                { name: 'Hak Akses', path: '/super-admin/hak-akses', icon: ShieldCheck },
                { name: 'Monitoring Aktivitas', path: '/super-admin/aktivitas', icon: Activity },
                { name: 'Pengaturan Sistem', path: '/super-admin/pengaturan', icon: Settings },
                { name: 'Kelola Highlight Banner', path: '/super-admin/banner', icon: Image },
            ],
        },
    ],
};

// ========================================
// LABEL ROLE
// ========================================

const roleLabels = {
    guest: 'Portal Publik',
    user: 'Portal Warga',
    admin: 'Panel Administrator',
    super_admin: 'Panel Super Administrator',
};

// ========================================
// ROUTE AKUN
// ========================================

const accountPaths = {
    user: '/akun',
    admin: '/admin/akun',
    super_admin: '/super-admin/akun',
};

// ========================================
// KOMPONEN LINK SIDEBAR
// ========================================

function SidebarLink({ item, onClose }) {
    const Icon = item.icon;

    const isDashboard = [
        '/dashboard',
        '/admin/dashboard',
        '/super-admin/dashboard',
    ].includes(item.path);

    return (
        <NavLink
            to={item.path}
            end={isDashboard}
            onClick={onClose}
            className={({ isActive }) => `
                flex min-w-0 items-center gap-3 rounded-xl px-4 py-3
                text-sm font-medium transition-all duration-200
                ${
                    isActive
                        ? 'bg-white text-[#173F75] shadow-sm'
                        : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }
            `}
        >
            <Icon size={19} className="shrink-0" />

            <span className="min-w-0 truncate">
                {item.name}
            </span>
        </NavLink>
    );
}

// ========================================
// SIDEBAR COMPONENT
// ========================================

export default function Sidebar({ open, onClose, onLogout }) {
    const { user } = useAuth();

    const isGuest = !user;
    const role = isGuest ? 'guest' : user.peran;

    const menuGroups = menuByRole[role] || menuByRole.guest;
    const roleLabel = roleLabels[role] || 'Portal SIKAP';
    const accountPath = accountPaths[role];

    return (
        <>
            {/* OVERLAY MOBILE */}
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
                {/* LOGO */}
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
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
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* MENU NAVIGASI */}
                <div className="flex-1 overflow-y-auto px-4 py-6">
                    {menuGroups.map((group) => (
                        <div key={group.title} className="mb-7">
                            <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                                {group.title}
                            </p>

                            <nav className="space-y-1.5">
                                {group.items.map((item) => (
                                    <SidebarLink
                                        key={item.path}
                                        item={item}
                                        onClose={onClose}
                                    />
                                ))}
                            </nav>
                        </div>
                    ))}

                    {/* AKUN GUEST */}
                    {isGuest ? (
                        <div className="mb-4">
                            <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                                Akun
                            </p>

                            <div className="space-y-2">
                                <NavLink
                                    to="/login"
                                    onClick={onClose}
                                    className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#173F75] transition hover:bg-blue-50"
                                >
                                    <LogIn size={19} />
                                    Masuk
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    onClick={onClose}
                                    className="flex items-center gap-3 rounded-xl border border-orange-400 px-4 py-3 text-sm font-semibold text-orange-300 transition hover:bg-orange-400/10"
                                >
                                    <UserPlus size={19} />
                                    Daftar Akun
                                </NavLink>
                            </div>

                            <p className="mt-3 px-3 text-[11px] leading-relaxed text-blue-200">
                                Masuk atau daftar untuk mulai menyampaikan aspirasi dan berpartisipasi di SIKAP.
                            </p>
                        </div>
                    ) : (
                        /* PENGATURAN AKUN PENGGUNA LOGIN */
                        <div className="mb-4">
                            <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                                Pengaturan
                            </p>

                            <SidebarLink
                                item={{
                                    name: 'Akun Saya',
                                    path: accountPath,
                                    icon: UserRound,
                                }}
                                onClose={onClose}
                            />
                        </div>
                    )}
                </div>

                {/* FOOTER */}
                <div className="shrink-0 border-t border-white/10 p-4">
                    <div className="mb-3 rounded-xl bg-white/10 p-3">
                        <p className="text-xs font-semibold">
                            {isGuest
                                ? 'Selamat Datang di SIKAP'
                                : role === 'user'
                                    ? 'Suara Anda Berarti'
                                    : 'Panel Pengelolaan SIKAP'}
                        </p>

                        <p className="mt-1 text-[11px] leading-relaxed text-blue-200">
                            {isGuest
                                ? 'Jelajahi informasi dan layanan publik. Masuk untuk berpartisipasi.'
                                : role === 'user'
                                    ? 'Bersama membangun lingkungan yang lebih baik.'
                                    : 'Kelola informasi dan layanan publik melalui SIKAP.'}
                        </p>
                    </div>

                    {/* LOGOUT HANYA UNTUK PENGGUNA LOGIN */}
                    {!isGuest && (
                        <button
                            type="button"
                            onClick={onLogout}
                            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white transition hover:bg-red-500/20 hover:text-red-200"
                        >
                            <LogOut size={19} />
                            Keluar
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
}
