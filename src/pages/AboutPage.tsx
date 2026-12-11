import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { AppLink } from '../components/common/AppLink';
import { SITE_CONFIG } from '../config/site';
import { ShieldCheck, Files, Scissors, Zap } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <LegalLayout
      title={`About ${SITE_CONFIG.name}`}
      subtitle="Fast, private, and focused PDF tools built to work directly in your browser."
      onNavigate={onNavigate}
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
        <p>
          <strong>{SITE_CONFIG.name}</strong> was created with one clear goal: make everyday PDF tasks—merging multiple PDFs and splitting PDF pages—instant, free, and 100% private. Most online PDF websites force you to upload sensitive contracts, resumes, invoices, and academic papers to remote servers. We eliminate that risk completely.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
            <Files className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">Merge PDF</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Combine multiple PDF documents in any order with live page counts and instant browser-side assembly.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
            <Scissors className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">Split PDF</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Extract custom page ranges into a clean PDF or split every page into separate files packaged in a ZIP archive.
          </p>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Zero-Upload Privacy Architecture</span>
        </h2>
        <p>
          Every operation on {SITE_CONFIG.name} executes locally in your browser&apos;s memory using modern Web APIs and `pdf-lib`. Because no document bytes ever leave your computer or phone, you get instant processing speed and complete confidentiality—even for sensitive legal, medical, or financial documents.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-500" />
          <span>Need Help or Have Feedback?</span>
        </h2>
        <p>
          We continuously improve {SITE_CONFIG.name} based on user feedback. Reach out anytime through our{' '}
          <AppLink to="/contact" onNavigate={onNavigate} className="text-brand-600 font-semibold underline">
            Contact Us
          </AppLink>{' '}
          page or email us at{' '}
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-brand-600 font-semibold underline">
            {SITE_CONFIG.supportEmail}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
};
