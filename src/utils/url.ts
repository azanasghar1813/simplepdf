import { DEFAULT_LANGUAGE, isPublishedLanguage, getPublishedLanguages } from '../i18n/languages';
import { SITE_CONFIG } from '../config/site';

export interface ParsedRoute {
  lang: string;
  cleanPath: string;
  isLocalized: boolean;
}

export function parsePath(pathname: string): ParsedRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length > 0 && isPublishedLanguage(segments[0])) {
    const lang = segments[0];
    const rest = segments.slice(1).join('/');
    const cleanPath = rest ? `/${rest}` : '/';
    return {
      lang,
      cleanPath,
      isLocalized: lang !== DEFAULT_LANGUAGE,
    };
  }

  return {
    lang: DEFAULT_LANGUAGE,
    cleanPath: normalized,
    isLocalized: false,
  };
}

export function getEquivalentPath(currentPath: string, targetLang: string): string {
  const { cleanPath } = parsePath(currentPath);
  if (targetLang === DEFAULT_LANGUAGE) {
    return cleanPath;
  }
  return cleanPath === '/' ? `/${targetLang}` : `/${targetLang}${cleanPath}`;
}

export function formatLocalizedPath(rawPath: string, lang?: string): string {
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  if (!lang || lang === DEFAULT_LANGUAGE) {
    return normalized;
  }
  return normalized === '/' ? `/${lang}` : `/${lang}${normalized}`;
}

export function getHreflangLinks(cleanPath: string): { lang: string; href: string }[] {
  const published = getPublishedLanguages();
  const links: { lang: string; href: string }[] = [];

  for (const l of published) {
    const localizedPath =
      l.code === DEFAULT_LANGUAGE
        ? cleanPath === '/'
          ? ''
          : cleanPath
        : cleanPath === '/'
        ? `/${l.code}`
        : `/${l.code}${cleanPath}`;

    links.push({
      lang: l.code,
      href: `${SITE_CONFIG.domain}${localizedPath || '/'}`,
    });
  }

  const defaultPath = cleanPath === '/' ? '/' : cleanPath;
  links.push({
    lang: 'x-default',
    href: `${SITE_CONFIG.domain}${defaultPath}`,
  });

  return links;
}
