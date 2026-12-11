import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/faqs';
import { formatLocalizedPath } from '../utils/url';
import { AppLink } from '../components/common/AppLink';
import { ArrowLeft, ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqPageProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ currentLang, onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <AppLink
          to={formatLocalizedPath('/', currentLang)}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help &amp; Answers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Everything you need to know about merging PDFs, splitting pages, file privacy, and browser compatibility.
          </p>
        </header>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 bg-slate-50/60 hover:bg-slate-50 transition-colors"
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

        <div className="flex flex-wrap items-center justify-center gap-3">
          <AppLink
            to={formatLocalizedPath('/merge-pdf', currentLang)}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
          >
            <span>Try Merge PDF</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
          <AppLink
            to={formatLocalizedPath('/split-pdf', currentLang)}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
          >
            <span>Try Split PDF</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>
      </div>
    </div>
  );
};
