import React from 'react';
import { PageRoute, ServiceSlug } from '../data/services';
import { AaptiveLogo } from './AaptiveLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
            aria-label="Aaptive Technologies Home"
          >
            <AaptiveLogo compact />
          </button>
          <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant max-w-sm">
            Uniting CAD/CAE, PLM, IoT, MES, and Industrial AI into an end-to-end digital thread for modern manufacturing.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold tracking-wide text-light-on-surface mb-1">
            Services
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'cad' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            CAD Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'cae' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            CAE Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'plm' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            PLM Services
          </button>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold tracking-wide text-light-on-surface mb-1">
            Operations
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'iot' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            IoT Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'mes' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            MES Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'ai' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            Industrial AI
          </button>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="font-label text-[12px] font-semibold tracking-wide text-light-on-surface mb-1">
            Company
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' }, { scrollToId: 'demo-form' })}
            className="self-start font-body text-[13px] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
          >
            Contact Us
          </button>
          <span className="font-mono text-[12px] text-light-on-surface-variant pt-1">
            © 2026 Aaptive Technologies
          </span>
        </div>
      </div>
    </footer>
  );
};
