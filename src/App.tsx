import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/home/HomePage';
import { ToolWorkspace } from './components/tools/ToolWorkspace';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { FaqPage } from './pages/FaqPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { CookiesPage } from './pages/CookiesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SEOHead } from './components/common/SEOHead';
import { CookieConsent } from './components/common/CookieConsent';
import { TOOLS } from './data/tools';
import { BLOG_POSTS } from './data/blogPosts';
import { parsePath, formatLocalizedPath } from './utils/url';
import { isRTL } from './i18n/languages';
import { monitorPage } from './analytics';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return initialPath || '/';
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
  useEffect(() => monitorPage(currentPath), [currentPath]);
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

      <main className="flex-1">{renderPage()}</main>

      <Footer currentLang={lang} onNavigate={navigateTo} />
      <CookieConsent currentLang={lang} onNavigate={navigateTo} />
    </div>
  );
}
