import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { KiasLogoMark } from './KiasLogo';
import type { PageRoute } from '../data/kiasData';

interface HeaderProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute, hash?: string, servicePreselect?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 20);
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [currentPath]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path, hash);
  };

  const navItems: { label: string; path: PageRoute; hash?: string; activeMatch: boolean }[] = [
    { label: 'Services', path: '/services', activeMatch: currentPath === '/services' },
    { label: 'Industries', path: '/', hash: 'industries', activeMatch: false },
    { label: 'About KIAS', path: '/about', activeMatch: currentPath === '/about' },
    {
      label: 'Accreditations',
      path: '/accreditations',
      activeMatch: currentPath === '/accreditations',
    },
    { label: 'Insights', path: '/insights', activeMatch: currentPath === '/insights' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101C2C]/98 backdrop-blur-md border-white/15 shadow-lg shadow-black/20'
          : 'bg-[#101C2C]/92 backdrop-blur-sm border-white/10'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 sm:gap-3.5 text-white no-underline whitespace-nowrap shrink-0"
          aria-label="KIAS Safety Consultancy home"
        >
          <span
            className="w-12 h-12 bg-[#131C28] rounded-[12px] flex items-center justify-center border border-white/20 shrink-0 transition-transform duration-200 group-hover:scale-[1.04] group-hover:-translate-y-[1px] group-active:scale-95"
            aria-hidden="true"
          >
            <KiasLogoMark className="w-8 h-8" />
          </span>
          <span className="flex flex-col justify-center shrink-0">
            <span className="text-[20px] font-extrabold leading-none tracking-[0.02em] text-white">
              KIAS
            </span>
            <span className="mt-1.5 text-[9px] sm:text-[10px] font-extrabold leading-none tracking-[0.12em] sm:tracking-[0.15em] text-[#A2ADBA] uppercase whitespace-nowrap">
              Safety Consultancy
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.hash ? `${item.path}#${item.hash}` : item.path}
                  onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                  aria-current={item.activeMatch ? 'page' : undefined}
                  className={`nav-link-line text-sm font-semibold whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                    item.activeMatch
                      ? 'text-[#F28C28]'
                      : 'text-[#E6EAEE] hover:text-[#F28C28]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/#inspection-request"
            onClick={(e) => handleLinkClick(e, '/', 'inspection-request')}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
          >
            Request an Inspection
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-white border border-white/20 hover:border-[#F28C28] hover:text-[#F28C28] active:scale-95 transition-all duration-150 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-white/5 overflow-hidden"
      >
        <div
          className="h-full w-full bg-[#F28C28] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#101C2C] border-t border-white/10 px-6 py-4"
        >
          <ul className="flex flex-col list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.hash ? `${item.path}#${item.hash}` : item.path}
                  onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                  aria-current={item.activeMatch ? 'page' : undefined}
                  className={`block py-3.5 text-base font-semibold border-b border-white/10 transition-colors ${
                    item.activeMatch ? 'text-[#F28C28]' : 'text-[#E6EAEE] hover:text-[#F28C28]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="/#inspection-request"
                onClick={(e) => handleLinkClick(e, '/', 'inspection-request')}
                className="flex items-center justify-center w-full min-h-[48px] bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-sm active:scale-[0.98] transition-all"
              >
                Request an Inspection
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
