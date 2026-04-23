import clsx from 'clsx';

export function cn(...inputs: Array<string | undefined | null | false>) {
  return clsx(inputs);
}

export function currency(value: number | string | null | undefined) {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(Number.isNaN(amount) ? 0 : amount);
}

export function formatDate(value: string | number | Date | null | undefined) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString();
}

export function statusColor(status?: string) {
  const key = (status || '').toLowerCase();
  if (['active', 'approved', 'published', 'completed', 'paid', 'sent'].includes(key)) {
    return 'bg-emerald-50 text-emerald-600 border-emerald-200';
  }
  if (['pending', 'draft', 'processing'].includes(key)) {
    return 'bg-amber-50 text-amber-600 border-amber-200';
  }
  if (['rejected', 'blocked', 'failed', 'inactive'].includes(key)) {
    return 'bg-rose-50 text-rose-600 border-rose-200';
  }
  return 'bg-slate-50 text-slate-600 border-slate-200';
}

export function apiData<T>(input: any, fallback: T): T {
  if (input?.data?.data != null) return input.data.data as T;
  if (input?.data != null && !Array.isArray(input.data) && typeof input.data === 'object' && input.data.data == null) return input.data as T;
  if (input?.data != null && Array.isArray(input.data)) return input.data as T;
  return fallback;
}
