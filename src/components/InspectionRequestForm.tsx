import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { SERVICES, type PageRoute } from '../data/kiasData';

const WHATSAPP_NUMBER = '971501667112';

interface InspectionRequestFormProps {
  preselectedService?: string;
  onNavigate: (path: PageRoute, hash?: string) => void;
}

interface SubmissionResult {
  referenceId: string;
  submittedAt: string;
  name: string;
  company: string;
  service: string;
  whatsappUrl: string;
  mailtoHref: string;
}

export const InspectionRequestForm: React.FC<InspectionRequestFormProps> = ({
  preselectedService = '',
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService);
  const [equipment, setEquipment] = useState('');
  const [quantity, setQuantity] = useState('');
  const [site, setSite] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Record<string, boolean> = {};
    if (!name.trim()) nextErrors.name = true;
    if (!company.trim()) nextErrors.company = true;

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) nextErrors.email = true;

    const digitsCount = phone.replace(/\D/g, '').length;
    if (digitsCount < 7) nextErrors.phone = true;

    if (!consent) nextErrors.consent = true;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryLines = (refId: string, selectedService: string) =>
    [
      `Reference: ${refId}`,
      `Name: ${name.trim()}`,
      `Company: ${company.trim()}`,
      `Work Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service Required: ${selectedService}`,
      equipment.trim() ? `Equipment Type: ${equipment.trim()}` : '',
      quantity ? `Approximate Quantity: ${quantity}` : '',
      site.trim() ? `Site Location: ${site.trim()}` : '',
      notes.trim() ? `Additional Requirements: ${notes.trim()}` : '',
    ].filter(Boolean);

  const buildWhatsAppUrl = (refId: string, selectedService: string) => {
    const text = [
      '*New Inspection Request — KIAS Safety Consultancy*',
      ...buildSummaryLines(refId, selectedService),
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoHref = (refId: string, selectedService: string) => {
    const subject = encodeURIComponent(
      `[${refId}] Inspection Request: ${selectedService} - ${company.trim()}`
    );
    const body = encodeURIComponent(buildSummaryLines(refId, selectedService).join('\n'));
    return `mailto:sales@kiassafety.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage('');

    if (!validate()) {
      setStatusMessage(
        'Please complete all required fields with a valid work email and phone number, and accept the consent statement.'
      );
      return;
    }

    const selectedService = service || 'General Inspection Inquiry';
    const refId = `KIAS-REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const submittedAt = new Date().toISOString();
    const whatsappUrl = buildWhatsAppUrl(refId, selectedService);
    const mailtoHref = buildMailtoHref(refId, selectedService);

    // Launch WhatsApp synchronously inside the user submit gesture without window.open
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    // Log request in background when backend server is available
    fetch('/api/inspection-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        referenceId: refId,
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service: selectedService,
        equipment: equipment.trim(),
        quantity: quantity ? Number(quantity) : undefined,
        site: site.trim(),
        notes: notes.trim(),
        consent,
      }),
    }).catch(() => {
      // Static hosting (GitHub Pages) does not run the Express backend; WhatsApp handles delivery.
    });

    setSubmitted({
      referenceId: refId,
      submittedAt,
      name: name.trim(),
      company: company.trim(),
      service: selectedService,
      whatsappUrl,
      mailtoHref,
    });
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setService('');
    setEquipment('');
    setQuantity('');
    setSite('');
    setNotes('');
    setConsent(false);
    setErrors({});
    setStatusMessage('');
  };

  if (submitted) {
    return (
      <div
        className="bg-white p-8 sm:p-10 text-[#252D35] border border-[#E3E6E8] animate-hero-rise"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3 mb-5">
          <CheckCircle2 className="w-6 h-6 text-[#1B7A43] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1B7A43] mb-1">
              WhatsApp Message Ready
            </p>
            <h3 className="text-2xl font-bold text-[#101C2C]">
              Inspection request prepared for WhatsApp
            </h3>
          </div>
        </div>
        <p className="text-[15px] mb-6 text-[#252D35]">
          Thank you, {submitted.name}. Your inspection request for {submitted.company} has been
          formatted for WhatsApp (+971 50 166 7112). If WhatsApp did not open automatically, click
          the button below to send the message.
        </p>

        <dl className="border-t border-[#E3E6E8] divide-y divide-[#E3E6E8] text-sm mb-6">
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#64707D] font-semibold">Reference ID</dt>
            <dd className="font-bold text-[#101C2C] tabular-nums">{submitted.referenceId}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#64707D] font-semibold">Service</dt>
            <dd className="font-semibold text-[#101C2C] text-right">{submitted.service}</dd>
          </div>
          <div className="py-3 flex justify-between gap-4">
            <dt className="text-[#64707D] font-semibold">WhatsApp recipient</dt>
            <dd className="font-semibold text-[#101C2C] tabular-nums text-right">
              +971 50 166 7112
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-sm transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send WhatsApp Message
          </a>
          <a
            href={submitted.mailtoHref}
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 border-2 border-[#E3E6E8] hover:border-[#101C2C] text-[#101C2C] font-bold text-sm transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
          >
            Send via Email
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 border-2 border-[#101C2C] text-[#101C2C] font-bold text-sm hover:bg-[#101C2C] hover:text-white transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] cursor-pointer"
          >
            New Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-7 sm:p-10 text-[#252D35] border border-[#E3E6E8]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-name" className="text-sm font-semibold text-[#101C2C]">
            Name <span className="text-[#64707D] font-normal">(required)</span>
          </label>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
            }}
            aria-invalid={errors.name ? 'true' : 'false'}
            className={`w-full px-3.5 py-3 text-[15px] bg-white border ${
              errors.name ? 'border-[#C62828]' : 'border-[#C8CFD6]'
            } focus:border-[#101C2C]`}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-company" className="text-sm font-semibold text-[#101C2C]">
            Company <span className="text-[#64707D] font-normal">(required)</span>
          </label>
          <input
            id="f-company"
            name="company"
            autoComplete="organization"
            required
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company) setErrors((prev) => ({ ...prev, company: false }));
            }}
            aria-invalid={errors.company ? 'true' : 'false'}
            className={`w-full px-3.5 py-3 text-[15px] bg-white border ${
              errors.company ? 'border-[#C62828]' : 'border-[#C8CFD6]'
            } focus:border-[#101C2C]`}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-email" className="text-sm font-semibold text-[#101C2C]">
            Work email <span className="text-[#64707D] font-normal">(required)</span>
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
            }}
            aria-invalid={errors.email ? 'true' : 'false'}
            className={`w-full px-3.5 py-3 text-[15px] bg-white border ${
              errors.email ? 'border-[#C62828]' : 'border-[#C8CFD6]'
            } focus:border-[#101C2C]`}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-phone" className="text-sm font-semibold text-[#101C2C]">
            Phone number <span className="text-[#64707D] font-normal">(required)</span>
          </label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
            }}
            aria-invalid={errors.phone ? 'true' : 'false'}
            className={`w-full px-3.5 py-3 text-[15px] bg-white border ${
              errors.phone ? 'border-[#C62828]' : 'border-[#C8CFD6]'
            } focus:border-[#101C2C]`}
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="f-service" className="text-sm font-semibold text-[#101C2C]">
            Service required
          </label>
          <select
            id="f-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-3 text-[15px] bg-white border border-[#C8CFD6] focus:border-[#101C2C]"
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Accreditation Scope Inquiry">Accreditation Scope Inquiry</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-equipment" className="text-sm font-semibold text-[#101C2C]">
            Equipment type
          </label>
          <input
            id="f-equipment"
            name="equipment"
            value={equipment}
            onChange={(e) => setEquipment(e.target.value)}
            placeholder="e.g., Mobile crane, chain slings"
            className="w-full px-3.5 py-3 text-[15px] bg-white border border-[#C8CFD6] focus:border-[#101C2C]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="f-qty" className="text-sm font-semibold text-[#101C2C]">
            Approximate quantity
          </label>
          <input
            id="f-qty"
            name="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full px-3.5 py-3 text-[15px] bg-white border border-[#C8CFD6] focus:border-[#101C2C] tabular-nums"
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="f-site" className="text-sm font-semibold text-[#101C2C]">
            Site location
          </label>
          <input
            id="f-site"
            name="site"
            value={site}
            onChange={(e) => setSite(e.target.value)}
            placeholder="Emirate / Industrial Zone / Site Name"
            className="w-full px-3.5 py-3 text-[15px] bg-white border border-[#C8CFD6] focus:border-[#101C2C]"
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="f-notes" className="text-sm font-semibold text-[#101C2C]">
            Additional requirements
          </label>
          <textarea
            id="f-notes"
            name="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-3 text-[15px] bg-white border border-[#C8CFD6] focus:border-[#101C2C] resize-y"
          />
        </div>
      </div>

      <div className="flex items-start gap-3 mt-5 text-sm">
        <input
          type="checkbox"
          id="f-consent"
          name="consent"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (errors.consent) setErrors((prev) => ({ ...prev, consent: false }));
          }}
          aria-invalid={errors.consent ? 'true' : 'false'}
          className="mt-1 w-4 h-4 accent-[#F28C28] shrink-0"
        />
        <label htmlFor="f-consent" className="text-[#252D35] font-medium leading-snug">
          I agree that KIAS may contact me about this request. See our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
            className="font-bold text-[#101C2C] underline hover:text-[#F28C28]"
          >
            privacy policy
          </a>
          .
        </label>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-[15px] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] cursor-pointer"
        >
          Request an Inspection
        </button>
      </div>

      {statusMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 text-sm font-semibold text-[#B71C1C]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}
    </form>
  );
};
