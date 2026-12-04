import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_IDENTITY,
  CATALOG_IMAGES,
  COMMERCIAL_PRODUCT_TYPES,
  PRODUCT_AVAILABILITY_STATUSES,
  PUBLIC_CATALOG_PRODUCTS,
} from '../data/catalogData';
import {
  CatalogFilterState,
  DEFAULT_CATALOG_FILTERS,
  filterCatalogProducts,
  findCatalogProductBySlug,
  getRelatedCatalogProducts,
  getUniqueMaterialFilters,
  getUniqueStyleFilters,
} from '../services/catalogService';
import {
  CatalogCategorySlug,
  CommercialProductType,
  ProductAvailabilityStatus,
  PublicCatalogProduct,
} from '../types/catalog';
import { CorporatePageId } from '../types/corporate';
import { CatalogAiAssistant } from '../components/CatalogAiAssistant';
import { ProductInquiryForm } from '../components/ProductInquiryForm';
import { ResilientImage, SketchToReality } from '../components/SketchToReality';

interface ProductsPageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
  initialCategorySlug?: CatalogCategorySlug;
  initialPreselectedProduct?: string;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  initialCategorySlug,
  initialPreselectedProduct,
}) => {
  const [filters, setFilters] = useState<CatalogFilterState>(() => ({
    ...DEFAULT_CATALOG_FILTERS,
    categoryId: initialCategorySlug || 'all',
  }));
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [inquirySelection, setInquirySelection] = useState<{
    productId?: string;
    productName?: string;
    requirements?: string;
  }>(() => ({
    productName: initialPreselectedProduct,
  }));

  const collectionRef = useRef<HTMLElement | null>(null);
  const inquiryRef = useRef<HTMLElement | null>(null);

  const materials = useMemo(() => getUniqueMaterialFilters(PUBLIC_CATALOG_PRODUCTS), []);
  const styles = useMemo(() => getUniqueStyleFilters(PUBLIC_CATALOG_PRODUCTS), []);

  const filteredProducts = useMemo(
    () => filterCatalogProducts(PUBLIC_CATALOG_PRODUCTS, filters),
    [filters]
  );

  const selectedCategoryObj = useMemo(
    () => CATALOG_CATEGORIES.find((c) => c.slug === filters.categoryId) || null,
    [filters.categoryId]
  );

  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToInquiry = (product?: PublicCatalogProduct | null, notes?: string) => {
    if (product || notes !== undefined) {
      setInquirySelection({
        productId: product?.productId,
        productName: product?.productName,
        requirements: notes || (product ? `Inquiry regarding ${product.productName}.` : ''),
      });
    }
    setTimeout(() => {
      inquiryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleCategorySelect = (slug: 'all' | CatalogCategorySlug) => {
    setFilters((prev) => ({
      ...prev,
      categoryId: slug,
      subProductType: 'all',
    }));
    scrollToCollection();
  };

  const hasActiveFilters =
    filters.searchQuery.trim() !== '' ||
    filters.categoryId !== 'all' ||
    filters.commercialType !== 'all' ||
    filters.material !== 'all' ||
    filters.styleTag !== 'all' ||
    filters.availabilityStatus !== 'all' ||
    filters.subProductType !== 'all';

  return (
    <div className="bg-white">
      {/* A. Editorial Catalog Hero */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                {CATALOG_IDENTITY.officialName} · SAMPLE CATALOG
              </p>
              <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] tracking-tight text-[#171717]">
                {CATALOG_IDENTITY.heroTitle}
              </h1>
              <p className="mt-4 font-display font-semibold text-lg text-[#171717]">
                {CATALOG_IDENTITY.heroSubtitle}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#444444] leading-relaxed max-w-xl">
                {CATALOG_IDENTITY.heroSupportingText}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCollection}
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInquiry(null)}
                  className="inline-flex items-center px-5 py-3.5 bg-white hover:bg-[#F2F1ED] text-[#171717] border border-[#171717] text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                >
                  Request Product Consultation
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3.5 bg-[#F2F1ED] hover:bg-[#EAEAEA] text-[#171717] border border-[#EAEAEA] text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F07824]" />
                  DALAPAN AI Assistant
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SketchToReality
                imageUrl={CATALOG_IMAGES.livingRoom}
                imageAlt="Architectural interior sketch transforming into curated living room sofa and lounge chair collection"
                sketchTheme="interior"
                stageLabels
                heightClass="h-[240px] sm:h-[320px] lg:h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* B. Eight Product Categories Navigation */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                CURATED INTERIOR CATEGORIES
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#171717]">
                EIGHT COLLECTION CATEGORIES
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#444444] max-w-md">
              {CATALOG_IDENTITY.positioning} Exclusively interior furnishings, lighting, and custom joinery.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {CATALOG_CATEGORIES.map((category) => {
              const isSelected = filters.categoryId === category.slug;
              return (
                <article
                  key={category.id}
                  className={`bg-white border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#F07824]'
                      : 'border-[#EAEAEA] hover:border-[#171717]'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleCategorySelect(category.slug)}
                      className="block w-full aspect-[4/3] bg-white border-b border-[#EAEAEA] overflow-hidden focus:outline-none"
                    >
                      <ResilientImage
                        src={category.imageUrl}
                        alt={category.imageAlt}
                        sketchTheme={category.sketchTheme}
                        compactFallback
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="p-3.5 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#F07824] tabular-nums">
                          {category.number}
                        </span>
                        <span className="text-[11px] font-medium text-[#777777] hidden sm:inline">
                          {category.subProductTypes.length} Types
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display font-bold text-sm sm:text-base text-[#171717] leading-snug">
                        {category.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#444444] leading-relaxed line-clamp-2 hidden sm:block">
                        {category.shortDescription}
                      </p>
                      <p className="mt-2 text-[11px] text-[#777777] line-clamp-2">
                        {category.subProductTypes.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 sm:p-5 pt-0">
                    <button
                      type="button"
                      onClick={() => handleCategorySelect(category.slug)}
                      className={`w-full py-2 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] border transition-colors flex items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#F07824] text-white border-[#F07824]'
                          : 'bg-white text-[#171717] border-[#EAEAEA] hover:border-[#171717]'
                      }`}
                    >
                      Explore Category
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Search, Multi-Facet Filtering & Commercial Classification */}
      <section ref={collectionRef} id="catalog-collection" className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          {/* Commercial Classification Filter Strip */}
          <div className="pb-6 border-b border-[#EAEAEA]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                Commercial Supply Classification
              </span>
              <span className="text-[11px] text-[#777777]">
                Sample Catalog Imagery · Pricing &amp; final dimensions confirmed via consultation
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, commercialType: 'all' }))}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider border transition-colors ${
                  filters.commercialType === 'all'
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-white text-[#444444] border-[#EAEAEA] hover:border-[#171717]'
                }`}
              >
                All Commercial Types
              </button>
              {COMMERCIAL_PRODUCT_TYPES.map((ctype) => {
                const active = filters.commercialType === ctype;
                return (
                  <button
                    key={ctype}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        commercialType: active ? 'all' : ctype,
                      }))
                    }
                    className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider border transition-colors ${
                      active
                        ? 'bg-[#F07824] text-white border-[#F07824]'
                        : 'bg-white text-[#444444] border-[#EAEAEA] hover:border-[#171717]'
                    }`}
                  >
                    {ctype}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Attribute Filters */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Search sofa, dining table, lighting, wardrobe..."
                aria-label="Search interior and furniture products"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-xs sm:text-sm text-[#171717] placeholder:text-[#777777]"
              />
            </div>

            <div>
              <select
                aria-label="Filter by category"
                value={filters.categoryId}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    categoryId: e.target.value as 'all' | CatalogCategorySlug,
                    subProductType: 'all',
                  }))
                }
                className="w-full px-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-xs sm:text-sm text-[#171717]"
              >
                <option value="all">Category: All (01–08)</option>
                {CATALOG_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.number} · {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                aria-label="Filter by material"
                value={filters.material}
                onChange={(e) => setFilters((prev) => ({ ...prev, material: e.target.value }))}
                className="w-full px-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-xs sm:text-sm text-[#171717]"
              >
                <option value="all">Material: All</option>
                {materials.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                aria-label="Filter by style"
                value={filters.styleTag}
                onChange={(e) => setFilters((prev) => ({ ...prev, styleTag: e.target.value }))}
                className="w-full px-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-xs sm:text-sm text-[#171717]"
              >
                <option value="all">Style: All</option>
                {styles.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                aria-label="Filter by availability status"
                value={filters.availabilityStatus}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    availabilityStatus: e.target.value as 'all' | ProductAvailabilityStatus,
                  }))
                }
                className="w-full px-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-xs sm:text-sm text-[#171717]"
              >
                <option value="all">Availability: All</option>
                {PRODUCT_AVAILABILITY_STATUSES.map((av) => (
                  <option key={av} value={av}>
                    {av}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sub-product chips when a specific category is active */}
          {selectedCategoryObj && (
            <div className="mt-4 pt-4 border-t border-[#EAEAEA] flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777777] mr-1 flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3 text-[#F07824]" />
                {selectedCategoryObj.name}:
              </span>
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, subProductType: 'all' }))}
                className={`px-2.5 py-1 text-[11px] font-medium border ${
                  filters.subProductType === 'all'
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-white text-[#444444] border-[#EAEAEA]'
                }`}
              >
                All Types
              </button>
              {selectedCategoryObj.subProductTypes.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, subProductType: sub }))}
                  className={`px-2.5 py-1 text-[11px] font-medium border ${
                    filters.subProductType === sub
                      ? 'bg-[#F07824] text-white border-[#F07824]'
                      : 'bg-white text-[#444444] border-[#EAEAEA] hover:border-[#171717]'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* Result Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#777777]">
            <div>
              Showing{' '}
              <span className="font-mono font-semibold text-[#171717] tabular-nums">
                {filteredProducts.length}
              </span>{' '}
              published interior &amp; furniture sample items
            </div>
            <div className="flex items-center gap-4">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_CATALOG_FILTERS)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#171717] hover:text-[#F07824]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Filters
                </button>
              )}
              <button
                type="button"
                onClick={() => setAssistantOpen(true)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#F07824] hover:text-[#D96514]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Need help picking? Ask DALAPAN AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Editorial Product Grid (Strict 2-col on mobile) */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#EAEAEA] bg-[#F2F1ED]/60 p-10 text-center">
              <p className="font-display font-bold text-lg text-[#171717]">
                No matching products in the current filter selection
              </p>
              <p className="mt-2 text-sm text-[#444444] max-w-lg mx-auto">
                Reset your filters to view all 8 interior &amp; furniture categories, or submit a
                bespoke furniture requirement using the consultation form below.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_CATALOG_FILTERS)}
                  className="px-5 py-2.5 bg-[#171717] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Reset All Filters
                </button>
                <button
                  type="button"
                  onClick={() => scrollToInquiry(null)}
                  className="px-5 py-2.5 bg-[#F07824] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Request Custom Furniture
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {filteredProducts.map((product) => {
                const isCustomPrimary =
                  product.commercialType === 'CUSTOM FURNITURE' ||
                  product.commercialType === 'DESIGN & INSTALLATION';
                return (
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
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </button>

                      <div className="p-3 sm:p-5">
                        <div className="text-[11px] font-medium text-[#777777] truncate">
                          <span className="text-[#F07824] font-semibold">{product.productType}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{product.commercialType}</span>
                        </div>
                        <h3 className="mt-1.5 font-display font-bold text-sm sm:text-base text-[#171717] leading-snug">
                          {product.productName}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#444444] leading-relaxed line-clamp-3">
                          {product.productDescription}
                        </p>
                        <div className="mt-3 pt-2.5 border-t border-[#EAEAEA]/80 text-[11px] text-[#777777]">
                          Status: <span className="text-[#171717] font-medium">{product.availabilityStatus}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 sm:p-5 pt-0 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('product-detail', product.slug)}
                        className="w-full py-2 px-3 border border-[#EAEAEA] hover:border-[#171717] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#171717] text-center transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToInquiry(product)}
                        className="w-full py-2 px-3 bg-[#F07824] hover:bg-[#D96514] text-white text-[11px] font-semibold uppercase tracking-[0.06em] text-center transition-colors"
                      >
                        {isCustomPrimary ? 'Request Customization' : 'Request Inquiry'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* E. Integrated Product & Custom Furniture Inquiry Section */}
      <section ref={inquiryRef} id="catalog-inquiry" className="bg-[#F2F1ED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <ProductInquiryForm
            initialProductId={inquirySelection.productId}
            initialProductName={inquirySelection.productName}
            initialRequirements={inquirySelection.requirements}
            headingTitle="PRODUCT & CUSTOMIZATION CONSULTATION"
            headingSubtitle="Submit product inquiries, custom room dimensions, or interior package requirements. Our team verifies pricing, materials, and lead times directly upon consultation."
          />
        </div>
      </section>

      <CatalogAiAssistant
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        onSelectProduct={(slug) => {
          setAssistantOpen(false);
          onNavigate('product-detail', slug);
        }}
        onPrepareInquiry={(product, summary) => {
          setAssistantOpen(false);
          scrollToInquiry(product, summary);
        }}
      />
    </div>
  );
};

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const product = findCatalogProductBySlug(slug) ?? PUBLIC_CATALOG_PRODUCTS[0];
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [draftSummary, setDraftSummary] = useState<string | undefined>(undefined);
  const detailInquiryRef = useRef<HTMLElement | null>(null);

  const images = product.productImages.length > 0 ? product.productImages : [CATALOG_IMAGES.livingRoom];
  const currentImage = images[activeImageIdx] || images[0];
  const relatedProducts = useMemo(() => getRelatedCatalogProducts(product, 4), [product]);

  const scrollToDetailInquiry = (summary?: string) => {
    if (summary) setDraftSummary(summary);
    setTimeout(() => {
      detailInquiryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="bg-white">
      {/* Main Product Showcase & 14 Required Fields */}
      <section className="border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#777777] hover:text-[#171717]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Interior &amp; Furniture Collection
            </button>
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F07824] hover:text-[#D96514]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask DALAPAN AI About This Piece
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Multi-Image Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="border border-[#EAEAEA] bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={currentImage}
                    alt={product.imageAlt}
                    sketchTheme={product.sketchTheme}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={`${product.productId}-img-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`aspect-[4/3] border overflow-hidden transition-colors ${
                        activeImageIdx === idx
                          ? 'border-[#F07824]'
                          : 'border-[#EAEAEA] hover:border-[#171717]'
                      }`}
                      aria-label={`View gallery image ${idx + 1}`}
                    >
                      <ResilientImage
                        src={imgUrl}
                        alt={`${product.productName} view ${idx + 1}`}
                        sketchTheme={product.sketchTheme}
                        compactFallback
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <p className="text-[11px] text-[#777777]">
                Sample catalog photography. Final finish samples and project drawings are verified
                prior to production or procurement.
              </p>
            </div>

            {/* Product Details & Honest Missing Information Treatment */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="text-xs font-medium text-[#777777]">
                  <span className="text-[#F07824] font-semibold uppercase tracking-wider">
                    {product.categoryName}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{product.productType}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="text-[#171717] font-semibold">{product.commercialType}</span>
                </div>
                <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#171717]">
                  {product.productName}
                </h1>
              </div>

              <p className="text-base text-[#444444] leading-relaxed">
                {product.productDescription}
              </p>

              {/* Structured Attribute Table */}
              <div className="border border-[#EAEAEA] divide-y divide-[#EAEAEA] text-sm">
                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Availability Status
                  </div>
                  <div className="col-span-2 font-semibold text-[#171717]">
                    {product.availabilityStatus}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Dimensions
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.dimensions || (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Materials
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.materials || (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Finishing Options
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.finishingOptions && product.finishingOptions.length > 0 ? (
                      product.finishingOptions.join(' · ')
                    ) : (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Color Options
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.colorOptions && product.colorOptions.length > 0 ? (
                      product.colorOptions.join(' · ')
                    ) : (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Specifications
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.specifications && product.specifications.length > 0 ? (
                      <ul className="space-y-1">
                        {product.specifications.map((spec) => (
                          <li key={spec} className="flex items-start gap-2 text-xs sm:text-sm">
                            <Check className="w-3.5 h-3.5 text-[#F07824] mt-0.5 shrink-0" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Customization
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    <div className="font-semibold">
                      {product.customizationAvailable
                        ? 'Available — Tailored Sizing & Finishing Supported'
                        : 'Standard Item Configuration'}
                    </div>
                    {product.customizationOptions && (
                      <p className="mt-1 text-xs text-[#444444]">
                        {product.customizationOptions}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 p-3.5 gap-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Datasheet
                  </div>
                  <div className="col-span-2 text-[#171717]">
                    {product.datasheetUrl ? (
                      <a
                        href={product.datasheetUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F07824] underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Download Technical Datasheet
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-[#777777]">
                        {CATALOG_IDENTITY.missingInfoLabel} (Provided upon formal consultation)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToDetailInquiry()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                >
                  {product.customizationAvailable
                    ? 'Request Inquiry / Customization'
                    : 'Request Product Inquiry'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center px-6 py-3.5 border border-[#EAEAEA] hover:border-[#171717] text-xs font-semibold uppercase tracking-[0.1em] text-[#171717]"
                >
                  Browse Full Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Interior & Furniture Items (Strict 2-col on mobile) */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-end justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                CURATED PAIRINGS
              </p>
              <h2 className="mt-1.5 font-display font-bold text-2xl text-[#171717]">
                RELATED INTERIOR &amp; FURNITURE ITEMS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="text-xs font-semibold uppercase tracking-wider text-[#171717] hover:text-[#F07824] inline-flex items-center gap-1.5"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((rel) => (
              <article
                key={rel.productId}
                className="border border-[#EAEAEA] hover:border-[#171717] bg-white transition-colors flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(0);
                      onNavigate('product-detail', rel.slug);
                    }}
                    className="block w-full aspect-[4/3] border-b border-[#EAEAEA] overflow-hidden"
                  >
                    <ResilientImage
                      src={rel.productImages[0]}
                      alt={rel.imageAlt}
                      sketchTheme={rel.sketchTheme}
                      compactFallback
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="p-3 sm:p-4">
                    <div className="text-[11px] text-[#777777] truncate">
                      {rel.categoryName}
                    </div>
                    <h3 className="mt-1 font-display font-bold text-sm text-[#171717] leading-snug">
                      {rel.productName}
                    </h3>
                  </div>
                </div>
                <div className="p-3 sm:p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(0);
                      onNavigate('product-detail', rel.slug);
                    }}
                    className="w-full py-2 px-3 border border-[#EAEAEA] hover:border-[#171717] text-[11px] font-semibold uppercase tracking-wider text-[#171717]"
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Product Inquiry Form */}
      <section ref={detailInquiryRef} id="detail-inquiry" className="bg-[#F2F1ED]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <ProductInquiryForm
            initialProductId={product.productId}
            initialProductName={product.productName}
            initialRequirements={
              draftSummary || `Requesting consultation and verified details for ${product.productName}.`
            }
            headingTitle={`INQUIRE ABOUT: ${product.productName.toUpperCase()}`}
          />
        </div>
      </section>

      <CatalogAiAssistant
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        onSelectProduct={(nextSlug) => {
          setAssistantOpen(false);
          setActiveImageIdx(0);
          onNavigate('product-detail', nextSlug);
        }}
        onPrepareInquiry={(item, summary) => {
          setAssistantOpen(false);
          if (item && item.slug !== product.slug) {
            onNavigate('product-detail', item.slug);
          } else {
            scrollToDetailInquiry(summary);
          }
        }}
      />
    </div>
  );
};
