export type BusinessArea =
  | 'Civil & Construction'
  | 'MEP Solutions'
  | 'Interior & Fit-out'
  | 'Custom Furniture'
  | 'Building Materials';

export type NavModuleId =
  | 'command-center'
  | 'business-profile'
  | 'business-development'
  | 'project-management'
  | 'engineering-estimation'
  | 'procurement'
  | 'inventory-logistics'
  | 'site-operations'
  | 'quality-hse'
  | 'finance-cost-control'
  | 'document-management'
  | 'business-intelligence'
  | 'system-settings';

export interface NavModuleDefinition {
  id: NavModuleId;
  label: string;
  shortLabel: string;
  section: 'Fondasi Aktif (Build 01)' | 'Operasional Proyek' | 'Kendali & Analitik' | 'Sistem';
  status: 'ACTIVE' | 'PLANNED';
  targetBuild: string;
  description: string;
  plannedCollections: string[];
}

export interface UserProfileRecord {
  id: string;
  uid: string;
  ownerUid: string;
  email: string;
  displayName: string;
  role: 'OWNER';
  status: 'ACTIVE' | 'SUSPENDED';
  companyRef: string;
  timezone: 'Asia/Jakarta';
  currency: 'IDR';
  dateFormat: 'DD/MM/YYYY';
  lastLoginAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CompanyProfileRecord {
  id: string;
  ownerUid: string;
  companyName: string;
  businessIdentity: string;
  businessAreas: BusinessArea[];
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  whatsapp: string;
  businessEmail: string;
  website: string;
  description: string;
  nibNumber: string;
  aktaPendirian: string;
  kbliCodes: string;
  npwp: string;
  pkpStatus: 'BELUM_DIATUR' | 'NON_PKP' | 'PKP';
  logoUrl: string;
  timezone: 'Asia/Jakarta';
  currency: 'IDR';
  dateFormat: 'DD/MM/YYYY';
  status: 'ACTIVE' | 'DRAFT';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AuditActionType =
  | 'LOGIN'
  | 'LOGOUT'
  | 'OWNER_INITIALIZED'
  | 'COMPANY_PROFILE_UPDATED'
  | 'SYSTEM_CONFIG_UPDATED'
  | 'USER_AUTHORIZATION_UPDATED';

export type AuditResourceType = 'auth' | 'users' | 'company' | 'system_settings';

export interface AuditLogRecord {
  id: string;
  actorId: string;
  actorEmail: string;
  action: AuditActionType;
  resourceType: AuditResourceType;
  resourceId: string;
  status: 'RECORDED';
  metadataSummary: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CommandCenterMetrics {
  businessOverview: {
    activeProjects: number;
    totalContractValue: number;
    totalProjectBudget: number;
    totalActualExpenditure: number;
    estimatedGrossProfit: number;
    outstandingReceivables: number;
  };
  projectPortfolio: {
    active: number;
    planning: number;
    inProgress: number;
    completed: number;
    onHold: number;
  };
  financialOverview: {
    availableCashBalance: number;
    projectExpenses: number;
    accountsReceivable: number;
    accountsPayable: number;
    budgetAmount: number;
    actualAmount: number;
  };
  operationalAlerts: {
    projectDelays: number;
    budgetOverruns: number;
    pendingProcurement: number;
    outstandingInvoices: number;
    qualityHseAlerts: number;
  };
  ownerApprovals: {
    pendingBudgetApprovals: number;
    purchaseRequestApprovals: number;
    purchaseOrderApprovals: number;
    importantDecisions: number;
  };
  lastSyncedAt: Date | null;
}

export interface CollectionBlueprintSummary {
  name: string;
  path: string;
  description: string;
  buildPhase: string;
  functionalInBuild01: boolean;
}
