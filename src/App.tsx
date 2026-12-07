import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/home/HomePage';
import { SEOHead } from './components/common/SEOHead';
import { CookieConsent } from './components/common/CookieConsent';
import { TOOLS } from './data/tools';

// Lazy-load tool workspace & secondary pages for ultra-fast initial FCP/LCP
const ToolWorkspace = lazy(() =>
  import('./components/tools/ToolWorkspace').then((m) => ({ default: m.ToolWorkspace }))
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

  const normalizedPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
  const currentTool = TOOLS.find((t) => t.path === normalizedPath);

  const renderPage = () => {
    if (currentTool) {
      return <ToolWorkspace key={currentTool.id} tool={currentTool} onNavigate={navigateTo} />;
    }
    switch (normalizedPath) {
      case '/':
        return <HomePage onSelectTool={navigateTo} />;
      case '/about':
        return <AboutPage onNavigate={navigateTo} />;
      case '/contact':
        return <ContactPage onNavigate={navigateTo} />;
      case '/privacy':
        return <PrivacyPage onNavigate={navigateTo} />;
      case '/terms':
        return <TermsPage onNavigate={navigateTo} />;
      case '/disclaimer':
        return <DisclaimerPage onNavigate={navigateTo} />;
      case '/cookies':
        return <CookiesPage onNavigate={navigateTo} />;
      default:
        return <NotFoundPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SEOHead tool={currentTool} currentPath={normalizedPath} />
      <Navbar currentPath={normalizedPath} onNavigate={navigateTo} />

      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>{renderPage()}</Suspense>
      </main>

      <Footer onNavigate={navigateTo} />
      <CookieConsent onNavigate={navigateTo} />
    </div>
  );
}
