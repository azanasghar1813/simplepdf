import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Free, fast, and 100% private in-browser Merge PDF and Split PDF tools. Your files never leave your device.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              PDF Tools
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <button
                  onClick={() => onNavigate('/merge-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Merge PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/split-pdf')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Split PDF
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Company &amp; Legal
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600">
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/privacy')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/terms')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/disclaimer')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/cookies')}
                  className="hover:text-brand-600 font-medium transition-colors"
                >
                  Cookie Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Client-Side Processing • Zero File Uploads</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
