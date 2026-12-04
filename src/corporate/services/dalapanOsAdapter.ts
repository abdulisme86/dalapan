import {
  AdapterPreviewResult,
  CorporateInquiryForm,
  ProjectSampleItem,
} from '../types/corporate';

/**
 * DALAPAN OS INTEGRATION READINESS ADAPTER
 *
 * Logical boundary between the public CV Dalapan Persada corporate website
 * and the private DALAPAN OS internal operating system.
 *
 * IMPORTANT:
 * - No direct Firestore or privileged backend calls are made from public forms here.
 * - API endpoints are intentionally left as future placeholders until backend
 *   public-gateway routes are explicitly approved and implemented.
 * - Submitted forms perform strict client-side validation and produce an honest
 *   local preview summary without pretending data has been stored or transmitted.
 */

export interface DalapanOsIntegrationContract {
  id: string;
  websiteFeature: string;
  targetOsDomain: string;
  targetCollectionPlaceholder: string;
  plannedApiEndpointPlaceholder: string;
  status: 'FRONTEND_CONTRACT_READY';
}

export const DALAPAN_OS_INTEGRATION_CONTRACTS: DalapanOsIntegrationContract[] = [
  {
    id: 'contact-crm',
    websiteFeature: 'Contact Form',
    targetOsDomain: 'CRM Lead',
    targetCollectionPlaceholder: 'leads',
    plannedApiEndpointPlaceholder: 'Future Secure Backend Gateway (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'quotation-bd',
    websiteFeature: 'Request a Quotation',
    targetOsDomain: 'Business Development',
    targetCollectionPlaceholder: 'leads / quotations',
    plannedApiEndpointPlaceholder: 'Future Secure Backend Gateway (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'product-inquiry',
    websiteFeature: 'Interior & Furniture Inquiry',
    targetOsDomain: 'Product Inquiry & CRM Queue',
    targetCollectionPlaceholder: 'leads / catalog_products (PUBLISHED only)',
    plannedApiEndpointPlaceholder: 'Future Secure Backend Gateway (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'catalog-publishing',
    websiteFeature: 'DALAPAN Interior & Furniture Collection',
    targetOsDomain: 'Controlled Catalog Publishing',
    targetCollectionPlaceholder: 'catalog_products (DRAFT → REVIEW → APPROVED → PUBLISHED)',
    plannedApiEndpointPlaceholder: 'Future Secure Read-Only Feed (Strips Pricing & Suppliers)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'project-portfolio',
    websiteFeature: 'Project Portfolio',
    targetOsDomain: 'Approved Project Records',
    targetCollectionPlaceholder: 'projects (publicly approved projection)',
    plannedApiEndpointPlaceholder: 'Future Secure Read-Only Feed (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'customer-portal',
    websiteFeature: 'Customer Portal',
    targetOsDomain: 'Future Customer Access',
    targetCollectionPlaceholder: 'customers / projects',
    plannedApiEndpointPlaceholder: 'Future Authenticated Customer Gateway (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
  {
    id: 'service-request',
    websiteFeature: 'Service Request',
    targetOsDomain: 'Future Service Management',
    targetCollectionPlaceholder: 'site_reports / inspections',
    plannedApiEndpointPlaceholder: 'Future Authenticated Service Gateway (Placeholder)',
    status: 'FRONTEND_CONTRACT_READY',
  },
];

export function validateCorporateInquiryForm(form: CorporateInquiryForm): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  const cleanedPhone = form.phone.replace(/[\s\-()+]/g, '');
  if (!cleanedPhone || cleanedPhone.length < 8 || !/^\d+$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid contact telephone or mobile number.';
  }

  if (!form.projectCategory.trim()) {
    errors.projectCategory = 'Please select a project or solution category.';
  }

  if (form.mode === 'quotation' && !form.projectLocation.trim()) {
    errors.projectLocation = 'Please indicate the project city or site region.';
  }

  if (!form.projectDescription.trim() || form.projectDescription.trim().length < 15) {
    errors.projectDescription = 'Please provide at least a brief 15-character scope summary.';
  }

  return errors;
}

export function prepareInquiryPreviewSubmission(
  form: CorporateInquiryForm
): AdapterPreviewResult {
  const targetOsModule = form.relatedProductName
    ? 'Product & Sales Database (Future DALAPAN OS Inquiry Queue)'
    : form.mode === 'quotation'
      ? 'Business Development (Future DALAPAN OS Quotation Pipeline)'
      : 'CRM Lead (Future DALAPAN OS Lead Intake)';

  const prefix = form.mode === 'quotation' ? 'PREVIEW-RFQ' : 'PREVIEW-INQ';
  const shortCode = Math.floor(1000 + Math.random() * 9000);

  return {
    submitted: true,
    referencePreviewId: `${prefix}-${shortCode}`,
    targetOsModule,
    preparedAtIso: new Date().toISOString(),
    payloadSummary: {
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      projectLocation: form.projectLocation.trim(),
      projectDescription: form.projectDescription.trim(),
      optionalBudget: form.optionalBudget.trim(),
    },
    integrationNote:
      'Frontend prototype validation passed. No record has been saved or transmitted because public backend API integration with DALAPAN OS is scheduled for a subsequent integration phase.',
  };
}

/**
 * Placeholder adapter signature for reading publicly approved projects once a
 * read-only public endpoint is introduced in DALAPAN OS.
 */
export function getApprovedProjectRecordsPlaceholder(
  sampleProjects: ProjectSampleItem[]
): { source: 'SAMPLE_PROTOTYPE_DATA'; items: ProjectSampleItem[] } {
  return {
    source: 'SAMPLE_PROTOTYPE_DATA',
    items: sampleProjects,
  };
}
