
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        localStorage.getItem('token')
    );
    const [loading, setLoading] = useState(true);

    // Memeriksa token saat aplikasi pertama kali dibuka
    useEffect(() => {
        const checkAuth = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get('/user');
                setUser(response.data);
            } catch (error) {
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Login
    const login = async (credentials) => {
        const response = await api.post('/login', credentials);

        const accessToken = response.data.access_token;
        const userData = response.data.data;

        localStorage.setItem('token', accessToken);

        setToken(accessToken);
        setUser(userData);

        return userData;
    };

    // Register
    const register = async (formData) => {
        const response = await api.post('/register', formData);

        const accessToken = response.data.access_token;
        const userData = response.data.data;

        localStorage.setItem('token', accessToken);

        setToken(accessToken);
        setUser(userData);

        return userData;
    };

    // Logout
    const logout = async () => {
        try {
            await api.post('/logout');
        } finally {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isAuthenticated: Boolean(user && token),
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
