import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  CORPORATE_ASSETS,
  SOLUTIONS_DATA,
} from '../data/corporateData';
import { PUBLIC_CATALOG_PRODUCTS } from '../data/catalogData';
import { CorporatePageId, SolutionSlug } from '../types/corporate';
import { ResilientImage, SketchToReality } from '../components/SketchToReality';
import { TechnicalSketch } from '../components/TechnicalSketch';

interface SolutionsOverviewPageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const SolutionsOverviewPage: React.FC<SolutionsOverviewPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Sketch-to-Reality Page Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              SOLUTIONS OVERVIEW
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
              FIVE INTEGRATED BUILDING DISCIPLINES.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
              From structural shell and mechanical utilities to workspace interiors, custom millwork,
              and consolidated procurement, each discipline works seamlessly individually or as a
              single turnkey package.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.solutionMep}
              imageAlt="Engineering drawing transforming into finished commercial MEP and building utility installation"
              sketchTheme="mep"
              stageLabels
              heightClass="h-[240px] sm:h-[320px] lg:h-[360px]"
            />
          </div>
        </div>
      </section>

      {/* Five Solutions Directory */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
          {SOLUTIONS_DATA.map((sol) => (
            <article
              key={sol.id}
              className="border border-[#EAEAEA] hover:border-[#171717] transition-colors bg-white grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#EAEAEA]">
                <SketchToReality
                  imageUrl={sol.imageUrl}
                  imageAlt={sol.imageAlt}
                  sketchTheme={sol.sketchTheme}
                  heightClass="h-[220px] sm:h-[260px] lg:h-full lg:min-h-[290px]"
                  className="border-0"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono font-bold text-sm text-[#F07824] tabular-nums">
                      {sol.number}
                    </span>
                    <span className="text-xs text-[#777777] uppercase tracking-wider">
                      Total Building Solutions
                    </span>
                  </div>
                  <h2 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#171717]">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#444444] leading-relaxed">
                    {sol.overview}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sol.scopeOfServices.slice(0, 4).map((scope) => (
                      <div key={scope} className="flex items-start gap-2 text-xs sm:text-sm text-[#444444]">
                        <Check className="w-4 h-4 text-[#F07824] shrink-0 mt-0.5" />
                        <span>{scope}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('solution-detail', sol.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#F07824] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    Explore Solution Scope
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('quotation', sol.shortTitle)}
                    className="inline-flex items-center px-5 py-2.5 border border-[#EAEAEA] hover:border-[#171717] text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] transition-colors"
                  >
                    Request a Quotation
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

interface SolutionDetailPageProps {
  slug: SolutionSlug;
  onNavigate: (page: CorporatePageId, slug?: string) => void;
  onProductInquiry: (productName: string) => void;
}

export const SolutionDetailPage: React.FC<SolutionDetailPageProps> = ({
  slug,
  onNavigate,
  onProductInquiry,
}) => {
  const solution = SOLUTIONS_DATA.find((s) => s.slug === slug) ?? SOLUTIONS_DATA[0];
  const relatedProducts = PUBLIC_CATALOG_PRODUCTS.filter((p) =>
    solution.relatedProductIds.includes(p.productId)
  );
  const otherSolutions = SOLUTIONS_DATA.filter((s) => s.slug !== solution.slug);

  return (
    <div>
      {/* Category-Specific Sketch-to-Reality Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={() => onNavigate('solutions')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#777777] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Solutions
          </button>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                SOLUTION {solution.number}
              </p>
              <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
                {solution.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
                {solution.overview}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('quotation', solution.shortTitle)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                REQUEST A QUOTATION
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={solution.imageUrl}
              imageAlt={solution.imageAlt}
              sketchTheme={solution.sketchTheme}
              stageLabels
              interactiveCompare
              heightClass="h-[250px] sm:h-[360px] lg:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Scope of Services, Capabilities, Typical Applications */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#EAEAEA] p-7">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                01 · SCOPE OF SERVICES
              </p>
              <h2 className="mt-2 font-display font-bold text-xl text-[#171717]">
                What We Execute
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.scopeOfServices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#444444]">
                    <Check className="w-4 h-4 text-[#F07824] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#EAEAEA] p-7">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                02 · CAPABILITIES
              </p>
              <h2 className="mt-2 font-display font-bold text-xl text-[#171717]">
                Engineering Controls
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#444444]">
                    <span className="w-1.5 h-1.5 bg-[#171717] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#EAEAEA] p-7">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                03 · TYPICAL APPLICATIONS
              </p>
              <h2 className="mt-2 font-display font-bold text-xl text-[#171717]">
                Built Environments
              </h2>
              <ul className="mt-5 space-y-3">
                {solution.typicalApplications.map((item) => (
                  <li
                    key={item}
                    className="py-2 px-3 bg-[#F2F1ED] text-sm font-medium text-[#171717]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Visual Gallery (Drafting Sketch vs Executed View) */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
            TECHNICAL VISUALS
          </p>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#171717]">
            CONCEPT SKETCH &amp; EXECUTED REFERENCE
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#EAEAEA] bg-white">
              <div className="aspect-[16/10] bg-[#F2F1ED]/50 border-b border-[#EAEAEA]">
                <TechnicalSketch theme={solution.sketchTheme} />
              </div>
              <div className="p-4 flex items-center justify-between text-xs text-[#444444]">
                <span className="font-semibold text-[#171717]">Technical Drafting Diagram</span>
                <span className="font-mono text-[#F07824]">STAGE 01</span>
              </div>
            </div>

            <div className="border border-[#EAEAEA] bg-white">
              <div className="aspect-[16/10] bg-[#F2F1ED] border-b border-[#EAEAEA] overflow-hidden">
                <ResilientImage
                  src={solution.imageUrl}
                  alt={solution.imageAlt}
                  sketchTheme={solution.sketchTheme}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between text-xs text-[#444444]">
                <span className="font-semibold text-[#171717]">Completed Installation Reference</span>
                <span className="font-mono text-[#F07824]">STAGE 03</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Interior & Furniture Collection Items */}
      {relatedProducts.length > 0 && (
        <section className="bg-white border-b border-[#EAEAEA]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                  DALAPAN INTERIOR &amp; FURNITURE COLLECTION
                </p>
                <h2 className="mt-2 font-display font-bold text-2xl text-[#171717]">
                  RELATED INTERIOR &amp; FURNITURE PIECES
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] hover:text-[#F07824] inline-flex items-center gap-1.5"
              >
                Full Collection
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {relatedProducts.map((product) => (
                <article
                  key={product.productId}
                  className="border border-[#EAEAEA] bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] border-b border-[#EAEAEA] overflow-hidden">
                      <ResilientImage
                        src={product.productImages[0]}
                        alt={product.imageAlt}
                        sketchTheme={product.sketchTheme}
                        compactFallback
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-[11px] text-[#777777]">
                        {product.categoryName} · {product.commercialType}
                      </div>
                      <h3 className="mt-1 font-display font-bold text-sm sm:text-base text-[#171717]">
                        {product.productName}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 pt-0 flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('product-detail', product.slug)}
                      className="flex-1 py-2 px-3 border border-[#EAEAEA] hover:border-[#171717] text-[11px] font-semibold uppercase tracking-wider text-[#171717]"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onProductInquiry(product.productName)}
                      className="flex-1 py-2 px-3 bg-[#171717] hover:bg-[#F07824] text-white text-[11px] font-semibold uppercase tracking-wider transition-colors"
                    >
                      Inquiry
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Explore Other Solutions & Bottom CTA */}
      <section className="bg-[#F2F1ED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-[#EAEAEA]">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#171717]">
                Ready to scope your {solution.shortTitle} requirements?
              </h2>
              <p className="mt-1.5 text-sm text-[#444444]">
                Share drawings, site location, and preliminary project notes with our team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quotation', solution.shortTitle)}
              className="px-6 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
            >
              REQUEST A QUOTATION
            </button>
          </div>

          <div className="pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777] mb-4">
              Other Integrated Divisions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {otherSolutions.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onNavigate('solution-detail', other.slug)}
                  className="bg-white border border-[#EAEAEA] hover:border-[#171717] p-4 text-left transition-colors"
                >
                  <div className="text-xs font-mono text-[#F07824]">{other.number}</div>
                  <div className="mt-1 font-display font-bold text-sm text-[#171717]">
                    {other.shortTitle}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
