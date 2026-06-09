import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LangProvider } from './context/LangContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Predict from './pages/Predict';
import Result from './pages/Result';
import Dashboard from './pages/Dashboard';
import About from './pages/About';

function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <div className="min-h-screen font-body">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/result" element={<Result />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
          </Routes>

          {/* Footer */}
          <footer className="bg-leaf-900 text-leaf-300 text-center py-6 text-sm mt-8">
            <p>🌾 AI Smart Farming System — Empowering Farmers with AI</p>
            <p className="text-leaf-500 text-xs mt-1">Built with React · FastAPI · Scikit-learn · OpenWeatherMap</p>
          </footer>
        </div>
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
