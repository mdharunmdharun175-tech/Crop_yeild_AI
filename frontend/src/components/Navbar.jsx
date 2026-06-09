import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Menu, X, Sprout, Globe } from 'lucide-react';

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: t('home') },
    { to: '/predict', label: t('predict') },
    { to: '/dashboard', label: t('dashboard') },
    { to: '/about', label: t('about') },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b border-leaf-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-leaf-500 rounded-xl flex items-center justify-center shadow group-hover:bg-leaf-600 transition-colors">
            <Sprout size={20} className="text-white" />
          </div>
          <span className="font-bold text-leaf-800 text-lg tracking-tight hidden sm:block">
            AI<span className="text-leaf-500">Farm</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${isActive(l.to)
                  ? 'bg-leaf-500 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-leaf-50 hover:text-leaf-700'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right: Lang + Hamburger */}
        <div className="flex items-center gap-2">
          <button onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-leaf-200 text-sm font-medium text-leaf-700 hover:bg-leaf-50 transition-all">
            <Globe size={15} />
            <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition" onClick={() => setOpen(o => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-leaf-100 bg-white px-4 py-2 animate-fade-in">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              onClick={() => setOpen(false)}
              className={`block px-4 py-3 rounded-lg mb-1 text-sm font-medium transition-all
                ${isActive(l.to)
                  ? 'bg-leaf-500 text-white'
                  : 'text-gray-600 hover:bg-leaf-50'}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
