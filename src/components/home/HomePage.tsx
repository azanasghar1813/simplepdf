import React, { useState } from 'react';
import { TOOLS } from '../../data/tools';
import { Icon } from '../common/Icon';
import { AppLink } from '../common/AppLink';
import { getTranslations } from '../../i18n/translations';
import { isRTL } from '../../i18n/languages';
import { formatLocalizedPath } from '../../utils/url';
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Zap,
  Lock,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';

interface HomePageProps {
  currentLang: string;
  onSelectTool: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ currentLang, onSelectTool }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = getTranslations(currentLang);
  const rtl = isRTL(currentLang);
  const DirArrow = rtl ? ArrowLeft : ArrowRight;

  const localizedCards = [
    {
      ...TOOLS[0],
      name: t.mergeTool.name,
      description: t.mergeTool.description,
    },
    {
      ...TOOLS[1],
      name: t.splitTool.name,
      description: t.splitTool.description,
    },
    {
      ...TOOLS[2],
      name: t.compressTool.name,
      description: t.compressTool.description,
    },
    {
      ...TOOLS[3],
      name: t.jpgToPdfTool.name,
      description: t.jpgToPdfTool.description,
    },
    {
      ...TOOLS[4],
      name: t.pdfToJpgTool.name,
      description: t.pdfToJpgTool.description,
    },
  ];

  const mergePath = formatLocalizedPath('/merge-pdf', currentLang);
  const splitPath = formatLocalizedPath('/split-pdf', currentLang);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero */}
        <section className="text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            {t.heroTitleStart}{' '}
            <span className="text-brand-600">{t.heroTitleAccent}</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>
        </section>

        {/* Tool Cards */}
        <section aria-label="PDF Tools" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {localizedCards.map((tool) => (
            <AppLink
              key={tool.id}
              to={formatLocalizedPath(tool.path, currentLang)}
              onNavigate={onSelectTool}
              className={`group ${rtl ? 'text-right' : 'text-left'} bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-soft hover:shadow-soft-lg hover:border-brand-300 transition-all flex flex-col justify-between space-y-6`}
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Icon name={tool.icon} className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {tool.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm font-bold text-brand-600 pt-2">
                <span>
                  {t.openTool} {tool.name}
                </span>
                <DirArrow className="w-4 h-4 transition-transform" />
              </div>
            </AppLink>
          ))}
        </section>

        {/* Highlights */}
        <section aria-label="Why SimplePDF" className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">{t.whyZeroTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{t.whyZeroDesc}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">{t.whyFastTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{t.whyFastDesc}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">{t.whyFreeTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{t.whyFreeDesc}</p>
          </div>
        </section>

        {/* Detailed Tool Guide */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t.guideHeading}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.guideSubheading}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.guideIntroExtra}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                <AppLink
                  to={mergePath}
                  onNavigate={onSelectTool}
                  className="hover:text-brand-600 transition-colors"
                >
                  {t.howMergeHelps}
                </AppLink>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.mergeTool.whatItDoes}</p>
              <ul className="space-y-2 pt-1">
                {t.mergeTool.features.slice(0, 3).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                <AppLink
                  to={splitPath}
                  onNavigate={onSelectTool}
                  className="hover:text-brand-600 transition-colors"
                >
                  {t.howSplitHelps}
                </AppLink>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.splitTool.whatItDoes}</p>
              <ul className="space-y-2 pt-1">
                {t.splitTool.features.slice(0, 3).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Home FAQs */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-brand-600" />
              <h2 className="text-xl font-extrabold text-slate-900">{t.faqHeading}</h2>
            </div>

            <AppLink
              to="/faq"
              onNavigate={onSelectTool}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline shrink-0"
            >
              {t.footerFaqs}
            </AppLink>
          </div>

          <div className="space-y-3">
            {t.homeFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={`w-full px-5 py-4 ${rtl ? 'text-right' : 'text-left'} flex items-center justify-between gap-4 bg-slate-50/60 hover:bg-slate-50 transition-colors`}
                  >
                    <span className="font-bold text-sm text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`px-5 py-4 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100 ${
                      isOpen ? '' : 'hidden'
                    }`}
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
