import { BusinessArea, CompanyProfileRecord } from '../types/dalapan';

/**
 * Synchronized validation constants matching firebase-blueprint.json & firestore.rules
 */
export const BLUEPRINT_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  ID_MAX: 128,
  COMPANY_NAME_MAX: 140,
  BUSINESS_IDENTITY_MAX: 140,
  BUSINESS_AREAS_MAX: 5,
  ADDRESS_MAX: 400,
  CITY_MAX: 100,
  PROVINCE_MAX: 100,
  POSTAL_CODE_MAX: 20,
  PHONE_MAX: 40,
  WHATSAPP_MAX: 40,
  EMAIL_MAX: 160,
  WEBSITE_MAX: 200,
  DESCRIPTION_MAX: 2000,
  NIB_MAX: 64,
  AKTA_MAX: 120,
  KBLI_MAX: 200,
  NPWP_MAX: 40,
  LOGO_URL_MAX: 500,
  DISPLAY_NAME_MAX: 120,
  METADATA_SUMMARY_MAX: 500,
} as const;

export const ALLOWED_BUSINESS_AREAS: BusinessArea[] = [
  'Civil & Construction',
  'MEP Solutions',
  'Interior & Fit-out',
  'Custom Furniture',
  'Building Materials',
];

export const BUSINESS_AREA_LABELS: Record<BusinessArea, string> = {
  'Civil & Construction': 'Sipil & Konstruksi',
  'MEP Solutions': 'Mekanikal, Elektrikal & Plumbing (MEP)',
  'Interior & Fit-out': 'Interior & Fit-out',
  'Custom Furniture': 'Furniture Custom',
  'Building Materials': 'Bahan Bangunan & Pengadaan',
};

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function validateCompanyProfileInput(
  draft: CompanyProfileRecord
): { valid: boolean; errors: string[]; sanitized: CompanyProfileRecord } {
  const errors: string[] = [];

  const sanitized: CompanyProfileRecord = {
    ...draft,
    companyName: sanitizeText(draft.companyName, BLUEPRINT_LIMITS.COMPANY_NAME_MAX),
    businessIdentity: sanitizeText(draft.businessIdentity, BLUEPRINT_LIMITS.BUSINESS_IDENTITY_MAX),
    businessAreas: draft.businessAreas
      .filter((a) => ALLOWED_BUSINESS_AREAS.includes(a))
      .slice(0, BLUEPRINT_LIMITS.BUSINESS_AREAS_MAX),
    address: sanitizeText(draft.address, BLUEPRINT_LIMITS.ADDRESS_MAX),
    city: sanitizeText(draft.city, BLUEPRINT_LIMITS.CITY_MAX),
    province: sanitizeText(draft.province, BLUEPRINT_LIMITS.PROVINCE_MAX),
    postalCode: sanitizeText(draft.postalCode, BLUEPRINT_LIMITS.POSTAL_CODE_MAX),
    phone: sanitizeText(draft.phone, BLUEPRINT_LIMITS.PHONE_MAX),
    whatsapp: sanitizeText(draft.whatsapp, BLUEPRINT_LIMITS.WHATSAPP_MAX),
    businessEmail: sanitizeText(draft.businessEmail, BLUEPRINT_LIMITS.EMAIL_MAX),
    website: sanitizeText(draft.website, BLUEPRINT_LIMITS.WEBSITE_MAX),
    description: sanitizeText(draft.description, BLUEPRINT_LIMITS.DESCRIPTION_MAX),
    nibNumber: sanitizeText(draft.nibNumber, BLUEPRINT_LIMITS.NIB_MAX),
    aktaPendirian: sanitizeText(draft.aktaPendirian, BLUEPRINT_LIMITS.AKTA_MAX),
    kbliCodes: sanitizeText(draft.kbliCodes, BLUEPRINT_LIMITS.KBLI_MAX),
    npwp: sanitizeText(draft.npwp, BLUEPRINT_LIMITS.NPWP_MAX),
    logoUrl: sanitizeText(draft.logoUrl, BLUEPRINT_LIMITS.LOGO_URL_MAX),
    timezone: 'Asia/Jakarta',
    currency: 'IDR',
    dateFormat: 'DD/MM/YYYY',
  };

  if (!sanitized.companyName) {
    errors.push('Nama perusahaan wajib diisi.');
  }
  if (!sanitized.businessIdentity) {
    errors.push('Identitas bisnis wajib diisi.');
  }
  if (sanitized.businessAreas.length === 0) {
    errors.push('Pilih minimal 1 bidang usaha perusahaan.');
  }
  if (
    sanitized.businessEmail &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sanitized.businessEmail)
  ) {
    errors.push('Format email bisnis tidak valid.');
  }
  if (sanitized.website) {
    try {
      const parsed = new URL(sanitized.website);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        errors.push('Website harus diawali https:// atau http://.');
      }
    } catch {
      errors.push('Format URL website tidak valid.');
    }
  }
  if (sanitized.logoUrl && !sanitized.logoUrl.startsWith('/assets/')) {
    try {
      const parsed = new URL(sanitized.logoUrl);
      if (parsed.protocol !== 'https:') {
        errors.push('URL logo eksternal wajib menggunakan protokol https://.');
      }
    } catch {
      errors.push('Format URL logo tidak valid.');
    }
  }

  return { valid: errors.length === 0, errors, sanitized };
}
