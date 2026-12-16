
import { ArrowUpRight, Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WelcomeBanner({ name }) {
    const navigate = useNavigate();

    return (
        <section className="relative overflow-hidden rounded-2xl bg-[#173F75] px-6 py-8 text-white shadow-sm md:px-9 md:py-10">
            <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
                    <span className="h-2 w-2 rounded-full bg-orange-400" />
                    Portal Partisipasi Publik
                </span>

                <h1 className="mt-5 text-2xl font-bold leading-tight text-white md:text-3xl">
                    Selamat datang, {name}!
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 md:text-base">
                    Suara Anda, perubahan bersama. Mari berpartisipasi
                    menyampaikan aspirasi dan membangun lingkungan
                    yang lebih baik.
                </p>

                <button
                    onClick={() => navigate('/media-sosial')}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                    Sampaikan Aspirasi
                    <ArrowUpRight size={17} />
                </button>
            </div>

            <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-blue-600/50" />

            <div className="absolute right-12 top-12 hidden rounded-2xl border border-white/15 bg-white/10 p-5 md:block">
                <Megaphone size={54} className="text-orange-300" />
            </div>
        </section>
    );
}
