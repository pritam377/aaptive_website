import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute, SERVICES, SERVICE_BY_SLUG, ServiceSlug } from '../data/services';
import { AaptiveLogo } from './AaptiveLogo';

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => void;
}

export const Header: React.FC<HeaderProps> = ({ route, onNavigate }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const currentService = route.page === 'service' ? SERVICE_BY_SLUG[route.slug] : null;
  const headerCtaLabel = currentService
    ? currentService.headerCtaLabel
    : 'Book Technical Assessment';

  const handleLinkClick = (target: PageRoute, options?: { scrollToId?: string; preselectService?: ServiceSlug }) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(target, options);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ page: 'home' })}
          className="flex items-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
          aria-label="Aaptive Technologies Home"
        >
          <span className="md:hidden">
            <AaptiveLogo compact />
          </span>
          <span className="hidden md:inline-flex">
            <AaptiveLogo />
          </span>
        </button>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'about' })}
            className={`font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1 ${
              route.page === 'about'
                ? 'text-light-secondary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            About Us
          </button>

          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1 ${
                route.page === 'service'
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Engineering services"
                className="absolute left-0 top-full mt-2 w-80 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-2 z-40"
              >
                <div className="flex flex-col gap-1">
                  {SERVICES.map((service) => {
                    const isActive = route.page === 'service' && route.slug === service.slug;
                    return (
                      <button
                        key={service.slug}
                        type="button"
                        role="menuitem"
                        onClick={() => handleLinkClick({ page: 'service', slug: service.slug })}
                        className={`w-full text-left flex flex-col gap-0.5 p-2.5 rounded cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                          isActive
                            ? 'bg-light-surface-container-low'
                            : 'hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span
                          className={`font-label text-[14px] font-semibold leading-5 ${
                            isActive ? 'text-light-secondary' : 'text-light-on-surface'
                          }`}
                        >
                          {service.menuTitle}
                        </span>
                        <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                          {service.menuSubtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              handleLinkClick({ page: 'home' }, {
                scrollToId: 'demo-form',
                preselectService: currentService?.slug,
              })
            }
            className="font-label text-[14px] font-semibold leading-5 text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1"
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Primary Action / Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleLinkClick({ page: 'home' }, {
                scrollToId: 'demo-form',
                preselectService: currentService?.slug,
              })
            }
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
          >
            {headerCtaLabel}
          </button>

          <button
            type="button"
            onClick={() =>
              handleLinkClick({ page: 'home' }, {
                scrollToId: 'demo-form',
                preselectService: currentService?.slug,
              })
            }
            className="md:hidden inline-flex items-center justify-center px-3 py-2 min-h-[38px] rounded-[6px] bg-light-primary text-light-on-primary font-label text-[12px] font-semibold leading-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-light-primary-container"
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-4 py-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'about' })}
            className={`py-2.5 text-left font-label text-[14px] font-semibold cursor-pointer ${
              route.page === 'about' ? 'text-light-secondary' : 'text-light-on-surface'
            }`}
          >
            About Us
          </button>

          <button
            type="button"
            onClick={() => setMobileServicesOpen((open) => !open)}
            aria-expanded={mobileServicesOpen}
            className={`py-2.5 flex items-center justify-between font-label text-[14px] font-semibold text-left cursor-pointer ${
              route.page === 'service' ? 'text-light-secondary' : 'text-light-on-surface'
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                mobileServicesOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileServicesOpen && (
            <div className="pl-4 flex flex-col gap-1 mb-2">
              {SERVICES.map((service) => {
                const isActive = route.page === 'service' && route.slug === service.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => handleLinkClick({ page: 'service', slug: service.slug })}
                    className={`py-2 text-left font-body text-[15px] cursor-pointer ${
                      isActive
                        ? 'text-light-secondary font-medium'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {service.menuTitle}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              handleLinkClick({ page: 'home' }, {
                scrollToId: 'demo-form',
                preselectService: currentService?.slug,
              })
            }
            className="py-2.5 text-left font-label text-[14px] font-semibold text-light-secondary cursor-pointer"
          >
            Contact Us
          </button>
        </nav>
      )}
    </header>
  );
};
