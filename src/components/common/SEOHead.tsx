import { useEffect } from 'react';
import { ToolMeta } from '../../types';
import { BlogPost } from '../../data/blogPosts';
import { resolveSEO } from '../../seo/metadata';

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
    const seo = resolveSEO(currentPath, tool, blogPost);

    document.documentElement.lang = seo.lang;
    document.documentElement.dir = seo.dir;
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords.join(', '));
    upsertMeta('name', 'robots', seo.robots);
    if (seo.isNotFound) document.querySelector('link[rel="canonical"]')?.remove();
    else upsertLink('canonical', seo.canonicalUrl);

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:locale', seo.locale);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    seo.hreflangs.forEach(({ lang: altLang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = altLang;
      link.href = href;
      document.head.appendChild(link);
    });

    const existingScript = document.getElementById('simplepdf-jsonld');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = 'simplepdf-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(seo.schemas);
    document.head.appendChild(script);

    const existingHomeFaq = document.getElementById('simplepdf-home-faq-jsonld');
    if (existingHomeFaq) existingHomeFaq.remove();

    if (seo.homeFaqSchema) {
      const faqScript = document.createElement('script');
      faqScript.id = 'simplepdf-home-faq-jsonld';
      faqScript.type = 'application/ld+json';
      faqScript.text = JSON.stringify(seo.homeFaqSchema);
      document.head.appendChild(faqScript);
    }
  }, [tool, blogPost, currentPath]);

  return null;
};
