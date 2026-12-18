import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { AppLink } from '../common/AppLink';
import { getTranslations } from '../../i18n/translations';
import { formatLocalizedPath } from '../../utils/url';
import { getPublishedLanguages } from '../../i18n/languages';

interface FooterProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const t = getTranslations(currentLang);

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <AppLink
              to={formatLocalizedPath('/', currentLang)}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2"
            >
              <img src="/logo.svg" alt="" aria-hidden="true" className="w-7 h-7 rounded-lg" />
              <span className="text-lg font-extrabold text-slate-900">
                Simple<span className="text-brand-600">PDF</span>
              </span>
            </AppLink>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">{t.footerTagline}</p>
            <nav aria-label="Languages" className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600">
              {getPublishedLanguages().map(({ code, nativeName }) => (
                <AppLink key={code} to={formatLocalizedPath('/', code)} onNavigate={onNavigate}
                  className="hover:underline hover:text-brand-600">
                  <span lang={code} dir="auto">{nativeName}</span>
                </AppLink>
              ))}
            </nav>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              {t.footerToolsHeading}
            </h2>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <AppLink
                  to={formatLocalizedPath('/merge-pdf', currentLang)}
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navMergePdf}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to={formatLocalizedPath('/split-pdf', currentLang)}
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navSplitPdf}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to={formatLocalizedPath('/compress-pdf', currentLang)}
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navCompressPdf}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to={formatLocalizedPath('/jpg-to-pdf', currentLang)}
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navJpgToPdf}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to={formatLocalizedPath('/pdf-to-jpg', currentLang)}
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.navPdfToJpg}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/blog/how-to-merge-pdf"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerHowToMerge}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/blog/how-to-split-pdf"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerHowToSplit}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/blog/pdf-split-and-merge-basic-guide"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  PDF Split &amp; Merge Guide
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/faq"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerFaqs}
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              {t.footerLegalHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600">
              <li>
                <AppLink
                  to="/about"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerAbout}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/contact"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerContact}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/privacy"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerPrivacy}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/terms"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerTerms}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/disclaimer"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerDisclaimer}
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/cookies"
                  onNavigate={onNavigate}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  {t.footerCookies}
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            &copy; 2026 {SITE_CONFIG.name}. {t.footerRights}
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
