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

const KNOWN_ROUTES: PageRoute[] = [
  '/',
  '/services',
  '/about',
  '/accreditations',
  '/insights',
  '/privacy',
  '/terms',
];

function matchRoute(candidate: string): PageRoute | null {
  const cleaned = candidate.replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  if (cleaned === '/index') return '/';
  return KNOWN_ROUTES.includes(cleaned as PageRoute) ? (cleaned as PageRoute) : null;
}

function parseLocation(): { path: PageRoute; section?: string } {
  const rawHash = window.location.hash.replace(/^#/, '');

  if (rawHash.startsWith('/')) {
    const parts = rawHash.split('/').filter(Boolean);
    const routeCandidate = `/${parts[0] || ''}`;
    const matched = matchRoute(routeCandidate);
    if (matched) {
      return {
        path: matched,
        section: parts[1] || undefined,
      };
    }
  } else if (rawHash) {
    // Plain anchor like #industries, #inspection-request, #lifting-equipment
    const pathFromPathname = matchRoute(window.location.pathname) || '/';
    return { path: pathFromPathname, section: rawHash };
  }

  // Fallback to pathname (works on Express/local dev when visiting /services directly)
  const pathFromPathname = matchRoute(window.location.pathname) || '/';
  return { path: pathFromPathname };
}

function buildHashUrl(path: PageRoute, section?: string): string {
  const cleanSection = section?.replace(/^#/, '');
  if (path === '/') {
    return cleanSection ? `#${cleanSection}` : '#/';
  }
  return cleanSection ? `#${path}/${cleanSection}` : `#${path}`;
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
  const [routeState, setRouteState] = useState<{ path: PageRoute; section?: string }>(() =>
    parseLocation()
  );
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToTarget = useCallback((section?: string) => {
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const cleanId = section.replace(/^#/, '');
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
      const nextHash = buildHashUrl(path, hash);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRouteState({ path, section: hash?.replace(/^#/, '') });
      scrollToTarget(hash);
    },
    [scrollToTarget]
  );

  useEffect(() => {
    document.title = PAGE_TITLES[routeState.path];
  }, [routeState.path]);

  useEffect(() => {
    if (routeState.section) {
      scrollToTarget(routeState.section);
    }

    const handleHashChange = () => {
      const parsed = parseLocation();
      setRouteState(parsed);
      scrollToTarget(parsed.section);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToTarget]);

  const renderPage = () => {
    switch (routeState.path) {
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
      <Header currentPath={routeState.path} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
