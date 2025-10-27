import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GlassParticleLayer from './components/GlassParticleLayer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import AdminDashboard from './pages/AdminDashboard';
import BotDetailPage from './pages/BotDetailPage';
import './App.css'; // You can use App.css for any custom, non-Tailwind styles

function App() {
  return (
    // This main div should be simple and have no background styles
    <div className="relative min-h-screen">
      <GlassParticleLayer />

      <Router>
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/bot/:id" element={<BotDetailPage />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;

