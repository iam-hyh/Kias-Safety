import React from 'react';
import { CONTACT_INFO, SERVICES, type PageRoute } from '../data/kiasData';

interface FooterProps {
  onNavigate: (path: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-[#0B1422] text-[#A9B3BE] pt-16 pb-8 text-sm">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white text-sm font-bold mb-4">KIAS Safety Consultancy</h4>
            <p className="leading-relaxed">
              Independent third-party inspection, testing, certification, auditing, and training
              for industrial and construction businesses across the UAE.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">Services</h4>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services#${service.id}`}
                    onClick={(e) => handleLink(e, '/services', service.id)}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">Company</h4>
            <ul className="space-y-2.5 list-none m-0 p-0">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="hover:text-white transition-colors"
                >
                  About KIAS
                </a>
              </li>
              <li>
                <a
                  href="/#industries"
                  onClick={(e) => handleLink(e, '/', 'industries')}
                  className="hover:text-white transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="/accreditations"
                  onClick={(e) => handleLink(e, '/accreditations')}
                  className="hover:text-white transition-colors"
                >
                  Accreditations
                </a>
              </li>
              <li>
                <a
                  href="/insights"
                  onClick={(e) => handleLink(e, '/insights')}
                  className="hover:text-white transition-colors"
                >
                  Insights
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleLink(e, '/', 'contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">Contact</h4>
            <ul className="space-y-2.5 list-none m-0 p-0">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT_INFO.emailHref} className="hover:text-white transition-colors">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>{CONTACT_INFO.location}</li>
              <li>{CONTACT_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between items-center gap-4 text-[13px]">
          <span>© {year} KIAS Safety Consultancy. All rights reserved.</span>
          <span className="flex items-center gap-3">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
