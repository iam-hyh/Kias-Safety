import React from 'react';
import { Scale, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { CONTACT_INFO, type PageRoute } from '../data/kiasData';
import { BlueprintVisual } from '../components/BlueprintVisual';
import { RevealBlock, TextReveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (path: PageRoute, hash?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#101C2C] text-white pt-36 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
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
            / About KIAS
          </p>
          <p
            className="text-xs font-bold tracking-[0.14em] uppercase text-[#F28C28] mb-3 animate-hero-rise"
            style={{ animationDelay: '90ms' }}
          >
            About KIAS
          </p>
          <h1
            className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold text-white mb-6 max-w-[820px] animate-hero-rise"
            style={{ animationDelay: '160ms' }}
          >
            Independent inspection built on technical rigor and clear reporting.
          </h1>
          <p
            className="text-lg text-[#C9D0D7] max-w-[680px] mb-9 animate-hero-rise"
            style={{ animationDelay: '230ms' }}
          >
            KIAS Safety Consultancy is a Dubai-based third-party inspection, testing,
            certification, auditing, and training company serving industrial and construction
            businesses across the UAE.
          </p>
          <div
            className="flex flex-wrap gap-3.5 animate-hero-rise"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href="/#inspection-request"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'inspection-request');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              Request an Inspection
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white/80 text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <RevealBlock className="lg:col-span-6 flex">
            <BlueprintVisual
              variant="about"
              caption="Deira, Dubai Headquarters · Serving industrial & construction sites across the UAE"
              className="w-full min-h-[300px] lg:h-full"
            />
          </RevealBlock>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Who we are
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
                Professional inspection practice, responsive service, and clear reporting.
              </h2>
            </TextReveal>
            <RevealBlock delay={120}>
              <p className="text-[17px] text-[#252D35] mb-8">
                KIAS Safety Consultancy focuses on professional inspection practices, customer
                responsiveness, and clear technical reporting to help clients make informed decisions
                about equipment condition and workplace safety.
              </p>

              <ul className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] list-none p-0">
                <li className="py-4 flex justify-between gap-4 font-semibold text-[#101C2C]">
                  <span>Headquarters</span>
                  <span>{CONTACT_INFO.location}</span>
                </li>
                <li className="py-4 flex justify-between gap-4 font-semibold text-[#101C2C]">
                  <span>Service area</span>
                  <span>{CONTACT_INFO.coverage}</span>
                </li>
                <li className="py-4 flex justify-between gap-4 font-semibold text-[#101C2C]">
                  <span>Clients</span>
                  <span className="text-right">Industrial and construction businesses</span>
                </li>
                <li className="py-4 flex justify-between gap-4 font-semibold text-[#101C2C]">
                  <span>Inspection model</span>
                  <span className="text-right">Independent third-party assessment</span>
                </li>
              </ul>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Three Principles */}
      <section className="py-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                How we work
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C]">
                Three principles behind every inspection.
              </h2>
            </TextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevealBlock delay={0} className="flex">
              <div className="group w-full bg-white border border-[#E3E6E8] hover:border-[#101C2C] p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#101C2C] mb-2.5">Independent Approach</h3>
                <p className="text-[15px] text-[#252D35]">
                  Inspection findings should reflect the actual condition of the equipment and be
                  documented objectively.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={90} className="flex">
              <div className="group w-full bg-white border border-[#E3E6E8] hover:border-[#101C2C] p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#101C2C] mb-2.5">Qualified Technical Team</h3>
                <p className="text-[15px] text-[#252D35]">
                  Qualified professionals with relevant technical expertise in mechanical and
                  electrical inspection activities.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={180} className="flex">
              <div className="group w-full bg-white border border-[#E3E6E8] hover:border-[#101C2C] p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#101C2C] mb-2.5">
                  Clear, Actionable Reporting
                </h3>
                <p className="text-[15px] text-[#252D35]">
                  Reports that help customers understand findings, recommendations, and potential
                  corrective actions.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Credentials & Scope */}
      <section className="py-24 bg-white border-t border-[#E3E6E8]">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Credentials
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
                Accreditation and scope.
              </h2>
            </TextReveal>
            <RevealBlock delay={120}>
              <p className="text-[17px] text-[#252D35] mb-6">
                KIAS publishes only confirmed accreditation status, scope, and validity dates. Full
                details and regulatory references are maintained on our dedicated accreditations page.
              </p>
              <a
                href="/accreditations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/accreditations');
                }}
                className="group inline-flex items-center gap-2 font-bold text-[#101C2C] hover:text-[#F28C28] transition-colors"
              >
                View Accreditations &amp; Scope{' '}
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </RevealBlock>
          </div>

          <RevealBlock delay={150} className="lg:col-span-6 border border-[#E3E6E8] bg-[#F7F7F4] p-8">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
              Governance &amp; verification
            </p>
            <ul className="divide-y divide-[#E3E6E8] text-[15px] text-[#252D35] list-none p-0">
              <li className="py-3.5">
                Official accreditation bodies, reference numbers, and validity schedules are
                published upon verification.
              </li>
              <li className="py-3.5">
                Technical inspector qualifications and scope assignments are matched per equipment
                category prior to dispatch.
              </li>
            </ul>
          </RevealBlock>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101C2C] text-[#C9D0D7] py-20">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap justify-between items-center gap-8">
          <div>
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-2">
                Get started
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white">
                Have equipment that needs inspection? Let&apos;s get started.
              </h2>
            </TextReveal>
          </div>
          <RevealBlock delay={120} className="flex flex-wrap gap-3.5">
            <a
              href="/#inspection-request"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'inspection-request');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              Request an Inspection
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              Call Our Team
            </a>
          </RevealBlock>
        </div>
      </section>
    </>
  );
};
