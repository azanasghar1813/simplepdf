import React, { useState } from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SITE_CONFIG } from '../config/site';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const CookiesPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [statusMsg, setStatusMsg] = useState('');

  const updateConsent = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem('simplepdf_cookie_consent', choice);
      window.dispatchEvent(new CustomEvent('simplepdf:cookie-consent', { detail: choice }));
      setStatusMsg(
        choice === 'accepted'
          ? 'Preference saved: All cookies accepted.'
          : 'Preference saved: Essential storage only.'
      );
    } catch {
      setStatusMsg('Could not save preference in this browser.');
    }
  };

  return (
    <LegalLayout
      title="Cookie Policy"
      subtitle={`How ${SITE_CONFIG.name} uses browser storage, analytics, and advertising cookies.`}
      onNavigate={onNavigate}
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. What Are Cookies?</h2>
        <p>
          Cookies and local storage are small text files saved by your browser to remember preferences, measure site performance, and support relevant advertising.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Types of Cookies We Use</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Essential Storage:</strong> Used to remember your cookie consent selection (`simplepdf_cookie_consent`). Your PDF files themselves are processed in temporary RAM and are never stored in cookies.
          </li>
          <li>
            <strong>Analytics Cookies (Optional):</strong> When accepted, helps us understand aggregated page visits and improve tool speed and reliability.
          </li>
          <li>
            <strong>Advertising Cookies (Google AdSense):</strong> Google and its partners may use cookies to serve relevant ads and measure ad performance. You can manage personalized ads in{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 font-semibold underline"
            >
              Google Ads Settings
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-3 bg-slate-50 border border-slate-200 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-slate-900">3. Manage Your Cookie Preferences</h2>
        <p className="text-sm text-slate-600">
          Update your cookie consent choice for {SITE_CONFIG.name} at any time:
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => updateConsent('accepted')}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
          >
            Accept All Cookies
          </button>
          <button
            onClick={() => updateConsent('essential')}
            className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
          >
            Use Essential Only
          </button>
        </div>
        {statusMsg && <p className="text-xs font-semibold text-emerald-700">{statusMsg}</p>}
      </section>
    </LegalLayout>
  );
};
