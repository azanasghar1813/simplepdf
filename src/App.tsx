import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/home/HomePage';
import { SEOHead } from './components/common/SEOHead';
import { CookieConsent } from './components/common/CookieConsent';
import { TOOLS } from './data/tools';
import { BLOG_POSTS } from './data/blogPosts';
import { parsePath, formatLocalizedPath } from './utils/url';
import { isRTL } from './i18n/languages';

const ToolWorkspace = lazy(() =>
  import('./components/tools/ToolWorkspace').then((m) => ({ default: m.ToolWorkspace }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage }))
);
const CookiesPage = lazy(() =>
  import('./pages/CookiesPage').then((m) => ({ default: m.CookiesPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageFallback: React.FC = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 space-y-3">
    <div className="w-9 h-9 rounded-full border-3 border-slate-200 border-t-brand-600 animate-spin" />
    <span className="text-xs font-semibold text-slate-400">Loading...</span>
  </div>
);

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { lang, cleanPath } = parsePath(currentPath);
  const rtl = isRTL(lang);
  const currentTool = TOOLS.find((t) => t.path === cleanPath);
  const isBlogPost = cleanPath.startsWith('/blog/') && cleanPath.length > 6;
  const blogSlug = isBlogPost ? cleanPath.replace('/blog/', '') : null;
  const currentBlogPost = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : undefined;
  const goLocalized = (rawPath: string) => navigateTo(formatLocalizedPath(rawPath, lang));

  const renderPage = () => {
    if (currentTool) {
      return (
        <ToolWorkspace
          key={`${currentTool.id}-${lang}`}
          tool={currentTool}
          currentLang={lang}
          onNavigate={navigateTo}
        />
      );
    }
    if (currentBlogPost) {
      return (
        <BlogPostPage
          post={currentBlogPost}
          currentLang={lang}
          onNavigate={navigateTo}
        />
      );
    }
    switch (cleanPath) {
      case '/':
        return <HomePage currentLang={lang} onSelectTool={navigateTo} />;
      case '/blog':
        return <BlogPage currentLang={lang} onNavigate={navigateTo} />;
      case '/faq':
        return <FaqPage currentLang={lang} onNavigate={navigateTo} />;
      case '/about':
        return <AboutPage onNavigate={goLocalized} />;
      case '/contact':
        return <ContactPage onNavigate={goLocalized} />;
      case '/privacy':
        return <PrivacyPage onNavigate={goLocalized} />;
      case '/terms':
        return <TermsPage onNavigate={goLocalized} />;
      case '/disclaimer':
        return <DisclaimerPage onNavigate={goLocalized} />;
      case '/cookies':
        return <CookiesPage onNavigate={goLocalized} />;
      default:
        return <NotFoundPage onNavigate={goLocalized} />;
    }
  };

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SEOHead tool={currentTool} blogPost={currentBlogPost} currentPath={currentPath} />
      <Navbar currentPath={currentPath} onNavigate={navigateTo} />

      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>{renderPage()}</Suspense>
      </main>

      <Footer currentLang={lang} onNavigate={navigateTo} />
      <CookieConsent currentLang={lang} onNavigate={navigateTo} />
      <Analytics />
    </div>
  );
}
