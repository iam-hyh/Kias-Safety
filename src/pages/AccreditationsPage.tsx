import React from 'react';
import { CONTACT_INFO, CREDENTIALS, type PageRoute } from '../data/kiasData';

interface AccreditationsPageProps {
  onNavigate: (path: PageRoute, hash?: string, servicePreselect?: string) => void;
}

export const AccreditationsPage: React.FC<AccreditationsPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#101C2C] text-white pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm text-[#A9B3BE] mb-5">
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
            / Accreditations
          </p>
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F28C28] mb-3">
            Accreditations
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold text-white mb-6 max-w-[820px]">
            Confidence backed by the right credentials.
          </h1>
          <p className="text-lg text-[#C9D0D7] max-w-[680px] mb-9">
            Learn about KIAS&apos;s inspection-body credentials, relevant approvals, and the scope
            of services covered by its applicable accreditation.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#credentials"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/accreditations', 'credentials');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-colors"
            >
              View Credentials
            </a>
            <a
              href="/#inspection-request"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'inspection-request', 'Accreditation Scope Inquiry');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white/80 text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-colors"
            >
              Request an Inspection
            </a>
          </div>
        </div>
      </section>

      {/* Standard Explainer */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
              The standard
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
              What ISO/IEC 17020 means for an inspection body.
            </h2>
            <p className="text-[17px] text-[#252D35]">
              ISO/IEC 17020 sets out requirements for bodies that perform inspection. Accreditation
              to this standard means an independent accreditation body has assessed the inspection
              body&apos;s competence, impartiality, and consistency of operation.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
              Scope transparency
            </p>
            <h2 className="text-[28px] font-bold text-[#101C2C] mb-5">
              Status, scope, and validity for each credential.
            </h2>
            <p className="text-[17px] text-[#252D35]">
              Accreditation covers only the services listed in its formal schedule of scope. Official
              certificates, scope documents, and renewal validity dates are published here once
              confirmed against the issuing authority&apos;s records, and can be requested directly
              from our team prior to mobilization.
            </p>
          </div>
        </div>
      </section>

      {/* Credential Cards */}
      <section id="credentials" className="py-24 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[720px] mb-14">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
              Credentials
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C]">
              Inspection-body credentials and approvals.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CREDENTIALS.map((cred) => (
              <article
                key={cred.id}
                className="bg-white border border-[#E3E6E8] p-8 flex flex-col"
              >
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#64707D] mb-3">
                  {cred.tag}
                </p>
                <h3 className="text-xl font-bold text-[#101C2C] mb-2">{cred.name}</h3>
                <p className="text-[15px] text-[#252D35] mb-6">{cred.description}</p>
                <ul className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] mt-auto list-none p-0">
                  <li className="py-3 flex justify-between gap-4 text-sm font-semibold text-[#101C2C]">
                    <span className="text-[#64707D]">Status</span>
                    <span className="text-right">{cred.status}</span>
                  </li>
                  <li className="py-3 flex justify-between gap-4 text-sm font-semibold text-[#101C2C]">
                    <span className="text-[#64707D]">Scope</span>
                    <span className="text-right">{cred.scope}</span>
                  </li>
                  <li className="py-3 flex justify-between gap-4 text-sm font-semibold text-[#101C2C]">
                    <span className="text-[#64707D]">Valid until</span>
                    <span className="text-right">{cred.validUntil}</span>
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-24 bg-white border-t border-[#E3E6E8]">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#64707D] mb-3">
              Documents
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-[#101C2C] mb-5">
              Certificates and scope documents.
            </h2>
            <p className="text-[17px] text-[#252D35] mb-6">
              Official certificates and scope documents are published here once they have been
              verified against the issuing body&apos;s records. Need pre-qualification documentation
              for a project tender? Request our compliance pack directly.
            </p>
            <a
              href="/#inspection-request"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'inspection-request', 'Accreditation Scope Inquiry');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-colors"
            >
              Request Pre-Qualification Pack
            </a>
          </div>

          <ul className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] list-none p-0">
            <li className="py-5 flex justify-between items-center gap-4 font-semibold text-[#101C2C]">
              <span>Accreditation certificate</span>
              <span className="text-xs font-bold text-[#64707D]">Available on request</span>
            </li>
            <li className="py-5 flex justify-between items-center gap-4 font-semibold text-[#101C2C]">
              <span>Scope of accreditation</span>
              <span className="text-xs font-bold text-[#64707D]">Available on request</span>
            </li>
            <li className="py-5 flex justify-between items-center gap-4 font-semibold text-[#101C2C]">
              <span>Approval letters and validity dates</span>
              <span className="text-xs font-bold text-[#64707D]">Available on request</span>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101C2C] text-[#C9D0D7] py-20">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap justify-between items-center gap-8">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A9B3BE] mb-2">
              Questions about scope?
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-white">
              Talk to our team about the services we can inspect.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="/#inspection-request"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'inspection-request', 'Accreditation Scope Inquiry');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-colors"
            >
              Request an Inspection
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 border-2 border-white text-white hover:border-[#F28C28] hover:text-[#F28C28] font-bold text-[15px] transition-colors"
            >
              Call Our Team
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
