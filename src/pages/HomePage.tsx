import React from 'react';
import { ArrowRight, Box } from 'lucide-react';
import {
  BENCHMARKS,
  DELIVERY_PHASES,
  IMAGES,
  PageRoute,
  SERVICES,
  ServiceSlug,
  TRUSTED_BRANDS,
} from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { SmartImage } from '../components/SmartImage';
import { ConsultationForm } from '../components/ConsultationForm';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => void;
  preselectedService?: ServiceSlug;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  preselectedService,
}) => {
  const scrollToServices = () => {
    const el = document.getElementById('services-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5 md:gap-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] font-medium tracking-wide text-light-secondary">
              <span>CAD / CAE</span>
              <span aria-hidden="true" className="text-light-outline-variant">·</span>
              <span>PLM</span>
              <span aria-hidden="true" className="text-light-outline-variant">·</span>
              <span>IoT</span>
              <span aria-hidden="true" className="text-light-outline-variant">·</span>
              <span>MES</span>
              <span aria-hidden="true" className="text-light-outline-variant">·</span>
              <span>Industrial AI</span>
            </div>

            <h1 className="type-display-lg text-light-on-surface text-balance">
              Engineering Precision Meets Industrial Intelligence
            </h1>

            <p className="font-body text-[15px] md:text-[17px] leading-[23px] md:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              We unite CAD/CAE virtual testing, PLM, Industrial IoT, MES, and AI under one technical roof—giving manufacturers an end-to-end digital thread from initial concept validation to autonomous production intelligence.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold leading-5 whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Explore Engineering Services</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold leading-5 whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                About Our Practice
              </button>
            </div>
          </div>

          {/* Hero Virtual Viewport */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-[12px] border border-light-outline-variant bg-light-primary overflow-hidden shadow-sm flex flex-col">
              <div className="px-4 md:px-5 py-3 bg-light-primary-container border-b border-dark-outline-variant/60 flex items-center justify-between gap-4">
                <span className="font-mono text-[12px] text-light-on-primary-container truncate">
                  Digital_Thread_Powertrain.mph
                </span>
                <span className="font-mono text-[12px] text-light-on-primary-container/90 whitespace-nowrap shrink-0">
                  CAD · CAE · PLM
                </span>
              </div>

              <div className="relative flex-1 min-h-[200px] sm:min-h-[280px] lg:min-h-[320px] bg-light-primary">
                <SmartImage
                  src={IMAGES.heroCadSimulation}
                  alt="Virtual 3D CAD finite element mesh and thermal stress simulation of an electric powertrain assembly"
                  className="w-full h-full object-cover"
                  fallbackLabel="Powertrain FEA Simulation"
                />
              </div>

              <div className="px-4 md:px-6 py-4 bg-light-primary grid grid-cols-3 gap-3 md:gap-4 border-t border-dark-outline-variant/60">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[11px] md:text-[12px] font-medium text-light-on-primary-container/80">
                    Max von Mises
                  </span>
                  <span className="font-mono text-[13px] md:text-[14px] font-medium text-light-on-primary tabular-nums">
                    184.6 MPa
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[11px] md:text-[12px] font-medium text-light-on-primary-container/80">
                    First-Pass Yield
                  </span>
                  <span className="font-mono text-[13px] md:text-[14px] font-medium text-light-on-primary tabular-nums">
                    99.2%
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[11px] md:text-[12px] font-medium text-light-on-primary-container/80">
                    Plant OEE Lift
                  </span>
                  <span className="font-mono text-[13px] md:text-[14px] font-medium text-light-on-primary tabular-nums">
                    +18.4%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Trust Strip */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-8">
          <p className="font-label text-[12px] font-medium text-light-on-surface-variant shrink-0">
            Trusted by OEM &amp; Tier-1 manufacturing teams
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 md:gap-x-10">
            {TRUSTED_BRANDS.map((brand) => (
              <span
                key={brand}
                className="type-headline-sm text-light-on-surface tracking-tight"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Services Overview Grid */}
      <section id="services-overview" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-8 md:mb-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="type-headline-lg text-light-on-surface text-balance">
              End-to-end digital thread engineering services
            </h2>
            <p className="font-body text-[15px] md:text-[17px] leading-[22px] md:leading-[26px] text-light-on-surface-variant text-pretty">
              Select a practice area to inspect capabilities, high-impact industrial use cases, and core deliverables.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="self-start md:self-auto font-label text-[14px] font-semibold text-light-secondary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            See How We Work
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {SERVICES.map((service) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => onNavigate({ page: 'service', slug: service.slug })}
              className="group h-full text-left flex flex-col justify-between gap-5 p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer transition-colors duration-150 hover:border-brand-blue hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] font-medium text-light-secondary">
                    {service.index} · {service.shortLabel}
                  </span>
                  <ServiceIcon
                    name={service.iconName}
                    className="w-[18px] h-[18px] text-light-secondary shrink-0"
                  />
                </div>
                <h3 className="font-title text-[18px] font-semibold leading-[24px] text-light-on-surface">
                  {service.homeCardTitle}
                </h3>
                <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                  {service.homeCardDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-secondary">
                <span>{service.homeCardCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* How We Work With Your Team */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-8 md:mb-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="type-headline-lg text-light-on-surface text-balance">
                How we work with your engineering team
              </h2>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                Outcomes over hype: measured in engineering velocity, first-pass yield, OEE, and asset uptime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="self-start md:self-auto font-label text-[14px] font-semibold text-light-secondary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Read Full About Us
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {DELIVERY_PHASES.map((phase) => (
              <article
                key={phase.index}
                className="h-full flex flex-col gap-3 p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <span className="font-mono text-[12px] font-medium text-light-secondary">
                  {phase.index}
                </span>
                <h3 className="font-title text-[18px] font-semibold leading-[24px] text-light-on-surface">
                  {phase.title}
                </h3>
                <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                  {phase.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Measured Benchmarks Band */}
      <section id="benchmarks" className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENCHMARKS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 border-t border-dark-outline-variant pt-5"
            >
              <span className="type-display-md text-light-on-primary tabular-nums">
                {item.metric}
              </span>
              <h3 className="font-title text-[16px] font-semibold leading-[22px] text-light-on-primary">
                {item.title}
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-primary-container">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Form */}
      <ConsultationForm selectedService={preselectedService} />
    </>
  );
};
