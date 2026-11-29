import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
    const [nama, setNama] = useState('');
    const [email, setEmail] = useState('');
    const [kataSandi, setKataSandi] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post('/register', {
                nama: nama,
                email: email,
                kata_sandi: kataSandi
            });

            localStorage.setItem('token', response.data.access_token);
            localStorage.setItem('user', JSON.stringify(response.data.data));

            alert('Registrasi berhasil!');
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Terjadi kesalahan saat registrasi.');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Daftar Akun SIKAP</h2>
                {error && <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">{error}</div>}
                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                        <input 
                            type="text" 
                            value={nama} 
                            onChange={(e) => setNama(e.target.value)} 
                            required 
                            className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                        />
                    </div>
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
                        <label className="block text-sm font-medium text-gray-700">Kata Sandi (Min. 6 Karakter)</label>
                        <input 
                            type="password" 
                            value={kataSandi} 
                            onChange={(e) => setKataSandi(e.target.value)} 
                            required 
                            className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                        />
                    </div>
                    <button type="submit" className="w-full rounded-md bg-green-600 py-2 text-white font-semibold hover:bg-green-700">
                        Daftar
                    </button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-600">
                    Sudah punya akun? <Link to="/login" className="text-blue-600 hover:underline">Masuk</Link>
                </p>
            </div>
        </div>
    );
}