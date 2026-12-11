import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { AppLink } from '../components/common/AppLink';
import { SITE_CONFIG } from '../config/site';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How SimplePDF protects your privacy, handles browser data, and complies with Google AdSense, GDPR, and CCPA."
      onNavigate={onNavigate}
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. 100% Client-Side PDF Processing (Zero File Uploads)</h2>
        <p>
          At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), your privacy is our core architectural guarantee. Both our <strong>Merge PDF</strong> and <strong>Split PDF</strong> tools run entirely inside your web browser using local JavaScript memory. Your PDF documents are never uploaded, transmitted, stored, or viewed on our servers or any third-party server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
        <p>
          Because our PDF tools operate locally on your device, we do not collect or store the contents of your PDF files. We only collect minimal non-personal technical data if you consent or if you voluntarily contact us:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Contact Information:</strong> Name, email address, and message content only when you submit our Contact Us form or email us directly.</li>
          <li><strong>Usage &amp; Analytics Data:</strong> Aggregated, anonymized traffic metrics (such as page views, browser type, and device category) when analytics cookies are accepted.</li>
          <li><strong>Browser Preferences:</strong> Local storage preference for your cookie consent choice.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Google AdSense &amp; Third-Party Advertising</h2>
        <p>
          To keep {SITE_CONFIG.name} free for everyone, we may display advertisements served by <strong>Google AdSense</strong> and other third-party ad networks.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user&apos;s prior visits to this website or other websites on the internet.</li>
          <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to {SITE_CONFIG.name} and/or other sites on the internet.</li>
          <li>
            You may opt out of personalized advertising at any time by visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 font-semibold underline"
            >
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 font-semibold underline"
            >
              aboutads.info
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. GDPR Rights (European Economic Area)</h2>
        <p>
          If you are located in the EEA or UK, you have the right to access, correct, or request deletion of any personal contact data you have shared with us, as well as the right to withdraw cookie consent at any time.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">5. CCPA / CPRA Rights (California Residents)</h2>
        <p>
          California residents have the right to know what personal information is collected, request deletion of personal information, and opt out of the sale or sharing of personal information for cross-context behavioral advertising. {SITE_CONFIG.name} does not sell your personal information or PDF files.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">6. Children&apos;s Privacy</h2>
        <p>
          Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">7. Contact Us Regarding Privacy</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at{' '}
          <a href={`mailto:${SITE_CONFIG.privacyEmail}`} className="text-brand-600 font-semibold underline">
            {SITE_CONFIG.privacyEmail}
          </a>{' '}
          or via our{' '}
          <AppLink to="/contact" onNavigate={onNavigate} className="text-brand-600 font-semibold underline">
            Contact Us
          </AppLink>{' '}
          page.
        </p>
      </section>
    </LegalLayout>
  );
};
