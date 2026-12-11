import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { AppLink } from '../components/common/AppLink';
import { SITE_CONFIG } from '../config/site';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const TermsPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <LegalLayout
      title="Terms of Service"
      subtitle={`Rules and guidelines for using ${SITE_CONFIG.name}'s Merge PDF and Split PDF web tools.`}
      onNavigate={onNavigate}
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), you agree to be bound by these Terms of Service and our{' '}
          <AppLink to="/privacy" onNavigate={onNavigate} className="text-brand-600 font-semibold underline">
            Privacy Policy
          </AppLink>
          . If you do not agree with these terms, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Description of Service</h2>
        <p>
          {SITE_CONFIG.name} provides free, browser-based PDF utilities—specifically <strong>Merge PDF</strong> and <strong>Split PDF</strong>—allowing users to combine multiple PDF documents or extract specific pages directly on their own device.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Permitted Use &amp; User Responsibility</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>You may use our tools for lawful personal, educational, and commercial document workflows.</li>
          <li>You represent that you own or have legal permission to process any PDF files you load into the tool.</li>
          <li>You agree not to attempt to disrupt, reverse-engineer, scrape, or overload our website infrastructure.</li>
          <li>You are solely responsible for keeping backups of your original PDF documents before merging or splitting them.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. Intellectual Property</h2>
        <p>
          All website design, branding, logos, source code, and written documentation on {SITE_CONFIG.name} are the intellectual property of {SITE_CONFIG.name}. You retain 100% ownership and copyright of all PDF documents you process using our tools.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">5. Disclaimer of Warranties</h2>
        <p>
          {SITE_CONFIG.name} is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, express or implied. While we strive for 100% accuracy and compatibility across PDF standards, we do not guarantee uninterrupted availability or compatibility with every corrupted or password-locked PDF file.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, {SITE_CONFIG.name} shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our tools, including any loss of data or business interruption.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">7. Contact</h2>
        <p>
          Questions about these Terms of Service can be sent to{' '}
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-brand-600 font-semibold underline">
            {SITE_CONFIG.supportEmail}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
};
