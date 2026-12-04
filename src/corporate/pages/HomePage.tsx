import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  APPROACH_STEPS,
  COMPANY_PUBLIC_META,
  CORPORATE_ASSETS,
  SAMPLE_PROJECTS,
  SKETCH_TO_REALITY_SEQUENCE,
  SOLUTIONS_DATA,
} from '../data/corporateData';
import { CATALOG_IDENTITY, PUBLIC_CATALOG_PRODUCTS } from '../data/catalogData';
import { CorporatePageId } from '../types/corporate';
import { ResilientImage, SketchToReality } from '../components/SketchToReality';
import { TechnicalSketch } from '../components/TechnicalSketch';

interface HomePageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
  onProductInquiry: (productName: string) => void;
}

const CURATED_PREVIEW_IDS = new Set(['INF-LR-001', 'INF-DR-001', 'INF-OF-001', 'INF-LA-001']);

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onProductInquiry }) => {
  const previewProducts = PUBLIC_CATALOG_PRODUCTS.filter((p) =>
    CURATED_PREVIEW_IDS.has(p.productId)
  );
  const previewProjects = SAMPLE_PROJECTS.slice(0, 4);

  return (
    <div>
      {/* SECTION 2 — HERO */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F07824]">
                INTEGRATED BUILDING SOLUTIONS
              </p>
              <h1 className="mt-4 font-display font-extrabold text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.06] tracking-[-0.025em] text-[#171717]">
                FROM CONCEPT TO COMPLETION.
              </h1>
              <p className="mt-4 font-display font-semibold text-lg sm:text-xl text-[#171717]">
                {COMPANY_PUBLIC_META.supportingStatement}
              </p>
              <p className="mt-4 text-base text-[#444444] leading-relaxed max-w-lg">
                Integrated solutions for construction, engineering, interior development, custom
                furniture, and building material procurement.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
                >
                  EXPLORE SOLUTIONS
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center px-6 py-3.5 bg-white hover:bg-[#F2F1ED] text-[#171717] border border-[#171717] text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
                >
                  CONTACT US
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <SketchToReality
                imageUrl={CORPORATE_ASSETS.heroCommercial}
                imageAlt="Architectural black ink technical sketch transforming smoothly into a finished modern commercial building"
                sketchTheme="commercial"
                stageLabels
                heightClass="h-[290px] sm:h-[380px] lg:h-full lg:min-h-[450px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INTRODUCTION */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                DALAPAN PERSADA
              </p>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                ONE PARTNER. INTEGRATED SOLUTIONS.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg text-[#171717] leading-relaxed">
                Dalapan Persada provides integrated building solutions across construction,
                engineering, interiors, furniture, and building materials.
              </p>
              <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
                By coordinating structural work, building utilities, spatial fit-out, bespoke
                joinery, and material procurement under a single engineering-oriented partner, we
                help clients translate early architectural concepts into dependable built spaces.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717] hover:text-[#F07824] border-b border-[#171717] hover:border-[#F07824] pb-1 transition-colors"
                >
                  DISCOVER DALAPAN PERSADA
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR SOLUTIONS */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EAEAEA]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                FIVE INTEGRATED DIVISIONS
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                OUR SOLUTIONS
              </h2>
            </div>
            <p className="text-sm text-[#444444] max-w-md">
              Engineered disciplines working sequentially or as a unified turnkey delivery model.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS_DATA.map((sol) => (
              <article
                key={sol.id}
                className="group bg-white border border-[#EAEAEA] hover:border-[#171717] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#F2F1ED]/55 border-b border-[#EAEAEA] overflow-hidden">
                    <TechnicalSketch theme={sol.sketchTheme} compact />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-mono font-semibold text-[#F07824] tabular-nums">
                      {sol.number}
                    </div>
                    <h3 className="mt-2 font-display font-bold text-lg tracking-tight text-[#171717]">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                      {sol.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('solution-detail', sol.slug)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] group-hover:text-[#F07824] transition-colors"
                  >
                    Explore More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}

            {/* 6th architectural summary card balancing the 3x2 grid cleanly */}
            <div className="bg-[#F2F1ED] border border-[#EAEAEA] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                  TOTAL BUILDING SOLUTIONS
                </p>
                <h3 className="mt-3 font-display font-bold text-xl text-[#171717]">
                  Need multi-discipline project coordination?
                </h3>
                <p className="mt-3 text-sm text-[#444444] leading-relaxed">
                  Engage Dalapan Persada for individual scope packages or integrated single-team
                  project delivery from design planning through handover.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="w-full py-3 px-4 bg-white border border-[#171717] hover:bg-[#171717] hover:text-white text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] transition-colors text-center"
                >
                  View All Solutions
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('quotation')}
                  className="w-full py-3 px-4 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors text-center"
                >
                  Request a Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — SKETCH TO REALITY */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                SIGNATURE METHODOLOGY
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                FROM IDEAS TO REALITY.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#444444] max-w-md">
              Drag horizontally across the visual below to compare technical concept drawings against
              completed construction execution.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.projectIndustrial}
              imageAlt="Interactive Sketch to Reality engineering transformation of an industrial and commercial hub"
              sketchTheme="projects"
              interactiveCompare
              stageLabels
              heightClass="h-[260px] sm:h-[360px] lg:h-[420px]"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SKETCH_TO_REALITY_SEQUENCE.map((stage, index) => (
              <div
                key={stage.step}
                className="bg-white border border-[#EAEAEA] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-[#F07824] tabular-nums">
                      {stage.step}
                    </span>
                    {index < SKETCH_TO_REALITY_SEQUENCE.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#777777] hidden lg:block" />
                    )}
                  </div>
                  <h3 className="mt-2 font-display font-bold text-sm tracking-wide text-[#171717]">
                    {stage.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#444444] leading-relaxed">
                    {stage.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — PROJECT PORTFOLIO */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#EAEAEA]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                PORTFOLIO PREVIEW · SAMPLE PROTOTYPE DATA
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                OUR PROJECTS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] hover:text-[#F07824] transition-colors whitespace-nowrap"
            >
              View All Sample Projects
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-4 text-xs text-[#777777]">
            Notice: Portfolio entries shown below are placeholder sample data illustrating future
            verified project records synchronized from DALAPAN OS.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {previewProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-[#EAEAEA] hover:border-[#171717] bg-white transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('project-detail', project.slug)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F07824] flex-1 flex flex-col"
                >
                  <div className="aspect-[16/9] w-full bg-[#F2F1ED] overflow-hidden border-b border-[#EAEAEA]">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      sketchTheme={project.sketchTheme}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#777777] font-medium">
                        <span className="text-[#F07824] font-semibold">{project.category}</span>
                        <span aria-hidden="true" className="mx-2">·</span>
                        <span>{project.locationPlaceholder}</span>
                      </div>
                      <h3 className="mt-2 font-display font-bold text-lg sm:text-xl text-[#171717] group-hover:text-[#F07824] transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717]">
                      Inspect Sample Scope
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — DALAPAN INTERIOR & FURNITURE COLLECTION (Strict 2-col on mobile) */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#EAEAEA]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                CURATED INTERIOR COLLECTION · SAMPLE CATALOG
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                {CATALOG_IDENTITY.officialName}
              </h2>
              <p className="mt-2 text-sm text-[#444444]">
                {CATALOG_IDENTITY.positioning}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717] hover:text-[#F07824] transition-colors whitespace-nowrap"
            >
              Explore Full Collection
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {previewProducts.map((product) => (
              <article
                key={product.productId}
                className="bg-white border border-[#EAEAEA] hover:border-[#171717] transition-colors flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('product-detail', product.slug)}
                    className="block w-full aspect-[4/3] bg-white border-b border-[#EAEAEA] overflow-hidden focus:outline-none"
                  >
                    <ResilientImage
                      src={product.productImages[0]}
                      alt={product.imageAlt}
                      sketchTheme={product.sketchTheme}
                      compactFallback
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="p-3 sm:p-5">
                    <div className="text-[11px] font-medium text-[#777777] truncate">
                      {product.categoryName} · {product.commercialType}
                    </div>
                    <h3 className="mt-1.5 font-display font-bold text-sm sm:text-base text-[#171717] leading-snug">
                      {product.productName}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#444444] leading-relaxed line-clamp-3">
                      {product.productDescription}
                    </p>
                  </div>
                </div>
                <div className="p-3 sm:p-5 pt-0 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('product-detail', product.slug)}
                    className="w-full py-2 px-2.5 border border-[#EAEAEA] hover:border-[#171717] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#171717] text-center transition-colors"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onProductInquiry(product.productName)}
                    className="w-full py-2 px-2.5 bg-[#171717] hover:bg-[#F07824] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-center transition-colors"
                  >
                    Request Inquiry
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — OUR APPROACH */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              WORKFLOW DISCIPLINE
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
              HOW WE DELIVER SOLUTIONS
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-[#EAEAEA] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono font-bold text-2xl text-[#F07824] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="mt-4 font-display font-bold text-base tracking-tight text-[#171717]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#444444] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — CALL TO ACTION */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="border border-[#EAEAEA] bg-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                START YOUR PROJECT
              </p>
              <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#171717]">
                LET&apos;S BUILD SOMETHING BETTER.
              </h2>
              <p className="mt-3 text-base text-[#444444]">
                Tell us about your project and discover the right building solution.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('quotation')}
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
              >
                REQUEST A QUOTATION
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
