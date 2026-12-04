import { User } from 'firebase/auth';
import { CompanyProfileRecord } from '../types/dalapan';

async function getBearerHeaders(user: User): Promise<HeadersInit> {
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export interface ServerOwnerVerificationResponse {
  ok: boolean;
  authorized?: boolean;
  role?: 'OWNER';
  uid?: string;
  email?: string;
  displayName?: string;
  serverTimeJakarta?: string;
  error?: string;
}

export async function verifyOwnerWithServer(user: User): Promise<ServerOwnerVerificationResponse> {
  const res = await fetch('/api/auth/verify-owner', {
    method: 'POST',
    headers: await getBearerHeaders(user),
    body: JSON.stringify({}),
  });
  const data = (await res.json()) as ServerOwnerVerificationResponse;
  if (!res.ok) {
    throw new Error(data.error || 'Verifikasi otorisasi server gagal.');
  }
  return data;
}

export async function validateCompanyWithServer(
  user: User,
  payload: CompanyProfileRecord
): Promise<{ ok: boolean; error?: string; validatedAtJakarta?: string }> {
  const res = await fetch('/api/company/validate', {
    method: 'POST',
    headers: await getBearerHeaders(user),
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as {
    ok: boolean;
    error?: string;
    validatedAtJakarta?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Validasi server profil perusahaan gagal.');
  }
  return data;
}

export async function validateSystemConfigWithServer(
  user: User,
  payload: { timezone: string; currency: string; dateFormat: string }
): Promise<{ ok: boolean; error?: string; validatedAtJakarta?: string }> {
  const res = await fetch('/api/system/validate', {
    method: 'POST',
    headers: await getBearerHeaders(user),
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as {
    ok: boolean;
    error?: string;
    validatedAtJakarta?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Validasi server konfigurasi sistem gagal.');
  }
  return data;
}

export interface AiReadinessStatus {
  ok: boolean;
  assistantName: string;
  status: 'IN_DEVELOPMENT';
  targetBuild: string;
  connectedToBusinessData: boolean;
  serverApiKeyPrepared: boolean;
  message: string;
}

export async function fetchAiAssistantStatus(user: User): Promise<AiReadinessStatus> {
  const res = await fetch('/api/ai/status', {
    method: 'GET',
    headers: await getBearerHeaders(user),
  });
  const data = (await res.json()) as AiReadinessStatus & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Gagal memeriksa status DALAPAN AI Assistant.');
  }
  return data;
}
