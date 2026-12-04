import { CATALOG_CATEGORIES, PUBLIC_CATALOG_PRODUCTS } from '../data/catalogData';
import {
  CatalogAiMessage,
  CatalogCategorySlug,
  CommercialProductType,
  ProductAvailabilityStatus,
  ProductInquiryPayload,
  ProductInquiryPreviewResult,
  PublicCatalogProduct,
} from '../types/catalog';

export interface CatalogFilterState {
  searchQuery: string;
  categoryId: 'all' | CatalogCategorySlug;
  commercialType: 'all' | CommercialProductType;
  material: 'all' | string;
  styleTag: 'all' | string;
  availabilityStatus: 'all' | ProductAvailabilityStatus;
  subProductType: 'all' | string;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterState = {
  searchQuery: '',
  categoryId: 'all',
  commercialType: 'all',
  material: 'all',
  styleTag: 'all',
  availabilityStatus: 'all',
  subProductType: 'all',
};

export function filterCatalogProducts(
  products: PublicCatalogProduct[],
  filters: CatalogFilterState
): PublicCatalogProduct[] {
  const q = filters.searchQuery.trim().toLowerCase();

  return products.filter((item) => {
    if (filters.categoryId !== 'all' && item.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.commercialType !== 'all' && item.commercialType !== filters.commercialType) {
      return false;
    }
    if (filters.availabilityStatus !== 'all' && item.availabilityStatus !== filters.availabilityStatus) {
      return false;
    }
    if (filters.material !== 'all' && (item.materials || '') !== filters.material) {
      return false;
    }
    if (filters.styleTag !== 'all' && (item.styleTag || '') !== filters.styleTag) {
      return false;
    }
    if (
      filters.subProductType !== 'all' &&
      item.productType.toLowerCase() !== filters.subProductType.toLowerCase()
    ) {
      return false;
    }

    if (q) {
      const haystack = [
        item.productName,
        item.categoryName,
        item.productType,
        item.productDescription,
        item.materials || '',
        item.styleTag || '',
        item.commercialType,
        item.availabilityStatus,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(q)) {
        return false;
      }
    }

    return true;
  });
}

export function getUniqueMaterialFilters(products: PublicCatalogProduct[]): string[] {
  const set = new Set<string>();
  for (const item of products) {
    if (item.materials && item.materials.trim()) {
      set.add(item.materials.trim());
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function getUniqueStyleFilters(products: PublicCatalogProduct[]): string[] {
  const set = new Set<string>();
  for (const item of products) {
    if (item.styleTag && item.styleTag.trim()) {
      set.add(item.styleTag.trim());
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function findCatalogProductBySlug(slug: string): PublicCatalogProduct | undefined {
  return PUBLIC_CATALOG_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedCatalogProducts(
  product: PublicCatalogProduct,
  limit = 4
): PublicCatalogProduct[] {
  const sameCategory = PUBLIC_CATALOG_PRODUCTS.filter(
    (p) => p.productId !== product.productId && p.categoryId === product.categoryId
  );
  const complementary = PUBLIC_CATALOG_PRODUCTS.filter(
    (p) => p.productId !== product.productId && p.categoryId !== product.categoryId
  );
  return [...sameCategory, ...complementary].slice(0, limit);
}

export function validateProductInquiryPayload(
  payload: ProductInquiryPayload
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.customerName.trim() || payload.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email.trim() || !emailRegex.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanedPhone = payload.phone.replace(/[\s\-()+]/g, '');
  if (!cleanedPhone || cleanedPhone.length < 8 || !/^\d+$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid telephone or WhatsApp number.';
  }

  if (!payload.selectedProductId.trim() && !payload.selectedProductName.trim()) {
    errors.selectedProductId = 'Please select a catalog item or custom requirement.';
  }

  if (!payload.quantity.trim()) {
    errors.quantity = 'Please indicate estimated quantity or sets required.';
  }

  if (!payload.additionalRequirements.trim() || payload.additionalRequirements.trim().length < 10) {
    errors.additionalRequirements = 'Please add brief room/project notes (min. 10 characters).';
  }

  return errors;
}

export function prepareProductInquiryPreview(
  payload: ProductInquiryPayload
): ProductInquiryPreviewResult {
  const shortCode = Math.floor(1000 + Math.random() * 9000);
  return {
    referenceId: `PREVIEW-CAT-${shortCode}`,
    preparedAtIso: new Date().toISOString(),
    targetOsQueue: 'Product Inquiry & CRM Lead Queue (Future DALAPAN OS Gateway)',
    payload: {
      ...payload,
      customerName: payload.customerName.trim(),
      company: payload.company.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      quantity: payload.quantity.trim(),
      requiredDimensions: payload.requiredDimensions.trim(),
      materialFinishingPreference: payload.materialFinishingPreference.trim(),
      projectLocation: payload.projectLocation.trim(),
      additionalRequirements: payload.additionalRequirements.trim(),
    },
    prototypeNotice:
      'Validation complete. This inquiry summary is prepared as a local frontend preview and has not been saved or transmitted until public DALAPAN OS CRM API integration is activated.',
  };
}

export interface CatalogAiApiResponse {
  ok: true;
  reply: string;
  recommendedProductSlugs: string[];
  needsHumanEscalation: boolean;
  suggestedInquirySummary: string;
}

export interface CatalogAiApiError {
  ok: false;
  error: string;
}

export async function askCatalogAssistant(params: {
  question: string;
  history: Pick<CatalogAiMessage, 'role' | 'text'>[];
  products?: PublicCatalogProduct[];
}): Promise<CatalogAiApiResponse> {
  const catalogContext = (params.products ?? PUBLIC_CATALOG_PRODUCTS).map((item) => ({
    productId: item.productId,
    slug: item.slug,
    productName: item.productName,
    categoryId: item.categoryId,
    categoryName: item.categoryName,
    productType: item.productType,
    productDescription: item.productDescription,
    specifications: item.specifications,
    dimensions: item.dimensions,
    materials: item.materials,
    finishingOptions: item.finishingOptions,
    colorOptions: item.colorOptions,
    styleTag: item.styleTag,
    customizationAvailable: item.customizationAvailable,
    customizationOptions: item.customizationOptions,
    commercialType: item.commercialType,
    availabilityStatus: item.availabilityStatus,
  }));

  const categoriesContext = CATALOG_CATEGORIES.map((c) => ({
    number: c.number,
    slug: c.slug,
    name: c.name,
    shortDescription: c.shortDescription,
    subProductTypes: c.subProductTypes,
  }));

  const response = await fetch('/api/catalog/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question: params.question.trim(),
      history: params.history.slice(-8),
      categories: categoriesContext,
      products: catalogContext,
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | CatalogAiApiResponse
    | CatalogAiApiError
    | null;

  if (!response.ok || !data || !data.ok) {
    const message =
      (data && 'error' in data && data.error) ||
      'DALAPAN AI Catalog Assistant is temporarily unavailable. Please use the human consultation inquiry form.';
    throw new Error(message);
  }

  return data;
}
