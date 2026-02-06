import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

export const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-neutral-950/80 border-b border-neutral-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-700 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-black font-bold text-xl">dw</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-white group-hover:text-gold-400 transition-colors">
            GetPaidWithDW
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest transition-colors duration-200 hover:text-gold-400 ${
                location.pathname === link.path ? 'text-gold-500 border-b-2 border-gold-500' : 'text-neutral-400'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button (Simplified for this scope) */}
        <div className="md:hidden">
            <Link to="/store" className="text-gold-400 font-bold">Menu</Link>
        </div>
      </div>
    </header>
  );
};