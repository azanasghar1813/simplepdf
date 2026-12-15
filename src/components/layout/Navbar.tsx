import React, { useState } from 'react';
import { Files, Scissors, Minimize2, Image, FileImage, Menu, X } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { AppLink } from '../common/AppLink';
import { getTranslations } from '../../i18n/translations';
import { parsePath, formatLocalizedPath } from '../../utils/url';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, cleanPath } = parsePath(currentPath);
  const t = getTranslations(lang);

  const navItems = [
    { label: t.navMergePdf, path: '/merge-pdf', icon: Files },
    { label: t.navSplitPdf, path: '/split-pdf', icon: Scissors },
    { label: t.navCompressPdf, path: '/compress-pdf', icon: Minimize2 },
    { label: t.navJpgToPdf, path: '/jpg-to-pdf', icon: Image },
    { label: t.navPdfToJpg, path: '/pdf-to-jpg', icon: FileImage },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <AppLink
          to={formatLocalizedPath('/', lang)}
          onNavigate={onNavigate}
          onClick={closeMobile}
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <img src="/logo.svg" alt="" aria-hidden="true" className="w-8 h-8 rounded-lg" />
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Simple<span className="text-brand-600">PDF</span>
          </span>
        </AppLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = cleanPath === item.path;
            return (
              <AppLink
                key={item.path}
                to={formatLocalizedPath(item.path, lang)}
                onNavigate={onNavigate}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </AppLink>
            );
          })}

          <AppLink
            to="/blog"
            onNavigate={onNavigate}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              cleanPath.startsWith('/blog')
                ? 'text-brand-600 bg-brand-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navGuides}
          </AppLink>

          <AppLink
            to="/about"
            onNavigate={onNavigate}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              cleanPath === '/about'
                ? 'text-brand-600 bg-brand-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navAbout}
          </AppLink>

          <AppLink
            to="/contact"
            onNavigate={onNavigate}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              cleanPath === '/contact'
                ? 'text-brand-600 bg-brand-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navContact}
          </AppLink>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher currentPath={currentPath} onNavigate={onNavigate} />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = cleanPath === item.path;
            return (
              <AppLink
                key={item.path}
                to={formatLocalizedPath(item.path, lang)}
                onNavigate={onNavigate}
                onClick={closeMobile}
                className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{item.label}</span>
              </AppLink>
            );
          })}
          <AppLink
            to="/blog"
            onNavigate={onNavigate}
            onClick={closeMobile}
            className="block w-full text-start px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            {t.navGuides}
          </AppLink>
          <AppLink
            to="/about"
            onNavigate={onNavigate}
            onClick={closeMobile}
            className="block w-full text-start px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            {t.footerAbout}
          </AppLink>
          <AppLink
            to="/contact"
            onNavigate={onNavigate}
            onClick={closeMobile}
            className="block w-full text-start px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            {t.footerContact}
          </AppLink>
        </div>
      )}
    </header>
  );
};
