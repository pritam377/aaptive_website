import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { SERVICES, ServiceSlug } from '../data/services';

interface ConsultationFormProps {
  selectedService?: ServiceSlug;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  selectedService,
}) => {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(
    selectedService || 'cad'
  );
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    company: string;
    email: string;
    serviceLabel: string;
  } | null>(null);

  useEffect(() => {
    if (selectedService) {
      setServiceSlug(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();

    if (trimmedCompany.length < 2) {
      setError('Please enter your company or OEM name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    const chosen = SERVICES.find((item) => item.slug === serviceSlug) || SERVICES[0];
    setSubmittedRecord({
      company: trimmedCompany,
      email: trimmedEmail,
      serviceLabel: chosen.menuTitle,
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setCompany('');
    setEmail('');
    setError(null);
  };

  return (
    <section
      id="demo-form"
      className="bg-light-surface-container-low md:bg-transparent border-t md:border-t-0 border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="type-headline-lg text-light-on-surface text-balance">
              Build what’s next with confidence
            </h2>
            <p className="font-body text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant text-pretty">
              Connect with our specialists to discuss your roadmap and explore how an integrated digital thread across CAD, CAE, PLM, IoT, MES, and AI can strengthen your operations.
            </p>

            <ul className="hidden md:flex flex-col gap-3 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-[15px] leading-[22px] text-light-on-surface">
                  NDA-protected CAD &amp; plant architecture review
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-[15px] leading-[22px] text-light-on-surface">
                  Direct plugins for SolidWorks, COMSOL Multiphysics, and CATIA
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-[15px] leading-[22px] text-light-on-surface">
                  Phased deployment roadmap tailored to your sites
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 w-full">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="p-6 md:p-8 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-[18px] font-semibold text-light-on-surface">
                      Assessment request received
                    </h3>
                    <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                      A principal engineer will reach out to{' '}
                      <span className="font-medium text-light-on-surface">
                        {submittedRecord.email}
                      </span>{' '}
                      within 1 business day regarding{' '}
                      <span className="font-medium text-light-on-surface">
                        {submittedRecord.serviceLabel}
                      </span>{' '}
                      for {submittedRecord.company}.
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-semibold cursor-pointer hover:bg-light-surface-container-low transition-colors"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-medium text-light-on-surface">
                      Company or OEM Name
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Mahindra Automotive R&D"
                      className="w-full px-3.5 py-2.5 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-[15px] placeholder:text-light-on-surface-variant/75 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-medium text-light-on-surface">
                      Work Email
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="engineer@company.com"
                        inputMode="email"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-[15px] placeholder:text-light-on-surface-variant/75 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-medium text-light-on-surface">
                    Primary Service Interest
                  </span>
                  <select
                    value={serviceSlug}
                    onChange={(e) => setServiceSlug(e.target.value as ServiceSlug)}
                    className="w-full px-3.5 py-2.5 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-[15px] focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.formOptionLabel}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p role="alert" className="font-body text-[13px] font-medium text-light-error">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold leading-5 whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                  >
                    Book Technical Assessment
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
