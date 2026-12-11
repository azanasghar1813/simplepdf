import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { AppLink } from '../common/AppLink';

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({
  title,
  subtitle,
  onNavigate,
  children,
}) => {
  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <AppLink
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        <article className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10 space-y-8">
          <header className="border-b border-slate-100 pb-6 space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{title}</h1>
            <p className="text-sm text-slate-500">{subtitle}</p>
            <p className="text-xs font-semibold text-slate-400">
              Last Updated: {SITE_CONFIG.lastUpdated}
            </p>
          </header>

          <div className="space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
            {children}
          </div>
        </article>
      </div>
    </div>
  );
};
