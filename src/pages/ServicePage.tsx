import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import {
  PageRoute,
  SERVICE_BY_SLUG,
  ServiceSlug,
} from '../data/services';
import { SmartImage } from '../components/SmartImage';

interface ServicePageProps {
  slug: ServiceSlug;
  onNavigate: (route: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ slug, onNavigate }) => {
  const service = SERVICE_BY_SLUG[slug];

  const scrollToCapabilities = () => {
    const el = document.getElementById('capabilities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookClick = () => {
    onNavigate(
      { page: 'home' },
      { scrollToId: 'demo-form', preselectService: service.slug }
    );
  };

  const isOverviewOnly = service.heroMedia.kind === 'overview-only';

  return (
    <>
      {/* Service Hero */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' }, { scrollToId: 'services-overview' })}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-medium text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Engineering Services</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div
              className={`${
                isOverviewOnly ? 'lg:col-span-7' : 'lg:col-span-6'
              } flex flex-col justify-center gap-5`}
            >
              <span className="font-mono text-[12px] font-medium text-light-secondary">
                {service.heroLabel}
              </span>
              <h1 className="type-display-lg text-light-on-surface text-balance">
                {service.heroTitle}
              </h1>
              <p className="font-body text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant text-pretty">
                {service.heroSubtitle}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold leading-5 whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                >
                  {service.heroCtaLabel}
                </button>
                <button
                  type="button"
                  onClick={scrollToCapabilities}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold leading-5 whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                >
                  View Capabilities
                </button>
              </div>
            </div>

            <div
              className={`${
                isOverviewOnly ? 'lg:col-span-5' : 'lg:col-span-6'
              } flex flex-col justify-center gap-4`}
            >
              {service.heroMedia.kind === 'single' && (
                <div className="rounded-[12px] border border-light-outline-variant overflow-hidden bg-light-primary">
                  <SmartImage
                    src={service.heroMedia.src}
                    alt={service.heroMedia.alt}
                    className="w-full h-64 sm:h-72 object-cover"
                    fallbackLabel={service.shortLabel}
                  />
                </div>
              )}

              {service.heroMedia.kind === 'dual' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.heroMedia.images.map((img) => (
                    <div
                      key={img.src}
                      className="rounded-[12px] border border-light-outline-variant overflow-hidden bg-light-primary"
                    >
                      <SmartImage
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-56 object-cover"
                        fallbackLabel={img.alt}
                      />
                    </div>
                  ))}
                </div>
              )}

              <div
                className={`rounded-[8px] bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2 ${
                  isOverviewOnly ? 'p-6 md:p-8' : 'p-5 md:p-6'
                }`}
              >
                <span className="font-label text-[12px] font-medium tracking-wide text-light-secondary">
                  Overview
                </span>
                <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                  {service.overview}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section id="capabilities" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="type-headline-lg text-light-on-surface mb-8 md:mb-10">
          Key Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          {service.capabilities.map((capability) => (
            <article
              key={capability.title}
              className="h-full flex flex-col gap-2 p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <h3 className="font-title text-[18px] font-semibold leading-[24px] text-light-on-surface">
                {capability.title}
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* High-Impact Use Cases & Core Deliverables */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="type-headline-lg text-light-on-surface">
              High-Impact Use Cases
            </h2>
            <div className="flex flex-col gap-4">
              {service.useCases.map((useCase) => (
                <article
                  key={useCase.title}
                  className="p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1.5"
                >
                  <h3 className="font-title text-[16px] font-semibold leading-[22px] text-light-on-surface">
                    {useCase.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                    {useCase.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="type-headline-lg text-light-on-surface">
              Core Deliverables
            </h2>
            <div className="p-6 md:p-8 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              {service.deliverables.map((deliverable) => (
                <div key={deliverable} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[15px] leading-[22px] text-light-on-surface">
                    {deliverable}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="type-headline-lg text-light-on-primary text-balance">
              {service.bottomCtaTitle}
            </h2>
            <p className="font-body text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-primary-container">
              {service.bottomCtaSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleBookClick}
            className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {service.bottomCtaButton}
          </button>
        </div>
      </section>
    </>
  );
};
