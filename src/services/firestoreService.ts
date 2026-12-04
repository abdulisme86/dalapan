import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import { toDateSafe } from '../lib/formatters';
import { ALLOWED_BUSINESS_AREAS } from '../lib/validation';
import {
  AuditActionType,
  AuditLogRecord,
  AuditResourceType,
  CommandCenterMetrics,
  CompanyProfileRecord,
  UserProfileRecord,
} from '../types/dalapan';

export const MASTER_COMPANY_ID = 'cv_dalapan_persada';

function createSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function createEmptyCompanyDraft(ownerUid: string): CompanyProfileRecord {
  return {
    id: MASTER_COMPANY_ID,
    ownerUid,
    companyName: 'CV Dalapan Persada',
    businessIdentity: 'Total Building Solutions',
    businessAreas: [...ALLOWED_BUSINESS_AREAS],
    address: '',
    city: '',
    province: '',
    postalCode: '',
    phone: '',
    whatsapp: '',
    businessEmail: '',
    website: '',
    description: '',
    nibNumber: '',
    aktaPendirian: '',
    kbliCodes: '',
    npwp: '',
    pkpStatus: 'BELUM_DIATUR',
    logoUrl: '',
    timezone: 'Asia/Jakarta',
    currency: 'IDR',
    dateFormat: 'DD/MM/YYYY',
    status: 'DRAFT',
  };
}

export async function recordAuditLog(params: {
  actorUid: string;
  actorEmail: string;
  action: AuditActionType;
  resourceType: AuditResourceType;
  resourceId: string;
  metadataSummary: string;
}): Promise<void> {
  const logId = createSafeId('audit');
  const docPath = `audit_logs/${logId}`;
  try {
    await setDoc(doc(db, 'audit_logs', logId), {
      id: logId,
      actorId: params.actorUid,
      actorEmail: params.actorEmail,
      action: params.action,
      resourceType: params.resourceType,
      resourceId: params.resourceId,
      status: 'RECORDED',
      metadataSummary: params.metadataSummary.slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function initializeOrSyncOwnerProfile(user: User): Promise<UserProfileRecord> {
  const userPath = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      const payload = {
        id: user.uid,
        uid: user.uid,
        ownerUid: user.uid,
        email: user.email || '',
        displayName: (user.displayName || 'Owner CV Dalapan Persada').slice(0, 120),
        role: 'OWNER' as const,
        status: 'ACTIVE' as const,
        companyRef: MASTER_COMPANY_ID,
        timezone: 'Asia/Jakarta' as const,
        currency: 'IDR' as const,
        dateFormat: 'DD/MM/YYYY' as const,
        lastLoginAt: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);

      await recordAuditLog({
        actorUid: user.uid,
        actorEmail: user.email || '',
        action: 'OWNER_INITIALIZED',
        resourceType: 'users',
        resourceId: user.uid,
        metadataSummary: `Inisialisasi akun Owner resmi (${user.email}) pada DALAPAN OS.`,
      });

      const createdSnap = await getDoc(ref);
      return createdSnap.data() as UserProfileRecord;
    }

    await updateDoc(ref, {
      lastLoginAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await recordAuditLog({
      actorUid: user.uid,
      actorEmail: user.email || '',
      action: 'LOGIN',
      resourceType: 'auth',
      resourceId: user.uid,
      metadataSummary: `Sesi login Owner terverifikasi (${user.email}).`,
    });

    const refreshed = await getDoc(ref);
    return refreshed.data() as UserProfileRecord;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function ensureMasterCompanyRecord(ownerUid: string): Promise<CompanyProfileRecord> {
  const path = `company/${MASTER_COMPANY_ID}`;
  try {
    const ref = doc(db, 'company', MASTER_COMPANY_ID);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const draft = createEmptyCompanyDraft(ownerUid);
      await setDoc(ref, {
        ...draft,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const created = await getDoc(ref);
      return created.data() as CompanyProfileRecord;
    }
    return snap.data() as CompanyProfileRecord;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeCompanyProfile(
  ownerUid: string,
  onData: (company: CompanyProfileRecord) => void,
  onError: (err: Error) => void
): () => void {
  const path = `company/${MASTER_COMPANY_ID}`;
  const ref = doc(db, 'company', MASTER_COMPANY_ID);
  return onSnapshot(
    ref,
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data() as CompanyProfileRecord);
      } else {
        onData(createEmptyCompanyDraft(ownerUid));
      }
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveCompanyProfileToFirestore(params: {
  ownerUid: string;
  actorEmail: string;
  profile: CompanyProfileRecord;
}): Promise<void> {
  const path = `company/${MASTER_COMPANY_ID}`;
  try {
    const ref = doc(db, 'company', MASTER_COMPANY_ID);
    const snap = await getDoc(ref);
    const { profile } = params;

    if (!snap.exists()) {
      await setDoc(ref, {
        id: MASTER_COMPANY_ID,
        ownerUid: params.ownerUid,
        companyName: profile.companyName,
        businessIdentity: profile.businessIdentity,
        businessAreas: profile.businessAreas,
        address: profile.address,
        city: profile.city,
        province: profile.province,
        postalCode: profile.postalCode,
        phone: profile.phone,
        whatsapp: profile.whatsapp,
        businessEmail: profile.businessEmail,
        website: profile.website,
        description: profile.description,
        nibNumber: profile.nibNumber,
        aktaPendirian: profile.aktaPendirian,
        kbliCodes: profile.kbliCodes,
        npwp: profile.npwp,
        pkpStatus: profile.pkpStatus,
        logoUrl: profile.logoUrl,
        timezone: 'Asia/Jakarta',
        currency: 'IDR',
        dateFormat: 'DD/MM/YYYY',
        status: 'ACTIVE',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        companyName: profile.companyName,
        businessIdentity: profile.businessIdentity,
        businessAreas: profile.businessAreas,
        address: profile.address,
        city: profile.city,
        province: profile.province,
        postalCode: profile.postalCode,
        phone: profile.phone,
        whatsapp: profile.whatsapp,
        businessEmail: profile.businessEmail,
        website: profile.website,
        description: profile.description,
        nibNumber: profile.nibNumber,
        aktaPendirian: profile.aktaPendirian,
        kbliCodes: profile.kbliCodes,
        npwp: profile.npwp,
        pkpStatus: profile.pkpStatus,
        logoUrl: profile.logoUrl,
        status: 'ACTIVE',
        updatedAt: serverTimestamp(),
      });
    }

    await recordAuditLog({
      actorUid: params.ownerUid,
      actorEmail: params.actorEmail,
      action: 'COMPANY_PROFILE_UPDATED',
      resourceType: 'company',
      resourceId: MASTER_COMPANY_ID,
      metadataSummary: `Pembaruan profil usaha ${profile.companyName} (status PKP: ${profile.pkpStatus}).`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveSystemSettingsToFirestore(params: {
  ownerUid: string;
  actorEmail: string;
  displayName: string;
  timezone: 'Asia/Jakarta';
  currency: 'IDR';
  dateFormat: 'DD/MM/YYYY';
}): Promise<void> {
  const userPath = `users/${params.ownerUid}`;
  const companyPath = `company/${MASTER_COMPANY_ID}`;
  try {
    await updateDoc(doc(db, 'users', params.ownerUid), {
      displayName: params.displayName.trim().slice(0, 120),
      timezone: params.timezone,
      currency: params.currency,
      dateFormat: params.dateFormat,
      status: 'ACTIVE',
      updatedAt: serverTimestamp(),
    });

    const compSnap = await getDoc(doc(db, 'company', MASTER_COMPANY_ID));
    if (compSnap.exists()) {
      await updateDoc(doc(db, 'company', MASTER_COMPANY_ID), {
        timezone: params.timezone,
        currency: params.currency,
        dateFormat: params.dateFormat,
        updatedAt: serverTimestamp(),
      });
    }

    await recordAuditLog({
      actorUid: params.ownerUid,
      actorEmail: params.actorEmail,
      action: 'SYSTEM_CONFIG_UPDATED',
      resourceType: 'system_settings',
      resourceId: MASTER_COMPANY_ID,
      metadataSummary: `Konfigurasi sistem disimpan (${params.timezone}, ${params.currency}, ${params.dateFormat}).`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${userPath} & ${companyPath}`);
  }
}

export async function updateOwnerAuthorizationStatus(params: {
  actorUid: string;
  actorEmail: string;
  targetUser: UserProfileRecord;
  nextDisplayName: string;
  nextStatus: 'ACTIVE' | 'SUSPENDED';
}): Promise<void> {
  const path = `users/${params.targetUser.id}`;
  try {
    await updateDoc(doc(db, 'users', params.targetUser.id), {
      displayName: params.nextDisplayName.trim().slice(0, 120),
      timezone: params.targetUser.timezone,
      currency: params.targetUser.currency,
      dateFormat: params.targetUser.dateFormat,
      status: params.nextStatus,
      updatedAt: serverTimestamp(),
    });

    await recordAuditLog({
      actorUid: params.actorUid,
      actorEmail: params.actorEmail,
      action: 'USER_AUTHORIZATION_UPDATED',
      resourceType: 'users',
      resourceId: params.targetUser.id,
      metadataSummary: `Otorisasi akun ${params.targetUser.email} diperbarui menjadi status ${params.nextStatus}.`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeAuthorizedUsers(
  ownerUid: string,
  onData: (users: UserProfileRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const q = query(collection(db, 'users'), where('ownerUid', '==', ownerUid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as UserProfileRecord);
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'users');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAuditLogs(
  actorUid: string,
  onData: (logs: AuditLogRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const q = query(
    collection(db, 'audit_logs'),
    where('actorId', '==', actorUid),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as AuditLogRecord)
        .sort((a, b) => {
          const da = toDateSafe(a.createdAt)?.getTime() ?? 0;
          const dbTime = toDateSafe(b.createdAt)?.getTime() ?? 0;
          return dbTime - da;
        });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'audit_logs');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function fetchCommandCenterMetrics(ownerUid: string): Promise<CommandCenterMetrics> {
  const queryOwned = async (colName: string) => {
    try {
      const snap = await getDocs(query(collection(db, colName), where('ownerUid', '==', ownerUid)));
      return snap.docs.map((d) => d.data() as Record<string, unknown>);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colName);
    }
  };

  const [projects, budgets, prs, pos, invoices, transactions, inspections, approvals] =
    await Promise.all([
      queryOwned('projects'),
      queryOwned('project_budgets'),
      queryOwned('purchase_requests'),
      queryOwned('purchase_orders'),
      queryOwned('invoices'),
      queryOwned('transactions'),
      queryOwned('inspections'),
      queryOwned('approvals'),
    ]);

  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

  const activeProjectsList = projects.filter(
    (p) => p.status === 'PLANNING' || p.status === 'IN_PROGRESS' || p.status === 'DELAYED'
  );
  const totalContractValue = projects.reduce((s, p) => s + num(p.contractValue), 0);
  const totalProjectBudget =
    budgets.length > 0
      ? budgets.reduce((s, b) => s + num(b.plannedBudget), 0)
      : projects.reduce((s, p) => s + num(p.budgetAmount), 0);
  const totalActualExpenditure =
    budgets.length > 0
      ? budgets.reduce((s, b) => s + num(b.actualCost), 0)
      : projects.reduce((s, p) => s + num(p.actualCost), 0);

  const receivables = invoices
    .filter((i) => i.direction === 'RECEIVABLE' && i.status !== 'PAID')
    .reduce((s, i) => s + num(i.amount), 0);
  const payables = invoices
    .filter((i) => i.direction === 'PAYABLE' && i.status !== 'PAID')
    .reduce((s, i) => s + num(i.amount), 0);

  const inflow = transactions
    .filter((t) => t.type === 'INFLOW' && t.status === 'POSTED')
    .reduce((s, t) => s + num(t.amount), 0);
  const outflow = transactions
    .filter((t) => t.type === 'OUTFLOW' && t.status === 'POSTED')
    .reduce((s, t) => s + num(t.amount), 0);

  return {
    businessOverview: {
      activeProjects: activeProjectsList.length,
      totalContractValue,
      totalProjectBudget,
      totalActualExpenditure,
      estimatedGrossProfit: totalContractValue - totalActualExpenditure,
      outstandingReceivables: receivables,
    },
    projectPortfolio: {
      active: activeProjectsList.length,
      planning: projects.filter((p) => p.status === 'PLANNING').length,
      inProgress: projects.filter((p) => p.status === 'IN_PROGRESS').length,
      completed: projects.filter((p) => p.status === 'COMPLETED').length,
      onHold: projects.filter((p) => p.status === 'ON_HOLD').length,
    },
    financialOverview: {
      availableCashBalance: inflow - outflow,
      projectExpenses: totalActualExpenditure,
      accountsReceivable: receivables,
      accountsPayable: payables,
      budgetAmount: totalProjectBudget,
      actualAmount: totalActualExpenditure,
    },
    operationalAlerts: {
      projectDelays: projects.filter((p) => p.status === 'DELAYED').length,
      budgetOverruns: budgets.filter((b) => b.status === 'OVERRUN').length,
      pendingProcurement:
        prs.filter((r) => r.status === 'PENDING_APPROVAL').length +
        pos.filter((o) => o.status === 'PENDING_APPROVAL').length,
      outstandingInvoices: invoices.filter((i) => i.status === 'OVERDUE').length,
      qualityHseAlerts: inspections.filter(
        (ins) => ins.status === 'ACTION_REQUIRED' || ins.status === 'CRITICAL_ALERT'
      ).length,
    },
    ownerApprovals: {
      pendingBudgetApprovals: budgets.filter((b) => b.status === 'PENDING_APPROVAL').length,
      purchaseRequestApprovals: prs.filter((r) => r.status === 'PENDING_APPROVAL').length,
      purchaseOrderApprovals: pos.filter((o) => o.status === 'PENDING_APPROVAL').length,
      importantDecisions: approvals.filter(
        (a) => a.category === 'DECISION' && a.status === 'PENDING'
      ).length,
    },
    lastSyncedAt: new Date(),
  };
}
