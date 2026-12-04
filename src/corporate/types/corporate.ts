export type CorporatePageId =
  | 'home'
  | 'about'
  | 'solutions'
  | 'solution-detail'
  | 'products'
  | 'product-detail'
  | 'projects'
  | 'project-detail'
  | 'resources'
  | 'resource-detail'
  | 'contact'
  | 'quotation';

export type SolutionSlug =
  | 'civil-construction'
  | 'mep'
  | 'interior-fit-out'
  | 'custom-furniture'
  | 'building-materials';

export type SketchTheme =
  | 'commercial'
  | 'civil'
  | 'mep'
  | 'interior'
  | 'furniture'
  | 'materials'
  | 'about'
  | 'projects'
  | 'resources'
  | 'contact';

export interface SolutionCategory {
  id: string;
  number: string;
  slug: SolutionSlug;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  sketchTheme: SketchTheme;
  imageUrl: string;
  imageAlt: string;
  scopeOfServices: string[];
  capabilities: string[];
  typicalApplications: string[];
  relatedProductIds: string[];
}


export type ProjectCategory =
  | 'All'
  | 'Civil & Construction'
  | 'MEP Engineering'
  | 'Interior & Fit-Out'
  | 'Custom Furniture'
  | 'Industrial & Logistics';

export interface ProjectSampleItem {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  locationPlaceholder: string;
  shortDescription: string;
  overview: string;
  scopeSummary: string[];
  solutionTags: string[];
  imageUrl: string;
  imageAlt: string;
  sketchTheme: SketchTheme;
  isSampleData: true;
}

export type ResourceCategory =
  | 'All'
  | 'Articles'
  | 'Technical Guides'
  | 'Engineering Knowledge'
  | 'Building Solutions'
  | 'Company Updates';

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ResourceCategory, 'All'>;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  imageUrl: string;
  imageAlt: string;
  sketchTheme: SketchTheme;
  isSampleData: true;
}

export type InquiryMode = 'contact' | 'quotation';

export interface CorporateInquiryForm {
  mode: InquiryMode;
  name: string;
  company: string;
  email: string;
  phone: string;
  projectCategory: string;
  projectLocation: string;
  projectDescription: string;
  optionalBudget: string;
  relatedProductName?: string;
  attachmentName?: string;
  attachmentSizeBytes?: number;
}

export interface AdapterPreviewResult {
  submitted: true;
  referencePreviewId: string;
  targetOsModule: string;
  preparedAtIso: string;
  payloadSummary: CorporateInquiryForm;
  integrationNote: string;
}
