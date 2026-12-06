
import { Bell, Menu, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header({ user, title, subtitle, onMenuClick }) {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">

            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={23} />
                </button>

                <div>
                    <h2 className="text-base font-bold text-slate-800">
                        {title}
                    </h2>
                    <p className="hidden text-xs text-slate-500 sm:block">
                        {subtitle}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button
                    type="button"
                    aria-label="Notifikasi"
                    className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
                >
                    <Bell size={20} />
                </button>

                <div className="h-9 border-l border-slate-200" />

                <button
                    onClick={() => navigate('/akun')}
                    className="flex items-center gap-3 text-left"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                        {user?.nama?.charAt(0)?.toUpperCase() || 'W'}
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            {user?.nama || 'Warga'}
                        </p>
                        <p className="text-xs text-slate-500">
                            {user?.peran || 'Warga'}
                        </p>
                    </div>
                </button>
            </div>
        </header>
    );
}
