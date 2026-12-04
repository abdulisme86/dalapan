import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CorporatePageId } from '../types/corporate';

interface CorporateHeaderProps {
  currentPage: CorporatePageId;
  onNavigate: (page: CorporatePageId) => void;
}

const NAV_ITEMS: { id: CorporatePageId; label: string; activeMatch: CorporatePageId[] }[] = [
  { id: 'home', label: 'Home', activeMatch: ['home'] },
  { id: 'about', label: 'About Us', activeMatch: ['about'] },
  { id: 'solutions', label: 'Solutions', activeMatch: ['solutions', 'solution-detail'] },
  { id: 'products', label: 'Products', activeMatch: ['products', 'product-detail'] },
  { id: 'projects', label: 'Projects', activeMatch: ['projects', 'project-detail'] },
  { id: 'resources', label: 'Resources', activeMatch: ['resources', 'resource-detail'] },
  { id: 'contact', label: 'Contact Us', activeMatch: ['contact'] },
];

export const CorporateHeader: React.FC<CorporateHeaderProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (page: CorporatePageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b transition-shadow duration-200 ${
          isScrolled ? 'border-[#DCDCDC] shadow-[0_4px_20px_rgba(23,23,23,0.05)]' : 'border-[#EAEAEA]'
        }`}
      >
        <div
          className={`max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-8 transition-[height] duration-200 ${
            isScrolled
              ? 'h-[72px] sm:h-[82px] lg:h-[86px]'
              : 'h-[76px] sm:h-[88px] lg:h-[96px]'
          }`}
        >
          {/* Official Dalapan Persada Logo — Trimmed without CV, enlarged across desktop, tablet & mobile */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F07824] shrink-0"
            aria-label="Dalapan Persada Home"
          >
            <img
              src="/assets/aistudio/logo_dalapan_header.png"
              alt="Dalapan Persada — Total Building Solutions"
              referrerPolicy="no-referrer"
              className={`w-auto object-contain object-left shrink-0 transition-all duration-200 ${
                isScrolled
                  ? 'h-8 sm:h-10 lg:h-9 xl:h-11'
                  : 'h-9 sm:h-11 md:h-12 lg:h-10 xl:h-12 2xl:h-[52px]'
              } max-w-[235px] sm:max-w-[300px] lg:max-w-[260px] xl:max-w-[335px]`}
            />
          </button>

          {/* Desktop Navigation + Primary CTA */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7">
            <nav aria-label="Primary Navigation" className="flex items-center gap-3.5 xl:gap-5 2xl:gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = item.activeMatch.includes(currentPage);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F07824] ${
                      isActive
                        ? 'text-[#171717] font-semibold'
                        : 'text-[#444444] hover:text-[#171717]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F07824]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => handleLinkClick('quotation')}
              className="px-4 py-2.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
            >
              REQUEST A QUOTATION
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="w-11 h-11 flex items-center justify-center border border-[#EAEAEA] text-[#171717] hover:bg-[#F2F1ED] transition-colors"
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Spacious Full-Screen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-white flex flex-col justify-between p-6 sm:p-8 overflow-y-auto lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#EAEAEA]">
              <img
                src="/assets/aistudio/logo_dalapan_header.png"
                alt="Dalapan Persada — Total Building Solutions"
                referrerPolicy="no-referrer"
                className="h-9 sm:h-11 w-auto max-w-[260px] object-contain object-left"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 flex items-center justify-center border border-[#EAEAEA] text-[#171717] hover:bg-[#F2F1ED]"
                aria-label="Close Navigation Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Primary Navigation" className="mt-8 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = item.activeMatch.includes(currentPage);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`w-full text-left py-3.5 px-2 flex items-center justify-between border-b border-[#EAEAEA]/70 transition-colors ${
                      isActive ? 'text-[#F07824] font-bold' : 'text-[#171717] font-medium'
                    }`}
                  >
                    <span className="text-xl font-display tracking-tight">{item.label}</span>
                    <span className="text-xs font-mono text-[#777777] tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-8 space-y-4">
            <button
              type="button"
              onClick={() => handleLinkClick('quotation')}
              className="w-full py-4 px-6 bg-[#F07824] hover:bg-[#D96514] text-white text-sm font-semibold tracking-[0.08em] uppercase text-center transition-colors"
            >
              REQUEST A QUOTATION
            </button>
            <p className="text-xs text-[#777777] text-center">
              Building Solutions. Engineering Excellence.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
