import React from 'react';
import { renderToString } from 'react-dom/server';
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
import { TOOLS } from './data/tools';
import { BLOG_POSTS } from './data/blogPosts';
import { parsePath } from './utils/url';
import { isRTL } from './i18n/languages';
import { resolveSEO } from './seo/metadata';

const noop = () => {};

export function render(url: string) {
  const { lang, cleanPath } = parsePath(url);
  const rtl = isRTL(lang);
  const currentTool = TOOLS.find((t) => t.path === cleanPath);
  const isBlogPost = cleanPath.startsWith('/blog/') && cleanPath.length > 6;
  const blogSlug = isBlogPost ? cleanPath.replace('/blog/', '') : null;
  const currentBlogPost = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : undefined;

  const seo = resolveSEO(url, currentTool, currentBlogPost);

  const renderPage = () => {
    if (currentTool) {
      return <ToolWorkspace tool={currentTool} currentLang={lang} onNavigate={noop} />;
    }
    if (currentBlogPost) {
      return <BlogPostPage post={currentBlogPost} currentLang={lang} onNavigate={noop} />;
    }
    switch (cleanPath) {
      case '/':
        return <HomePage currentLang={lang} onSelectTool={noop} />;
      case '/blog':
        return <BlogPage currentLang={lang} onNavigate={noop} />;
      case '/faq':
        return <FaqPage currentLang={lang} onNavigate={noop} />;
      case '/about':
        return <AboutPage onNavigate={noop} />;
      case '/contact':
        return <ContactPage onNavigate={noop} />;
      case '/privacy':
        return <PrivacyPage onNavigate={noop} />;
      case '/terms':
        return <TermsPage onNavigate={noop} />;
      case '/disclaimer':
        return <DisclaimerPage onNavigate={noop} />;
      case '/cookies':
        return <CookiesPage onNavigate={noop} />;
      default:
        return <NotFoundPage onNavigate={noop} />;
    }
  };

  const html = renderToString(
    <div dir={rtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPath={url} onNavigate={noop} />
      <main className="flex-1">{renderPage()}</main>
      <Footer currentLang={lang} onNavigate={noop} />
    </div>
  );

  return { html, seo };
}
