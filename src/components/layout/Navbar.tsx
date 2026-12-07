import React, { useState } from 'react';
import { Files, Scissors, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Merge PDF', path: '/merge-pdf', icon: Files },
    { label: 'Split PDF', path: '/split-pdf', icon: Scissors },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <img src="/logo.svg" alt="SimplePDF" className="w-8 h-8 rounded-lg" />
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Simple<span className="text-brand-600">PDF</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-2" aria-label="Main navigation">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={() => handleNav('/about')}
            className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
              currentPath === '/about'
                ? 'text-brand-600 bg-brand-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            About
          </button>

          <button
            onClick={() => handleNav('/contact')}
            className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
              currentPath === '/contact'
                ? 'text-brand-600 bg-brand-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="sm:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => handleNav('/about')}
            className="w-full text-left px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            About Us
          </button>
          <button
            onClick={() => handleNav('/contact')}
            className="w-full text-left px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
};
