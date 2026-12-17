import React from 'react';
import { CONTACT_INFO, SERVICES, type PageRoute } from '../data/kiasData';
import { ServiceImage } from '../components/ServiceImage';
import { RevealBlock, TextReveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (path: PageRoute, hash?: string, servicePreselect?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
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
            / Services
          </p>
          <p
            className="text-xs font-bold tracking-[0.14em] uppercase text-[#F28C28] mb-3 animate-hero-rise"
            style={{ animationDelay: '90ms' }}
          >
            What we do
          </p>
          <h1
            className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold text-white mb-6 max-w-[820px] animate-hero-rise"
            style={{ animationDelay: '160ms' }}
          >
            Safety services built around the equipment you depend on.
          </h1>
          <p
            className="text-lg text-[#C9D0D7] max-w-[660px] mb-9 animate-hero-rise"
            style={{ animationDelay: '230ms' }}
          >
            From lifting equipment inspections to workplace safety audits and training, KIAS helps
            businesses assess equipment condition, document findings, and manage safety
            requirements.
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
              href="#lifting-equipment"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services', 'lifting-equipment');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white/80 text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Alternating Service Blocks */}
      {SERVICES.map((service, idx) => {
        const isEven = idx % 2 === 0;
        const isImageFirstOnDesktop = idx % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 border-t border-[#E3E6E8] ${
              isEven ? 'bg-white' : 'bg-[#F7F7F4]'
            }`}
          >
            <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div
                className={`lg:col-span-6 flex flex-col justify-center ${
                  isImageFirstOnDesktop ? 'lg:order-2' : ''
                }`}
              >
                <TextReveal>
                  <span className="text-sm font-bold text-[#F28C28] tracking-[0.08em] tabular-nums mb-3.5 block">
                    {service.index}
                  </span>
                </TextReveal>
                <TextReveal delay={70}>
                  <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
                    {service.title}
                  </h2>
                </TextReveal>
                <RevealBlock delay={110}>
                  <p className="text-[17px] text-[#252D35] max-w-[560px] mb-5">
                    {service.summary}
                  </p>
                  <p className="text-[15px] text-[#64707D] max-w-[560px] mb-6">{service.detail}</p>

                  <ul className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] mb-8 list-none p-0 max-w-[560px]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="py-3 text-sm font-semibold text-[#101C2C]">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div>
                    <a
                      href="/#inspection-request"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/', 'inspection-request', service.title);
                      }}
                      className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                    >
                      Request an Inspection
                    </a>
                  </div>
                </RevealBlock>
              </div>

              <RevealBlock
                delay={140}
                className={`lg:col-span-6 flex ${isImageFirstOnDesktop ? 'lg:order-1' : ''}`}
              >
                <div className="group w-full flex">
                  <ServiceImage
                    serviceId={service.id}
                    visual={service.visual}
                    caption={`${service.index} · ${service.title}`}
                    zoomOnHover
                    className="w-full min-h-[280px] aspect-[4/3] lg:aspect-auto lg:h-full border border-[#E3E6E8]"
                  />
                </div>
              </RevealBlock>
            </div>
          </section>
        );
      })}

      {/* Final CTA */}
      <section className="bg-[#101C2C] text-[#C9D0D7] py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-3">
                Next step
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white mb-4">
                Have equipment that needs inspection? Let&apos;s get started.
              </h2>
            </TextReveal>
            <RevealBlock delay={120}>
              <p className="text-lg text-[#C9D0D7]">
                Tell us about your equipment, location, and requirements. Our team can review your
                request and help you identify the appropriate next steps.
              </p>
            </RevealBlock>
          </div>
          <RevealBlock delay={160} className="lg:col-span-5 flex flex-wrap gap-3.5 lg:justify-end">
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
