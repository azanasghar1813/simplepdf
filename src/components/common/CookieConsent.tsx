import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { AppLink } from './AppLink';
import { getTranslations } from '../../i18n/translations';
import { formatLocalizedPath } from '../../utils/url';

interface CookieConsentProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

const CONSENT_KEY = 'simplepdf_cookie_consent';

export const CookieConsent: React.FC<CookieConsentProps> = ({ currentLang, onNavigate }) => {
  const [visible, setVisible] = useState(false);
  const t = getTranslations(currentLang);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(new CustomEvent('simplepdf:cookie-consent', { detail: choice }));
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-soft-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {t.cookieText}{' '}
          <AppLink
            to={formatLocalizedPath('/cookies', currentLang)}
            onNavigate={onNavigate}
            className="text-brand-600 font-semibold underline hover:text-brand-700"
          >
            {t.cookiePolicyLink}
          </AppLink>{' '}
          •{' '}
          <AppLink
            to={formatLocalizedPath('/privacy', currentLang)}
            onNavigate={onNavigate}
            className="text-brand-600 font-semibold underline hover:text-brand-700"
          >
            {t.privacyPolicyLink}
          </AppLink>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-shrink-0">
        <button
          onClick={() => handleChoice('essential')}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
        >
          {t.cookieEssential}
        </button>
        <button
          onClick={() => handleChoice('accepted')}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-xs transition-colors"
        >
          {t.cookieAccept}
        </button>
        <button
          onClick={() => handleChoice('essential')}
          aria-label="Close cookie banner"
          className="p-1.5 text-slate-400 hover:text-slate-600"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
