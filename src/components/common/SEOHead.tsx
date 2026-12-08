import { useEffect } from 'react';
import { ToolMeta } from '../../types';
import { BlogPost } from '../../data/blogPosts';
import { FAQ_ITEMS } from '../../pages/FaqPage';
import { SITE_CONFIG } from '../../config/site';
import { getTranslations } from '../../i18n/translations';
import { isRTL, ALL_LANGUAGES } from '../../i18n/languages';
import { parsePath, getHreflangLinks, formatLocalizedPath } from '../../utils/url';

interface PageMeta {
  title: string;
  description: string;
  keywords: string[];
  path: string;
}

const STATIC_PAGE_META: Record<string, PageMeta> = {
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
    description: 'Review the Terms of Service for using SimplePDF Merge PDF and Split PDF tools.',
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
  '/blog': {
    title: 'PDF Guides & Tutorials — SimplePDF Blog',
    description:
      'Step-by-step guides on how to merge PDF files, split PDF pages, and manage PDFs privately in your browser.',
    keywords: ['pdf guides', 'how to merge pdf', 'how to split pdf', 'simplepdf blog'],
    path: '/blog',
  },
  '/faq': {
    title: 'Frequently Asked Questions — SimplePDF',
    description:
      'Answers to common questions about Merge PDF, Split PDF, file privacy, size limits, and browser support on SimplePDF.',
    keywords: ['simplepdf faq', 'merge pdf faq', 'split pdf faq'],
    path: '/faq',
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
  blogPost?: BlogPost;
  currentPath: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ tool, blogPost, currentPath }) => {
  useEffect(() => {
    const { lang, cleanPath } = parsePath(currentPath);
    const t = getTranslations(lang);
    const rtl = isRTL(lang);
    const langLocale = ALL_LANGUAGES[lang]?.locale.replace('-', '_') || 'en_US';

    // Update HTML lang and dir for instant RTL/LTR switching & crawler clarity
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';

    const isHome = cleanPath === '/';
    const isKnownStatic = cleanPath in STATIC_PAGE_META;
    const isNotFound = !tool && !blogPost && !isHome && !isKnownStatic;

    let meta: PageMeta;
    if (tool) {
      const localizedTool = tool.id === 'merge-pdf' ? t.mergeTool : t.splitTool;
      meta = {
        title: localizedTool.seoTitle,
        description: localizedTool.seoDescription,
        keywords: localizedTool.seoKeywords,
        path: formatLocalizedPath(tool.path, lang),
      };
    } else if (blogPost) {
      meta = {
        title: blogPost.seoTitle,
        description: blogPost.seoDescription,
        keywords: blogPost.seoKeywords,
        path: `/blog/${blogPost.slug}`,
      };
    } else if (isHome) {
      meta = {
        title: t.siteTitle,
        description: t.siteDescription,
        keywords: t.siteKeywords,
        path: formatLocalizedPath('/', lang),
      };
    } else if (isKnownStatic) {
      const staticMeta = STATIC_PAGE_META[cleanPath];
      meta = {
        ...staticMeta,
        path: formatLocalizedPath(staticMeta.path, lang),
      };
    } else {
      meta = {
        title: `404 Page Not Found — ${SITE_CONFIG.name}`,
        description: 'The requested page could not be found on SimplePDF.',
        keywords: SITE_CONFIG.keywords,
        path: currentPath,
      };
    }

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
    upsertMeta('property', 'og:locale', langLocale);
    upsertMeta('property', 'og:image', `${SITE_CONFIG.domain}/og-cover.png`);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', `${SITE_CONFIG.domain}/og-cover.png`);

    // Reciprocal hreflang links for Google Search Console international SEO
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (!isNotFound) {
      const hreflangs = getHreflangLinks(cleanPath);
      hreflangs.forEach(({ lang: altLang, href }) => {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = altLang;
        link.href = href;
        document.head.appendChild(link);
      });
    }

    // JSON-LD Structured Data
    const existingScript = document.getElementById('simplepdf-jsonld');
    if (existingScript) existingScript.remove();

    const localizedTool = tool ? (tool.id === 'merge-pdf' ? t.mergeTool : t.splitTool) : null;

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.domain}/`,
      },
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
        name: localizedTool ? `${localizedTool.name} — ${SITE_CONFIG.name}` : SITE_CONFIG.name,
        url: canonicalUrl,
        inLanguage: lang,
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

    if (tool && localizedTool) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}${formatLocalizedPath('/', lang)}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: localizedTool.name,
            item: canonicalUrl,
          },
        ],
      });

      if (localizedTool.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: localizedTool.faqs.map((faq) => ({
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

    if (blogPost) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: blogPost.title,
        description: blogPost.seoDescription,
        datePublished: blogPost.publishedAt,
        dateModified: blogPost.publishedAt,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_CONFIG.domain}/logo.svg`,
          },
        },
        mainEntityOfPage: canonicalUrl,
      });
    }

    if (cleanPath === '/faq') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const script = document.createElement('script');
    script.id = 'simplepdf-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemas);
    document.head.appendChild(script);
  }, [tool, blogPost, currentPath]);

  return null;
};
