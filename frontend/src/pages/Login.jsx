
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Landmark,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck,
    Users,
    Newspaper,
    LoaderCircle,
    AlertCircle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [kataSandi, setKataSandi] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            const userData = await login({
                email,
                kata_sandi: kataSandi,
            });

            if (userData.peran === 'super_admin') {
                navigate('/super-admin/dashboard', { replace: true });
            } else if (userData.peran === 'admin') {
                navigate('/admin/dashboard', { replace: true });
            } else if (userData.peran === 'user') {
                navigate('/dashboard', { replace: true });
            } else {
                setError('Role akun tidak dikenali.');
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Email atau kata sandi salah.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7FB] px-4 py-10">

            {/* BACKGROUND DECORATION */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />

            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_20px_70px_rgba(23,63,117,0.12)]">

                <div className="grid min-h-[600px] md:grid-cols-2">

                    {/* LEFT SIDE - BRANDING */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-[#173F75] p-10 text-white md:flex lg:p-12">

                        {/* Decoration */}
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[40px] border-white/5" />
                        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[50px] border-white/5" />

                        <div className="relative z-10">

                            {/* LOGO */}
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                                    <Landmark size={27} />
                                </div>

                                <div>
                                    <h1 className="text-2xl font-extrabold tracking-wider">
                                        SIKAP
                                    </h1>
                                    <p className="text-xs text-blue-200">
                                        Portal Informasi Publik
                                    </p>
                                </div>
                            </div>

                            {/* MAIN TEXT */}
                            <div className="mt-20">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
                                    <span className="h-2 w-2 rounded-full bg-orange-400" />
                                    Sistem Informasi Publik
                                </div>

                                <h2 className="text-4xl font-extrabold leading-tight lg:text-5xl">
                                    Suara Anda,
                                    <br />
                                    <span className="text-orange-400">
                                        Perubahan Kita.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
                                    Bersama membangun ruang publik yang
                                    transparan, informatif, dan partisipatif
                                    melalui Sistem Informasi Kebijakan dan
                                    Aspirasi Publik.
                                </p>
                            </div>
                        </div>

                        {/* FEATURES */}
                        <div className="relative z-10 mt-12 space-y-5">

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <Newspaper size={21} className="text-orange-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold">
                                        Informasi Resmi
                                    </p>
                                    <p className="mt-1 text-xs text-blue-200">
                                        Akses informasi publik secara mudah.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <Users size={21} className="text-orange-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold">
                                        Partisipasi Masyarakat
                                    </p>
                                    <p className="mt-1 text-xs text-blue-200">
                                        Sampaikan aspirasi dan pendapat Anda.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <ShieldCheck size={21} className="text-orange-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold">
                                        Layanan Terintegrasi
                                    </p>
                                    <p className="mt-1 text-xs text-blue-200">
                                        Satu portal untuk berbagai layanan publik.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <p className="relative z-10 mt-10 text-xs text-blue-200/70">
                            © {new Date().getFullYear()} SIKAP. Hak cipta dilindungi.
                        </p>
                    </div>

                    {/* RIGHT SIDE - LOGIN FORM */}
                    <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">

                        {/* MOBILE LOGO */}
                        <div className="mb-10 flex items-center gap-3 md:hidden">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173F75] text-white">
                                <Landmark size={26} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-extrabold tracking-wide text-[#173F75]">
                                    SIKAP
                                </h1>
                                <p className="text-xs text-gray-500">
                                    Portal Informasi Publik
                                </p>
                            </div>
                        </div>

                        {/* FORM HEADING */}
                        <div className="mb-8">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#173F75]">
                                <LockKeyhole size={24} />
                            </div>

                            <h2 className="text-3xl font-extrabold text-gray-900">
                                Selamat Datang!
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Masuk ke akun SIKAP Anda untuk melanjutkan
                                dan berpartisipasi dalam layanan publik.
                            </p>
                        </div>

                        {/* ERROR MESSAGE */}
                        {error && (
                            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0 text-red-500"
                                />

                                <p className="text-sm leading-5 text-red-600">
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* LOGIN FORM */}
                        <form onSubmit={handleLogin} className="space-y-5">

                            {/* EMAIL */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Alamat Email
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="nama@email.com"
                                        autoComplete="email"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#173F75] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />
                                </div>
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-semibold text-gray-700"
                                    >
                                        Kata Sandi
                                    </label>
                                </div>

                                <div className="relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={kataSandi}
                                        onChange={(e) => setKataSandi(e.target.value)}
                                        placeholder="Masukkan kata sandi"
                                        autoComplete="current-password"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#173F75] focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#173F75]"
                                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F75] py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition duration-200 hover:bg-[#102F59] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? (
                                    <>
                                        <LoaderCircle size={19} className="animate-spin" />
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        Masuk ke Akun
                                        <ArrowRight size={19} />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* REGISTER LINK */}
                        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
                            <p className="text-sm text-gray-500">
                                Belum memiliki akun?
                            </p>

                            <Link
                                to="/register"
                                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#173F75] transition hover:text-orange-500"
                            >
                                Daftar akun sekarang
                                <ArrowRight size={16} />
                            </Link>
                        </div>

                        {/* BACK TO PUBLIC PORTAL */}
                        <div className="mt-8 text-center">
                            <Link
                                to="/"
                                className="text-xs font-medium text-gray-400 transition hover:text-[#173F75]"
                            >
                                ← Kembali ke Portal SIKAP
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
