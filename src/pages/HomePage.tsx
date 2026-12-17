import React, { useEffect, useState } from 'react';
import { Scale, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import {
  CONTACT_INFO,
  CREDENTIALS,
  INDUSTRIES,
  INSIGHTS,
  PROCESS_STEPS,
  SERVICES,
  type PageRoute,
} from '../data/kiasData';
import { BlueprintVisual } from '../components/BlueprintVisual';
import { ServiceImage } from '../components/ServiceImage';
import { IndustryImage } from '../components/IndustryImage';
import { InsightImage } from '../components/InsightImage';
import { InspectionRequestForm } from '../components/InspectionRequestForm';
import { RevealBlock, TextReveal, usePrefersReducedMotion } from '../components/Reveal';
import heroInspectionImg from '../assets/images/kias_hero_inspection_1797417848139.jpg';
import spotlightLiftingImg from '../assets/images/spotlight_lifting_inspection_1797495841309.jpg';

interface HomePageProps {
  onNavigate: (path: PageRoute, hash?: string, servicePreselect?: string) => void;
  preselectedService?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, preselectedService }) => {
  const [heroImageError, setHeroImageError] = useState(false);
  const [spotlightImageError, setSpotlightImageError] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setScrollY(Math.min(window.scrollY || 0, 1400));
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const heroParallaxY = reducedMotion ? 0 : Math.min(28, scrollY * 0.045);

  return (
    <>
      {/* Hero */}
      <section className="bg-[#101C2C] text-white pt-36 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p
              className="text-xs font-bold tracking-[0.14em] uppercase text-[#F28C28] mb-4 animate-hero-rise"
              style={{ animationDelay: '40ms' }}
            >
              Independent inspection · Testing · Certification
            </p>
            <h1
              className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold text-white leading-[1.12] mb-6 animate-hero-rise"
              style={{ animationDelay: '120ms' }}
            >
              Confidence in every lift. Clarity in every inspection.
            </h1>
            <p
              className="text-[18px] text-[#C9D0D7] max-w-[560px] mb-9 leading-relaxed animate-hero-rise"
              style={{ animationDelay: '200ms' }}
            >
              KIAS Safety Consultancy provides professional inspection and certification services
              for lifting equipment, lifting accessories, scaffolding, and industrial safety systems
              across the UAE.
            </p>
            <div
              className="flex flex-wrap gap-3.5 animate-hero-rise"
              style={{ animationDelay: '280ms' }}
            >
              <a
                href="/#inspection-request"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'inspection-request');
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] whitespace-nowrap"
              >
                Request an Inspection
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white/80 text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] whitespace-nowrap"
              >
                Explore Our Services
              </a>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-10 pt-6 border-t border-white/15 animate-hero-rise"
              style={{ animationDelay: '360ms' }}
              aria-label="Credentials overview"
            >
              {CREDENTIALS.map((cred) => (
                <a
                  key={cred.id}
                  href="/accreditations"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/accreditations');
                  }}
                  className="group flex items-center gap-3.5 text-sm font-semibold text-[#E6EAEE] hover:text-[#F28C28] transition-colors"
                >
                  <span className="w-12 h-9 shrink-0 border border-white/25 group-hover:border-[#F28C28] flex items-center justify-center text-[10px] font-bold tracking-[0.08em] text-[#A9B3BE] group-hover:text-[#F28C28] uppercase transition-colors">
                    REF
                  </span>
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">
                    {cred.shortName}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex animate-hero-frame">
            {heroImageError ? (
              <BlueprintVisual
                variant="hero"
                caption="Third-party lifting & access inspection across Dubai and the UAE"
                className="w-full min-h-[340px] lg:h-full"
              />
            ) : (
              <div className="group relative w-full min-h-[380px] aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden border border-white/12 bg-[#141E2B]">
                <img
                  src={heroInspectionImg}
                  alt="Certified safety inspection engineer in PPE measuring wire rope rigging on a heavy crane hook block at a UAE industrial site"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  style={{
                    transform: `translate3d(0, ${heroParallaxY}px, 0) scale(1.06)`,
                  }}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out will-change-transform"
                />
                <div
                  className="pointer-events-none absolute right-4 top-4 w-6 h-6 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/85 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C2C]/90 via-[#101C2C]/55 to-transparent pt-14 pb-4 px-5">
                  <p className="text-xs font-semibold tracking-wide text-[#E6EAEE]">
                    Third-party lifting &amp; access inspection across Dubai and the UAE
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accreditation Strip */}
      <section className="bg-white py-14 border-b border-[#E3E6E8]" aria-label="Accreditations">
        <div className="max-w-[1200px] mx-auto px-6">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <p className="text-sm font-bold text-[#64707D]">
                Independent expertise. Recognized credentials.
              </p>
              <a
                href="/accreditations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/accreditations');
                }}
                className="group text-sm font-bold text-[#101C2C] hover:text-[#F28C28] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                View Accreditations &amp; Scope{' '}
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E3E6E8] divide-y sm:divide-y-0 sm:divide-x divide-[#E3E6E8] bg-[#F7F7F4]">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  className="p-4 transition-colors duration-150 hover:bg-white"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#64707D] mb-1">
                    {cred.tag}
                  </p>
                  <p className="text-sm font-bold text-[#101C2C]">{cred.shortName}</p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                What we do
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
                Safety services built around the equipment you depend on.
              </h2>
            </TextReveal>
            <RevealBlock delay={140}>
              <p className="text-lg text-[#252D35]">
                From lifting equipment inspections to workplace safety audits and training, KIAS
                helps businesses assess equipment condition, document findings, and manage safety
                requirements.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <RevealBlock key={service.id} delay={(idx % 3) * 80} className="flex">
                <a
                  href={`/services#${service.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services', service.id);
                  }}
                  className="group flex flex-col w-full bg-white border border-[#E3E6E8] hover:border-[#101C2C] hover:-translate-y-1 hover:shadow-md hover:shadow-[#101C2C]/5 transition-all duration-200"
                >
                  <ServiceImage
                    serviceId={service.id}
                    visual={service.visual}
                    className="aspect-[16/10]"
                    zoomOnHover
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-[13px] font-bold text-[#F28C28] tabular-nums mb-2">
                      {service.index}
                    </div>
                    <h3 className="text-xl font-bold text-[#101C2C] mb-2.5 group-hover:text-[#101C2C]">
                      {service.title}
                    </h3>
                    <p className="text-[15px] text-[#252D35] leading-relaxed mb-4">
                      {service.summary}
                    </p>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#101C2C] group-hover:text-[#F28C28] transition-colors">
                      Service details{' '}
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={180} className="mt-8">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="group inline-flex items-center gap-2 font-bold text-[#101C2C] hover:text-[#F28C28] transition-colors"
            >
              Explore All Services{' '}
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </RevealBlock>
        </div>
      </section>

      {/* Lifting Equipment Spotlight */}
      <section className="bg-[#101C2C] text-[#C9D0D7] py-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <RevealBlock className="lg:col-span-6 flex">
            {spotlightImageError ? (
              <BlueprintVisual
                variant="spotlight"
                caption="Thorough inspection & load assessment documentation"
                className="w-full min-h-[300px] lg:h-full"
              />
            ) : (
              <div className="group relative w-full min-h-[300px] aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden border border-white/12 bg-[#141E2B]">
                <img
                  src={spotlightLiftingImg}
                  alt="Male safety inspection engineer with clipboard checking crane lattice boom, wire rope sheaves, and hook block at a UAE industrial site"
                  referrerPolicy="no-referrer"
                  onError={() => setSpotlightImageError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute right-4 top-4 w-6 h-6 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/85 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C2C]/90 via-[#101C2C]/55 to-transparent pt-14 pb-4 px-5">
                  <p className="text-xs font-semibold tracking-wide text-[#E6EAEE]">
                    Thorough inspection &amp; load assessment documentation
                  </p>
                </div>
              </div>
            )}
          </RevealBlock>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-3">
                Lifting equipment inspection
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white mb-5">
                Know the condition of your equipment before the next lift.
              </h2>
            </TextReveal>
            <RevealBlock delay={140}>
              <p className="text-lg text-[#C9D0D7] mb-7">
                Professional inspection and clear technical reporting help businesses identify
                equipment concerns, understand findings, and determine appropriate corrective
                action.
              </p>
              <ul className="border-t border-white/15 divide-y divide-white/15 mb-9 list-none p-0">
                <li className="py-4 font-semibold text-white transition-transform duration-150 hover:translate-x-1">
                  Equipment condition assessment
                </li>
                <li className="py-4 font-semibold text-white transition-transform duration-150 hover:translate-x-1">
                  Clear inspection findings and recommendations
                </li>
                <li className="py-4 font-semibold text-white transition-transform duration-150 hover:translate-x-1">
                  Documentation to support maintenance and safety processes
                </li>
              </ul>
              <div>
                <a
                  href="/#inspection-request"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'inspection-request', 'Lifting Equipment Inspection');
                  }}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                >
                  Discuss Your Inspection Requirements
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Why KIAS */}
      <section id="about" className="bg-[#101C2C] text-[#C9D0D7] pb-24 pt-6 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 pt-16">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-3">
                The KIAS Advantage
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white mb-5">
                Technical rigor. Independent judgment. Clear reporting.
              </h2>
            </TextReveal>
            <RevealBlock delay={140}>
              <p className="text-lg text-[#C9D0D7]">
                KIAS Safety Consultancy focuses on professional inspection practices, customer
                responsiveness, and clear technical reporting to help clients make informed
                decisions about equipment condition and workplace safety.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevealBlock delay={0} className="flex">
              <div className="group w-full bg-[#1B2433] border border-white/12 hover:border-[#F28C28]/50 p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">Independent Approach</h3>
                <p className="text-[15px] text-[#C9D0D7] mb-6">
                  Inspection findings should reflect the actual condition of the equipment and be
                  documented objectively.
                </p>
                <div className="mt-auto pt-4 border-t border-white/12 text-[13px] font-semibold text-[#F28C28]">
                  Impartial third-party judgment
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={90} className="flex">
              <div className="group w-full bg-[#1B2433] border border-white/12 hover:border-[#F28C28]/50 p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">Qualified Technical Team</h3>
                <p className="text-[15px] text-[#C9D0D7] mb-6">
                  Qualified professionals with relevant technical expertise in mechanical and
                  electrical inspection activities.
                </p>
                <div className="mt-auto pt-4 border-t border-white/12 text-[13px] font-semibold text-[#F28C28]">
                  Mechanical &amp; electrical competence
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={180} className="flex">
              <div className="group w-full bg-[#1B2433] border border-white/12 hover:border-[#F28C28]/50 p-7 flex flex-col transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F28C28]/12 border border-[#F28C28]/35 text-[#F28C28] mb-6 transition-transform duration-200 group-hover:scale-105">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">
                  Clear, Actionable Reporting
                </h3>
                <p className="text-[15px] text-[#C9D0D7] mb-6">
                  Reports that help customers understand findings, recommendations, and potential
                  corrective actions.
                </p>
                <div className="mt-auto pt-4 border-t border-white/12 text-[13px] font-semibold text-[#F28C28]">
                  Structured corrective recommendations
                </div>
              </div>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {[
              {
                title: 'ISO/IEC 17020',
                sub: 'Inspection body alignment (EIAC / Dubai)',
                accent: true,
              },
              {
                title: 'Deira, Dubai',
                sub: 'Headquarters & technical coordination',
                accent: false,
              },
              {
                title: 'Third-Party',
                sub: 'Supplier & contractor independence',
                accent: true,
              },
              {
                title: 'All Emirates',
                sub: 'Industrial & construction UAE coverage',
                accent: false,
              },
            ].map((stat, idx) => (
              <RevealBlock key={stat.title} delay={idx * 60}>
                <div className="bg-[#1B2433] border border-white/12 hover:border-white/25 p-6 transition-colors duration-150">
                  <strong
                    className={`block text-xl font-extrabold mb-1 ${
                      stat.accent ? 'text-[#F28C28]' : 'text-white'
                    }`}
                  >
                    {stat.title}
                  </strong>
                  <span className="text-[13px] text-[#A9B3BE]">{stat.sub}</span>
                </div>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={140} className="mt-10">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="group inline-flex items-center gap-2 font-bold text-white hover:text-[#F28C28] transition-colors"
            >
              Read More About KIAS{' '}
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </RevealBlock>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Industries
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C]">
                Supporting the industries that keep the UAE moving.
              </h2>
            </TextReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {INDUSTRIES.map((industry, idx) => (
              <RevealBlock key={industry.id} delay={idx * 65} className="flex">
                <div className="group w-full bg-white border border-[#E3E6E8] hover:border-[#101C2C] flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1">
                  <IndustryImage
                    industryId={industry.id}
                    visual={industry.visual}
                    className="aspect-[4/3]"
                  />
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-[15px] font-bold text-[#101C2C] mb-1.5 group-hover:text-[#F28C28] transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-[13px] text-[#252D35] leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="pb-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Our process
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C]">
                A clear process from request to report.
              </h2>
            </TextReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <RevealBlock key={step.num} delay={idx * 80}>
                <div className="group relative border-t-2 border-[#101C2C] pt-6">
                  <div
                    className="absolute top-[-2px] left-0 right-0 h-[2px] bg-[#F28C28] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                    aria-hidden="true"
                  />
                  <span className="block text-[13px] font-bold text-[#F28C28] tabular-nums mb-3">
                    {step.num}
                  </span>
                  <h3 className="text-xl font-bold text-[#101C2C] mb-2">{step.title}</h3>
                  <p className="text-[15px] text-[#252D35]">{step.description}</p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={200} className="mt-12">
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
          </RevealBlock>
        </div>
      </section>

      {/* Accreditations */}
      <section id="accreditations" className="py-24 bg-white border-t border-[#E3E6E8]">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Accreditations
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
                Confidence backed by the right credentials.
              </h2>
            </TextReveal>
            <RevealBlock delay={140}>
              <p className="text-lg text-[#252D35] mb-8">
                Learn about KIAS&apos;s inspection-body credentials, relevant approvals, and the
                scope of services covered by its applicable accreditation.
              </p>
              <a
                href="/accreditations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/accreditations');
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-[#101C2C] text-[#101C2C] hover:bg-[#101C2C] hover:text-white font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:scale-[0.98]"
              >
                Explore Our Accreditations
              </a>
            </RevealBlock>
          </div>

          <RevealBlock delay={120} className="lg:col-span-6">
            <ul className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] list-none p-0">
              {CREDENTIALS.map((cred) => (
                <li
                  key={cred.id}
                  className="py-4 flex flex-wrap justify-between items-center gap-3 font-semibold text-[#101C2C] transition-transform duration-150 hover:translate-x-1"
                >
                  <span>{cred.name}</span>
                  <span className="text-xs font-bold text-[#64707D] uppercase tracking-[0.06em]">
                    {cred.tag}
                  </span>
                </li>
              ))}
            </ul>
          </RevealBlock>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="py-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
                Insights &amp; resources
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C]">
                Practical knowledge for safer operations.
              </h2>
            </TextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS.map((article, idx) => (
              <RevealBlock key={article.slug} delay={idx * 80} className="flex">
                <a
                  href={`/insights#${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/insights', article.slug);
                  }}
                  className="group relative overflow-hidden w-full min-h-[340px] bg-[#101C2C] border border-[#1B2433] hover:border-[#F28C28]/70 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#101C2C]/15 p-7 flex flex-col justify-end transition-all duration-200"
                >
                  <InsightImage slug={article.slug} mode="background" />
                  <div className="relative z-10 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#F28C28] mb-3.5">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C9D0D7]">{article.readTime}</span>
                    </div>
                    <h3 className="text-[19px] font-bold text-white leading-snug mb-3 group-hover:text-[#FFA64D] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[15px] text-[#DCE1E6] mb-6">{article.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 font-bold text-sm text-white group-hover:text-[#F28C28] transition-colors">
                      Read article{' '}
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={180} className="mt-8">
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="group inline-flex items-center gap-2 font-bold text-[#101C2C] hover:text-[#F28C28] transition-colors"
            >
              Explore All Insights{' '}
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </RevealBlock>
        </div>
      </section>

      {/* Contact & Inspection Request */}
      <section id="contact" className="bg-[#101C2C] text-[#C9D0D7] py-24">
        <div
          id="inspection-request"
          className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          <div className="lg:col-span-5">
            <TextReveal>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-3">
                Get started
              </p>
            </TextReveal>
            <TextReveal delay={70}>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white mb-5">
                Have equipment that needs inspection? Let&apos;s get started.
              </h2>
            </TextReveal>
            <RevealBlock delay={140}>
              <p className="text-lg text-[#C9D0D7] mb-8">
                Tell us about your equipment, location, and requirements. Our team can review your
                request and help you identify the appropriate next steps.
              </p>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:scale-[0.98]"
              >
                Call Our Team
              </a>

              <div className="mt-9 space-y-2.5 text-[15px] text-[#C9D0D7]">
                <p>
                  Phone:{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-white font-semibold hover:text-[#F28C28] tabular-nums transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="text-white font-semibold hover:text-[#F28C28] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p>{CONTACT_INFO.location}</p>
                <p>{CONTACT_INFO.hours}</p>
              </div>
            </RevealBlock>
          </div>

          <RevealBlock delay={120} className="lg:col-span-7">
            <InspectionRequestForm
              preselectedService={preselectedService}
              onNavigate={onNavigate}
            />
          </RevealBlock>
        </div>
      </section>
    </>
  );
};
