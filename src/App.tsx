import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ShaderBackground from './components/ShaderBackground';
import LandingPage from './pages/LandingPage';
import CardEditor from './pages/CardEditor';
import CardGallery from './pages/CardGallery';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen relative text-on-surface bg-background select-none">
        {/* Animated WebGL Shader Background */}
        <ShaderBackground />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Main Routed Content Area */}
        <main className="flex-grow flex flex-col pt-20">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<LandingPage />} />
            <Route path="/editor" element={<CardEditor />} />
            <Route path="/gallery" element={<CardGallery />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;
