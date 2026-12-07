import { useEffect } from 'react';
import { ToolMeta } from '../../types';
import { SITE_CONFIG } from '../../config/site';

interface PageMeta {
  title: string;
  description: string;
  keywords: string[];
  path: string;
}

const STATIC_PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'SimplePDF — Merge & Split PDF Online Free (100% Private)',
    description: SITE_CONFIG.description,
    keywords: SITE_CONFIG.keywords,
    path: '/',
  },
  '/about': {
    title: 'About SimplePDF — Private In-Browser PDF Tools',
    description:
      'Learn about SimplePDF, our mission to provide fast, free, and 100% private client-side Merge PDF and Split PDF tools with zero server uploads.',
    keywords: ['about simplepdf', 'private pdf tools', 'client-side pdf merger', 'secure pdf splitter'],
    path: '/about',
  },
  '/contact': {
    title: 'Contact Us — SimplePDF Support & Feedback',
    description:
      'Get in touch with the SimplePDF team for support, bug reports, feature requests, or privacy inquiries.',
    keywords: ['contact simplepdf', 'simplepdf support', 'pdf tool help'],
    path: '/contact',
  },
  '/privacy': {
    title: 'Privacy Policy — SimplePDF',
    description:
      'Read SimplePDF Privacy Policy. Learn how we protect your data with 100% client-side PDF processing, cookie disclosures, GDPR, CCPA, and Google AdSense compliance.',
    keywords: ['simplepdf privacy policy', 'client-side pdf privacy', 'gdpr pdf tool'],
    path: '/privacy',
  },
  '/terms': {
    title: 'Terms of Service — SimplePDF',
    description:
      'Review the Terms of Service for using SimplePDF Merge PDF and Split PDF tools.',
    keywords: ['simplepdf terms of service', 'terms and conditions'],
    path: '/terms',
  },
  '/disclaimer': {
    title: 'Disclaimer — SimplePDF',
    description:
      'Read the SimplePDF Disclaimer covering tool accuracy, document backup responsibility, and third-party advertising.',
    keywords: ['simplepdf disclaimer', 'pdf tool disclaimer'],
    path: '/disclaimer',
  },
  '/cookies': {
    title: 'Cookie Policy — SimplePDF',
    description:
      'Understand how SimplePDF uses essential storage, analytics, and Google AdSense advertising cookies, and how to manage your preferences.',
    keywords: ['simplepdf cookie policy', 'manage cookies', 'adsense cookies'],
    path: '/cookies',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

interface SEOHeadProps {
  tool?: ToolMeta;
  currentPath: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ tool, currentPath }) => {
  useEffect(() => {
    const isKnownStatic = currentPath in STATIC_PAGE_META;
    const isNotFound = !tool && !isKnownStatic;

    const meta: PageMeta = tool
      ? {
          title: tool.seoTitle,
          description: tool.seoDescription,
          keywords: tool.seoKeywords,
          path: tool.path,
        }
      : isKnownStatic
      ? STATIC_PAGE_META[currentPath]
      : {
          title: `404 Page Not Found — ${SITE_CONFIG.name}`,
          description: 'The requested page could not be found on SimplePDF.',
          keywords: SITE_CONFIG.keywords,
          path: currentPath,
        };

    const canonicalUrl = `${SITE_CONFIG.domain}${meta.path === '/' ? '/' : meta.path}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords.join(', '));
    upsertMeta(
      'name',
      'robots',
      isNotFound
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    // JSON-LD Structured Data
    const existingScript = document.getElementById('simplepdf-jsonld');
    if (existingScript) existingScript.remove();

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
        email: SITE_CONFIG.supportEmail,
        logo: `${SITE_CONFIG.domain}/logo.svg`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool ? `${tool.name} — ${SITE_CONFIG.name}` : SITE_CONFIG.name,
        url: canonicalUrl,
        description: meta.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ];

    if (tool) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tool.name,
            item: canonicalUrl,
          },
        ],
      });

      if (tool.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tool.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }
    }

    const script = document.createElement('script');
    script.id = 'simplepdf-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemas);
    document.head.appendChild(script);
  }, [tool, currentPath]);

  return null;
};
