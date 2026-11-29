import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/" 
          element={
            <div className="flex min-h-screen items-center justify-center bg-gray-100">
              <h1 className="text-2xl font-bold text-gray-800">
                Selamat Datang di Beranda SIKAP! 🎉
              </h1>
            </div>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;