import { Timestamp } from 'firebase/firestore';

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function toDateSafe(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (value instanceof Timestamp) return value.toDate();
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate();
  }
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

/**
 * Formats date strictly as DD/MM/YYYY in Asia/Jakarta timezone
 */
export function formatDateDDMMYYYY(value: unknown): string {
  const date = toDateSafe(value);
  if (!date) return '—';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(date);

  const day = parts.find((p) => p.type === 'day')?.value ?? '00';
  const month = parts.find((p) => p.type === 'month')?.value ?? '00';
  const year = parts.find((p) => p.type === 'year')?.value ?? '0000';
  return `${day}/${month}/${year}`;
}

/**
 * Formats date and time as DD/MM/YYYY HH:mm WIB (Asia/Jakarta)
 */
export function formatDateTimeJakarta(value: unknown): string {
  const date = toDateSafe(value);
  if (!date) return '—';
  const ddmmyyyy = formatDateDDMMYYYY(date);
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return `${ddmmyyyy} · ${timeParts} WIB`;
}
