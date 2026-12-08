import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { getTranslations } from '../../i18n/translations';
import { formatLocalizedPath } from '../../utils/url';

interface FooterProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const t = getTranslations(currentLang);
  const go = (rawPath: string) => onNavigate(formatLocalizedPath(rawPath, currentLang));

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="SimplePDF" className="w-7 h-7 rounded-lg" />
              <span className="text-lg font-extrabold text-slate-900">
                Simple<span className="text-brand-600">PDF</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">{t.footerTagline}</p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              {t.footerToolsHeading}
            </h2>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <button
                  onClick={() => go('/merge-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navMergePdf}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/split-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navSplitPdf}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/blog/how-to-merge-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerHowToMerge}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/blog/how-to-split-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerHowToSplit}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/faq')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerFaqs}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              {t.footerLegalHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600">
              <li>
                <button
                  onClick={() => go('/about')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerAbout}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/contact')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerContact}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/privacy')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerPrivacy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/terms')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerTerms}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/disclaimer')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerDisclaimer}
                </button>
              </li>
              <li>
                <button
                  onClick={() => go('/cookies')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerCookies}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. {t.footerRights}
          </span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.footerClientSide}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
