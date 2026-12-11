import React from 'react';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import { AppLink } from '../components/common/AppLink';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-soft p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
          <FileQuestion className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900">404 — Page Not Found</h1>
          <p className="text-sm text-slate-600">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <AppLink
            to="/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </AppLink>
          <AppLink
            to="/merge-pdf"
            onNavigate={onNavigate}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold transition-colors"
          >
            Merge PDF
          </AppLink>
          <AppLink
            to="/split-pdf"
            onNavigate={onNavigate}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold transition-colors"
          >
            Split PDF
          </AppLink>
        </div>
      </div>
    </div>
  );
};
