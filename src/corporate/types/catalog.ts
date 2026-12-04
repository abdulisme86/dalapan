import { SketchTheme } from './corporate';

export type CatalogCategorySlug =
  | 'living-room'
  | 'dining-room'
  | 'bedroom'
  | 'office-workspace'
  | 'kitchen-storage'
  | 'lighting-accessories'
  | 'interior-furnishing'
  | 'custom-built-in';

export type CommercialProductType =
  | 'READY PRODUCTS'
  | 'MADE TO ORDER'
  | 'CUSTOM FURNITURE'
  | 'PROJECT-BASED SUPPLY'
  | 'DESIGN & INSTALLATION';

export type ProductAvailabilityStatus =
  | 'Ready Stock'
  | 'Available on Order'
  | 'Made to Order'
  | 'Custom Order'
  | 'Project-Based Supply'
  | 'Availability on Request';

export type ProductPublicationStatus =
  | 'DRAFT'
  | 'REVIEW'
  | 'APPROVED'
  | 'PUBLISHED'
  | 'ARCHIVED';

export interface CatalogCategory {
  id: string;
  number: string;
  slug: CatalogCategorySlug;
  name: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  sketchTheme: SketchTheme;
  subProductTypes: string[];
}

/**
 * Full internal record structure mirroring DALAPAN OS Product Management.
 * Internal fields (sellingPriceInternal, supplierReferenceInternal) must NEVER
 * be serialized into public catalog projections.
 */
export interface InternalCatalogProductRecord {
  productId: string;
  slug: string;
  productName: string;
  categoryId: CatalogCategorySlug;
  productType: string;
  productDescription: string;
  productImages: string[];
  imageAlt: string;
  sketchTheme: SketchTheme;
  specifications: string[] | null;
  dimensions: string | null;
  materials: string | null;
  finishingOptions: string[] | null;
  colorOptions: string[] | null;
  styleTag: string | null;
  customizationAvailable: boolean;
  customizationOptions: string | null;
  commercialType: CommercialProductType;
  availabilityStatus: ProductAvailabilityStatus;
  datasheetUrl: string | null;
  publicationStatus: ProductPublicationStatus;
  sellingPriceInternal: number | null;
  supplierReferenceInternal: string | null;
  createdDate: string;
  updatedDate: string;
  isSampleData: true;
}

/**
 * Public-safe catalog representation: strictly excludes internal costs,
 * supplier references, and unpublished drafts.
 */
export interface PublicCatalogProduct {
  productId: string;
  slug: string;
  productName: string;
  categoryId: CatalogCategorySlug;
  categoryName: string;
  productType: string;
  productDescription: string;
  productImages: string[];
  imageAlt: string;
  sketchTheme: SketchTheme;
  specifications: string[] | null;
  dimensions: string | null;
  materials: string | null;
  finishingOptions: string[] | null;
  colorOptions: string[] | null;
  styleTag: string | null;
  customizationAvailable: boolean;
  customizationOptions: string | null;
  commercialType: CommercialProductType;
  availabilityStatus: ProductAvailabilityStatus;
  datasheetUrl: string | null;
  isSampleData: true;
}

export interface ProductInquiryPayload {
  customerName: string;
  company: string;
  email: string;
  phone: string;
  selectedProductId: string;
  selectedProductName: string;
  quantity: string;
  requiredDimensions: string;
  materialFinishingPreference: string;
  projectLocation: string;
  additionalRequirements: string;
  attachmentName?: string;
  attachmentSizeBytes?: number;
}

export interface ProductInquiryPreviewResult {
  referenceId: string;
  preparedAtIso: string;
  targetOsQueue: string;
  payload: ProductInquiryPayload;
  prototypeNotice: string;
}

export interface CatalogAiMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendedProductSlugs?: string[];
  needsHumanEscalation?: boolean;
  suggestedInquirySummary?: string;
  isError?: boolean;
}
