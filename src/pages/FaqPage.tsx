import React, { useState } from 'react';
import { formatLocalizedPath } from '../utils/url';
import { ArrowLeft, ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqPageProps {
  currentLang: string;
  onNavigate: (path: string) => void;
}

export const FAQ_ITEMS = [
  {
    question: 'Are SimplePDF Merge and Split tools completely free?',
    answer:
      'Yes. Both Merge PDF and Split PDF are 100% free with no hidden fees, no account sign-up, and no watermarks on your downloaded files.',
  },
  {
    question: 'Are my PDF files uploaded to any server?',
    answer:
      'Never. SimplePDF runs 100% locally inside your web browser using JavaScript memory. Your documents never leave your computer, tablet, or phone.',
  },
  {
    question: 'What is the maximum file size and file limit?',
    answer:
      'You can merge up to 20 PDF files at once (up to 100MB per file), and split PDFs up to 100MB per file.',
  },
  {
    question: 'Can I reorder PDF files before merging them?',
    answer:
      'Yes. After selecting your PDF files, use the Up and Down arrow buttons on each file card to set the exact page sequence before clicking Merge PDF.',
  },
  {
    question: 'How do I split specific pages vs. every page of a PDF?',
    answer:
      'In Split PDF, choose "Extract Custom Range" and type pages like "1-3, 5, 8-10" to create one PDF, or choose "Split Every Page (ZIP Archive)" to save every page as a separate PDF inside a ZIP file.',
  },
  {
    question: 'Why did I get an error on a password-protected PDF?',
    answer:
      'Encrypted PDFs prevent copying pages until unlocked. Please remove the password lock from the PDF before merging or splitting it.',
  },
  {
    question: 'Does SimplePDF work on Android, iPhone, Mac, and Windows?',
    answer:
      'Yes. SimplePDF works directly in Chrome, Safari, Edge, and Firefox across Windows, macOS, Linux, Android, and iOS without installing any app.',
  },
];

export const FaqPage: React.FC<FaqPageProps> = ({ currentLang, onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <button
          onClick={() => onNavigate(formatLocalizedPath('/', currentLang))}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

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
                {isOpen && (
                  <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate(formatLocalizedPath('/merge-pdf', currentLang))}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
          >
            <span>Try Merge PDF</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate(formatLocalizedPath('/split-pdf', currentLang))}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
          >
            <span>Try Split PDF</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
