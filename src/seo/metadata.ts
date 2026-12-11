import { ToolMeta } from '../types';
import { BlogPost } from '../data/blogPosts';
import { FAQ_ITEMS } from '../data/faqs';
import { SITE_CONFIG } from '../config/site';
import { getTranslations } from '../i18n/translations';
import { isRTL, ALL_LANGUAGES } from '../i18n/languages';
import { parsePath, getHreflangLinks, formatLocalizedPath } from '../utils/url';

export interface ResolvedSEO {
  lang: string;
  dir: 'ltr' | 'rtl';
  locale: string;
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  robots: string;
  ogImage: string;
  hreflangs: { lang: string; href: string }[];
  schemas: Record<string, unknown>[];
  homeFaqSchema: Record<string, unknown> | null;
  isNotFound: boolean;
}

const STATIC_PAGE_META: Record<
  string,
  { title: string; description: string; keywords: string[]; path: string }
> = {
  '/about': {
    title: 'About SimplePDF — Private In-Browser PDF Tools',
    description:
      'Learn about SimplePDF, our mission to provide fast, free, and 100% private client-side Merge PDF and Split PDF tools with zero server uploads.',
    keywords: [
      'about simplepdf',
      'private pdf tools',
      'client-side pdf merger',
      'secure pdf splitter',
    ],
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

export function resolveSEO(
  currentPath: string,
  tool?: ToolMeta,
  blogPost?: BlogPost
): ResolvedSEO {
  const { lang, cleanPath } = parsePath(currentPath);
  const t = getTranslations(lang);
  const rtl = isRTL(lang);
  const locale = ALL_LANGUAGES[lang]?.locale.replace('-', '_') || 'en_US';

  const isHome = cleanPath === '/';
  const isKnownStatic = cleanPath in STATIC_PAGE_META;
  const isNotFound = !tool && !blogPost && !isHome && !isKnownStatic;

  let title: string;
  let description: string;
  let keywords: string[];
  let path: string;

  if (tool) {
    const localizedTool = tool.id === 'merge-pdf' ? t.mergeTool : t.splitTool;
    title = localizedTool.seoTitle;
    description = localizedTool.seoDescription;
    keywords = localizedTool.seoKeywords;
    path = formatLocalizedPath(tool.path, lang);
  } else if (blogPost) {
    title = blogPost.seoTitle;
    description = blogPost.seoDescription;
    keywords = blogPost.seoKeywords;
    path = `/blog/${blogPost.slug}`;
  } else if (isHome) {
    title = t.siteTitle;
    description = t.siteDescription;
    keywords = t.siteKeywords;
    path = formatLocalizedPath('/', lang);
  } else if (isKnownStatic) {
    const staticMeta = STATIC_PAGE_META[cleanPath];
    title = staticMeta.title;
    description = staticMeta.description;
    keywords = staticMeta.keywords;
    path = staticMeta.path;
  } else {
    title = `404 Page Not Found — ${SITE_CONFIG.name}`;
    description = 'The requested page could not be found on SimplePDF.';
    keywords = SITE_CONFIG.keywords;
    path = currentPath;
  }

  const canonicalUrl = `${SITE_CONFIG.domain}${path === '/' ? '/' : path}`;
  const isMultilingualRoute =
    cleanPath === '/' || cleanPath === '/merge-pdf' || cleanPath === '/split-pdf';
  const hreflangs = !isNotFound && isMultilingualRoute ? getHreflangLinks(cleanPath) : [];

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
      description,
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

  const homeFaqSchema: Record<string, unknown> | null =
    isHome && t.homeFaqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: t.homeFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return {
    lang,
    dir: rtl ? 'rtl' : 'ltr',
    locale,
    title,
    description,
    keywords,
    canonicalUrl,
    robots: isNotFound
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogImage: `${SITE_CONFIG.domain}/og-cover.png`,
    hreflangs,
    schemas,
    homeFaqSchema,
    isNotFound,
  };
}
