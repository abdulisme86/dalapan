import React from 'react';
import { COMPANY_PUBLIC_META, SOLUTIONS_DATA } from '../data/corporateData';
import { CorporatePageId, SolutionSlug } from '../types/corporate';

interface CorporateFooterProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const CorporateFooter: React.FC<CorporateFooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-white border-t border-[#444444]/40">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary with Light Footer Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F07824]"
                aria-label="Dalapan Persada Home"
              >
                <img
                  src="/assets/aistudio/logo_dalapan_footer_light.png"
                  alt="Dalapan Persada — Total Building Solutions"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-12 lg:h-[52px] xl:h-14 w-auto max-w-[260px] sm:max-w-[310px] lg:max-w-[350px] object-contain object-left"
                />
              </button>
              <div className="mt-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F07824] uppercase">
                {COMPANY_PUBLIC_META.positioning}
              </div>
            </div>
            <p className="text-sm text-[#EAEAEA]/75 leading-relaxed max-w-sm">
              Integrated partner for civil construction, mechanical &amp; electrical systems,
              interior fit-out, custom furniture fabrication, and building materials procurement.
            </p>
            <p className="text-xs text-[#777777] font-mono">
              {COMPANY_PUBLIC_META.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F07824] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['solutions', 'Solutions'],
                  ['products', 'Products'],
                  ['projects', 'Projects'],
                  ['resources', 'Resources'],
                  ['contact', 'Contact Us'],
                ] as [CorporatePageId, string][]
              ).map(([page, label]) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="text-[#EAEAEA]/80 hover:text-white hover:underline underline-offset-4 transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F07824] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SOLUTIONS_DATA.map((sol) => (
                <li key={sol.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('solution-detail', sol.slug as SolutionSlug)}
                    className="text-[#EAEAEA]/80 hover:text-white hover:underline underline-offset-4 transition-colors text-left"
                  >
                    {sol.number}. {sol.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders (No invented official data) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F07824] mb-4">
              Contact Information
            </h3>
            <div className="space-y-2.5 text-sm text-[#EAEAEA]/75">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#777777]">Office</div>
                <div>{COMPANY_PUBLIC_META.contactPlaceholders.officeAddress}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#777777]">Telephone</div>
                <div>{COMPANY_PUBLIC_META.contactPlaceholders.telephone}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#777777]">Email</div>
                <div>{COMPANY_PUBLIC_META.contactPlaceholders.email}</div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('quotation')}
                className="inline-flex items-center px-4 py-2.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
              >
                REQUEST A QUOTATION
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#777777]">
          <p>
            © {currentYear} {COMPANY_PUBLIC_META.name}. All rights reserved.
          </p>
          <p>
            Public Corporate Website · Prototype Frontend Architecture
          </p>
        </div>
      </div>
    </footer>
  );
};
