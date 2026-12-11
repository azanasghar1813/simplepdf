import React, { useState, useRef, useEffect } from 'react';
import { ALL_LANGUAGES, getPublishedLanguages, isRTL } from '../../i18n/languages';
import { parsePath, getEquivalentPath } from '../../utils/url';
import { ChevronDown, Check } from 'lucide-react';
import { FlagIcon } from '../common/FlagIcon';
import { AppLink } from '../common/AppLink';

interface LanguageSwitcherProps {
  currentPath: string;
  onNavigate: (newPath: string) => void;
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentPath,
  onNavigate,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { lang: currentLang } = parsePath(currentPath);
  const publishedLangs = getPublishedLanguages();
  const currentLangDef = ALL_LANGUAGES[currentLang] || ALL_LANGUAGES.en;
  const isCurrentRtl = isRTL(currentLang);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelectLanguage = (targetLang: string) => {
    setIsOpen(false);
    if (targetLang === currentLang) return;

    try {
      localStorage.setItem('simplepdf_preferred_lang', targetLang);
    } catch {
      // Ignore storage errors
    }

    const equivalentPath = getEquivalentPath(currentPath, targetLang);
    onNavigate(equivalentPath);
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select language. Current language is ${currentLangDef.nativeName}`}
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs hover:border-brand-300 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/20"
      >
        <FlagIcon
          countryCode={currentLangDef.countryCode}
          className="w-4 h-3 rounded-[2px] shadow-2xs shrink-0"
        />
        <span className="font-semibold text-slate-800 max-w-[72px] sm:max-w-none truncate">
          {currentLangDef.nativeName}
        </span>
        <span className="hidden sm:inline-block text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
          {currentLangDef.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          tabIndex={-1}
          className={`absolute right-0 mt-2 w-60 max-w-[calc(100vw-1rem)] rounded-2xl bg-white shadow-soft-lg border border-slate-200 py-2 z-50 animate-in focus:outline-none ${
            isCurrentRtl ? 'rtl' : 'ltr'
          }`}
        >
          <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1 flex items-center justify-between">
            <span>Languages</span>
            <span className="text-[10px] text-slate-400 font-normal">زبانیں / اللغات</span>
          </div>

          <div className="max-h-72 overflow-y-auto space-y-0.5 px-1">
            {publishedLangs.map((lang) => {
              const isSelected = lang.code === currentLang;
              const equivalentPath = getEquivalentPath(currentPath, lang.code);
              return (
                <AppLink
                  key={lang.code}
                  to={equivalentPath}
                  onNavigate={onNavigate}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors ${
                    isSelected
                      ? 'bg-brand-50 text-brand-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-100 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <FlagIcon
                      countryCode={lang.countryCode}
                      className="w-5 h-3.5 rounded-[2px] shadow-2xs"
                    />
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 uppercase border border-slate-200">
                      {lang.code.toUpperCase()}
                    </span>
                    <span className="text-slate-900 font-semibold">{lang.nativeName}</span>
                    <span className="text-[11px] text-slate-400">({lang.name})</span>
                  </div>

                  {isSelected && <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />}
                </AppLink>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
