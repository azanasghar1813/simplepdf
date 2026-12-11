import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { AppLink } from '../components/common/AppLink';
import { SITE_CONFIG } from '../config/site';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const DisclaimerPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <LegalLayout
      title="Disclaimer"
      subtitle="Important disclosures regarding tool usage, document backups, and third-party advertisements."
      onNavigate={onNavigate}
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. General Information</h2>
        <p>
          The tools and informational guides provided on <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}) are offered in good faith for general document productivity. Nothing on this website constitutes legal, financial, or professional compliance advice.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Document Backup Responsibility</h2>
        <p>
          All PDF merging and splitting operations occur locally in your browser&apos;s memory. Because your original files are never uploaded to our servers, we cannot recover lost or accidentally overwritten files on your device. Always retain a copy of your original PDF documents before modifying or replacing them.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Advertising &amp; External Links</h2>
        <p>
          {SITE_CONFIG.name} may display advertisements provided by Google AdSense and links to external resources. We do not endorse or assume responsibility for the accuracy, privacy practices, or content of any third-party websites or advertised products.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. Contact</h2>
        <p>
          If you notice any issue or have questions about this Disclaimer, please reach out via our{' '}
          <AppLink to="/contact" onNavigate={onNavigate} className="text-brand-600 font-semibold underline">
            Contact Us
          </AppLink>{' '}
          page.
        </p>
      </section>
    </LegalLayout>
  );
};
