
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [kataSandi, setKataSandi] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            const userData = await login({
                email,
                kata_sandi: kataSandi
            });

            // Pengalihan berdasarkan role
            if (userData.peran === 'super_admin') {
                navigate('/super-admin/dashboard', {
                    replace: true
                });
            } else if (userData.peran === 'admin') {
                navigate('/admin/dashboard', {
                    replace: true
                });
            } else if (userData.peran === 'user') {
                navigate('/dashboard', {
                    replace: true
                });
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
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">

                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
                    Masuk ke SIKAP
                </h2>

                {error && (
                    <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 w-full rounded-md border border-gray-300 p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Kata Sandi
                        </label>

                        <input
                            type="password"
                            value={kataSandi}
                            onChange={(e) => setKataSandi(e.target.value)}
                            required
                            className="mt-1 w-full rounded-md border border-gray-300 p-2"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {submitting ? 'Memproses...' : 'Masuk'}
                    </button>

                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Belum punya akun?{' '}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline"
                    >
                        Daftar di sini
                    </Link>
                </p>

            </div>
        </div>
    );
}
