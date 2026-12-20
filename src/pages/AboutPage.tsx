import React from 'react';
import {
  DELIVERY_PHASES,
  PHILOSOPHY_PILLARS,
  PageRoute,
  ServiceSlug,
} from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';

interface AboutPageProps {
  onNavigate: (route: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* About Us Hero */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <span className="font-mono text-[12px] font-medium text-light-secondary">
              About Us
            </span>
            <h1 className="type-display-lg text-light-on-surface text-balance">
              Engineering Precision Meets Industrial Intelligence
            </h1>
            <p className="font-body text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant text-pretty">
              We help manufacturing and product engineering organizations turn complex digital initiatives into measurable operational advantage. Founded by practitioners across engineering software, plant automation, and enterprise data systems, we bridge the gap between how products are designed and how they are built, monitored, and improved in the real world.
            </p>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full p-6 md:p-8 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-center gap-4">
              <span className="font-mono text-[12px] font-medium text-light-secondary">
                Who We Are
              </span>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface">
                Too often, digital transformation stalls in the space between departments. Engineering teams model and simulate in isolation, lifecycle data fragments across spreadsheets, and shop-floor telemetry sits trapped inside machines.
              </p>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                By uniting CAD/CAE, PLM, IoT, MES, and AI under one technical roof, we give manufacturers a single partner capable of scaling an end-to-end digital thread.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="type-headline-lg text-light-on-surface mb-8 md:mb-10">
          Our Mission &amp; Philosophy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="h-full flex flex-col gap-3 p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <ServiceIcon
                name={pillar.iconName}
                className="w-6 h-6 text-light-secondary"
              />
              <h3 className="font-title text-[18px] font-semibold leading-[24px] text-light-on-surface">
                {pillar.title}
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How We Work With Your Team */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h2 className="type-headline-lg text-light-on-surface mb-8 md:mb-10">
            How We Work With Your Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {DELIVERY_PHASES.map((phase, index) => (
              <article
                key={phase.title}
                className="h-full flex flex-col gap-3 p-6 rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <span className="font-mono text-[12px] font-medium text-light-secondary">
                  Step 0{index + 1}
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

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="type-headline-lg text-light-on-primary text-balance">
              Build What’s Next With Confidence
            </h2>
            <p className="font-body text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-primary-container">
              Connect with our specialists to discuss your roadmap and explore how an integrated digital thread can strengthen your operations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' }, { scrollToId: 'demo-form' })}
            className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            Connect With Our Specialists
          </button>
        </div>
      </section>
    </>
  );
};
