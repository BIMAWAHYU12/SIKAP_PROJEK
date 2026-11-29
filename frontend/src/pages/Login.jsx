import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
    const [email, setEmail] = useState('');
    const [kataSandi, setKataSandi] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post('/login', {
                email: email,
                kata_sandi: kataSandi
            });

            // Simpan token ke localStorage
            localStorage.setItem('token', response.data.access_token);
            localStorage.setItem('user', JSON.stringify(response.data.data));

            alert('Login berhasil!');
            navigate('/'); // Pindah ke halaman utama / beranda
        } catch (err) {
            setError(err.response?.data?.message || 'Terjadi kesalahan saat login.');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Masuk ke SIKAP</h2>
                {error && <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">{error}</div>}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Kata Sandi</label>
                        <input 
                            type="password" 
                            value={kataSandi} 
                            onChange={(e) => setKataSandi(e.target.value)} 
                            required 
                            className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                        />
                    </div>
                    <button type="submit" className="w-full rounded-md bg-blue-600 py-2 text-white font-semibold hover:bg-blue-700">
                        Masuk
                    </button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Belum punya akun? <Link to="/register" className="text-blue-600 hover:underline">Daftar di sini</Link>
                </p>
            </div>
        </div>
    );
}