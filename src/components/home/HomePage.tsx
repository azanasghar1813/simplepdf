import React, { useState } from 'react';
import { TOOLS } from '../../data/tools';
import { Icon } from '../common/Icon';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';

interface HomePageProps {
  onSelectTool: (path: string) => void;
}

const HOME_FAQS = [
  {
    question: 'Are Merge PDF and Split PDF completely free to use?',
    answer:
      'Yes! Both Merge PDF and Split PDF on SimplePDF are 100% free with no hidden fees, no sign-up walls, and no watermarks on your downloaded files.',
  },
  {
    question: 'Does SimplePDF upload my PDF files to a server?',
    answer:
      'No. All PDF merging, page extraction, and ZIP packaging happen locally inside your web browser using client-side JavaScript. Your documents never leave your device.',
  },
  {
    question: 'What is the difference between Merge PDF and Split PDF?',
    answer:
      'Merge PDF combines multiple separate PDF files into one unified document in your chosen order. Split PDF takes a single PDF and lets you extract specific page ranges or separate every page into individual PDFs.',
  },
  {
    question: 'Does SimplePDF work on mobile phones, Mac, and Windows?',
    answer:
      'Yes. SimplePDF works in any modern browser—Chrome, Safari, Edge, or Firefox—on Windows, macOS, Linux, Android, and iOS without installing any software.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onSelectTool }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero */}
        <section className="text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Private • Client-Side PDF Processing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Merge &amp; Split PDFs{' '}
            <span className="text-brand-600">Effortlessly</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Combine multiple PDF documents into one file or extract specific pages in seconds. Fast, free, no watermarks, and zero server uploads.
          </p>
        </section>

        {/* Two Tool Cards */}
        <section aria-label="PDF Tools" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onSelectTool(tool.path)}
              className="group text-left bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-soft hover:shadow-soft-lg hover:border-brand-300 transition-all flex flex-col justify-between space-y-6"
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
                <span>Open {tool.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </section>

        {/* Highlights */}
        <section aria-label="Why SimplePDF" className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">Zero Server Uploads</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Your documents never leave your device. All merging and splitting happens locally in your browser&apos;s memory.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">Instant Processing</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              No waiting for slow file uploads or queues. Combine or extract PDF pages in milliseconds.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">Free &amp; Clean Output</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              No watermarks, no account registration, and full preservation of your PDF fonts and layout.
            </p>
          </div>
        </section>

        {/* Detailed Tool Guide */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Everything You Need to Organize PDF Documents
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              SimplePDF focuses on the two most essential PDF workflows—combining multiple PDF files and splitting large PDFs—without bloated menus or privacy risks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900">How Merge PDF Helps You</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {TOOLS[0].whatItDoes}
              </p>
              <ul className="space-y-2 pt-1">
                {TOOLS[0].features.slice(0, 3).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900">How Split PDF Helps You</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {TOOLS[1].whatItDoes}
              </p>
              <ul className="space-y-2 pt-1">
                {TOOLS[1].features.slice(0, 3).map((item, i) => (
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
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-brand-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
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
        </section>
      </div>
    </div>
  );
};
