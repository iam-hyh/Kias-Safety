import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { AccreditationsPage } from './pages/AccreditationsPage';
import { InsightsPage } from './pages/InsightsPage';
import { LegalPage } from './pages/LegalPage';
import type { PageRoute } from './data/kiasData';

function normalizePath(rawPath: string): PageRoute {
  const cleaned = rawPath.replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  switch (cleaned) {
    case '/index':
    case '/':
      return '/';
    case '/services':
      return '/services';
    case '/about':
      return '/about';
    case '/accreditations':
      return '/accreditations';
    case '/insights':
      return '/insights';
    case '/privacy':
      return '/privacy';
    case '/terms':
      return '/terms';
    default:
      return '/';
  }
}

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'KIAS Safety Consultancy | Inspection & Certification in Dubai, UAE',
  '/services': 'Services | KIAS Safety Consultancy',
  '/about': 'About KIAS | KIAS Safety Consultancy',
  '/accreditations': 'Accreditations | KIAS Safety Consultancy',
  '/insights': 'Insights & Resources | KIAS Safety Consultancy',
  '/privacy': 'Privacy Policy | KIAS Safety Consultancy',
  '/terms': 'Terms of Service | KIAS Safety Consultancy',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToTarget = useCallback((hash?: string) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const cleanId = hash.replace(/^#/, '');
    window.setTimeout(() => {
      const target = document.getElementById(cleanId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const navigate = useCallback(
    (path: PageRoute, hash?: string, servicePreselect?: string) => {
      if (servicePreselect) {
        setPreselectedService(servicePreselect);
      }
      const nextUrl = hash ? `${path}#${hash.replace(/^#/, '')}` : path;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setCurrentPath(path);
      scrollToTarget(hash);
    },
    [scrollToTarget]
  );

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const initialHash = window.location.hash;
    if (initialHash) {
      scrollToTarget(initialHash);
    }

    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      scrollToTarget(window.location.hash || undefined);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToTarget]);

  const renderPage = () => {
    switch (currentPath) {
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/accreditations':
        return <AccreditationsPage onNavigate={navigate} />;
      case '/insights':
        return <InsightsPage onNavigate={navigate} />;
      case '/privacy':
        return <LegalPage mode="privacy" onNavigate={navigate} />;
      case '/terms':
        return <LegalPage mode="terms" onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} preselectedService={preselectedService} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4] text-[#252D35]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
