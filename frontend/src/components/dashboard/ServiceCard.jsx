
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ServiceCard({
    title,
    description,
    icon: Icon,
    color = 'blue',
    path,
}) {
    const navigate = useNavigate();

    const styles = {
        blue: {
            icon: 'bg-blue-50 text-blue-700 group-hover:bg-blue-700',
        },
        orange: {
            icon: 'bg-orange-50 text-orange-600 group-hover:bg-orange-500',
        },
    };

    return (
        <button
            onClick={() => navigate(path)}
            className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
        >
            <div className="flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:text-white ${styles[color].icon}`}>
                    <Icon size={23} />
                </div>

                <ArrowUpRight
                    size={18}
                    className="text-slate-300 transition group-hover:text-blue-700"
                />
            </div>

            <h3 className="mt-5 font-bold text-slate-800">
                {title}
            </h3>

            <p className="mt-2 min-h-10 text-xs leading-relaxed text-slate-500">
                {description}
            </p>

            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-700">
                Jelajahi layanan
                <ArrowUpRight size={14} />
            </div>
        </button>
    );
}
