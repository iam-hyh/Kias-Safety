import React from 'react';
import { CONTACT_INFO, type PageRoute } from '../data/kiasData';
import { RevealBlock } from '../components/Reveal';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: PageRoute, hash?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode, onNavigate }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <>
      <section className="bg-[#101C2C] text-white pt-36 pb-16 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <p
            className="text-sm text-[#A9B3BE] mb-5 animate-hero-rise"
            style={{ animationDelay: '30ms' }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>{' '}
            / {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </p>
          <h1
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-white animate-hero-rise"
            style={{ animationDelay: '100ms' }}
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <RevealBlock className="max-w-[820px] mx-auto px-6 space-y-8 text-[16px] text-[#252D35]">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">
                  1. Information we collect
                </h2>
                <p>
                  When you submit an inspection request through KIAS Safety Consultancy, we collect
                  the contact and operational details you provide—such as your name, company name,
                  work email, phone number, equipment type, quantity, and site location—strictly to
                  coordinate your inspection or technical inquiry.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">
                  2. How your information is used
                </h2>
                <p>
                  Submitted details are reviewed by our technical coordination team in Dubai to
                  prepare quotations, confirm inspection scope, and schedule qualified inspectors.
                  We do not sell or share client inquiry records with unrelated third parties.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">3. Contact for privacy</h2>
                <p>
                  For questions regarding your submitted information or to request updates or
                  deletion, contact{' '}
                  <a href={CONTACT_INFO.emailHref} className="font-bold text-[#101C2C] underline">
                    {CONTACT_INFO.email}
                  </a>{' '}
                  or call{' '}
                  <a href={CONTACT_INFO.phoneHref} className="font-bold text-[#101C2C] underline">
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">1. Scope of services</h2>
                <p>
                  All inspection, testing, safety auditing, evaluation, and training services are
                  performed strictly within the agreed quotation, technical scope, and applicable
                  UAE regulatory or standard requirements.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">
                  2. Independent inspection findings
                </h2>
                <p>
                  KIAS Safety Consultancy reports reflect the observed condition of the equipment or
                  workplace at the time of inspection. Findings and recommendations are documented
                  objectively in accordance with impartial third-party inspection principles.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#101C2C] mb-3">3. Site access & safety</h2>
                <p>
                  Clients are responsible for providing safe site access, accurate equipment
                  identification, and qualified operator support where functional testing is required.
                </p>
              </div>
            </>
          )}
        </RevealBlock>
      </section>
    </>
  );
};
