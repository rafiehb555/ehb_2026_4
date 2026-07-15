import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { SqStatus } from './store/api/products.api';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(price);
}

const SQ_LEVEL_COLORS: Record<number, string> = {
  1: 'bg-gray-300 text-gray-800',
  2: 'bg-orange-200 text-orange-900',
  3: 'bg-amber-200 text-amber-900',
  4: 'bg-slate-300 text-slate-800',
  5: 'bg-yellow-400 text-yellow-900',
  6: 'bg-cyan-200 text-cyan-900',
  7: 'bg-blue-400 text-white',
  8: 'bg-sky-500 text-white',
  9: 'bg-gray-900 text-white',
  10: 'bg-purple-600 text-white',
};

const SQ_LEVEL_NAMES: Record<number, string> = {
  1: 'Iron',
  2: 'Bronze',
  3: 'Copper',
  4: 'Silver',
  5: 'Gold',
  6: 'Platinum',
  7: 'Titanium',
  8: 'Diamond',
  9: 'Obsidian',
  10: 'Mythic',
};

export function getSqColor(level: number | null): string {
  if (level === null || level === undefined) return 'bg-gray-100 text-gray-600';
  return SQ_LEVEL_COLORS[level] ?? 'bg-gray-100 text-gray-600';
}

/** Badge display string in "SQ{n} · {Name}" format, e.g. 5 → 'SQ5 · Gold' */
export function getSqLabel(level: number | null | undefined): string {
  if (level === null || level === undefined) return '—';
  const name = SQ_LEVEL_NAMES[level];
  return name ? `SQ${level} · ${name}` : `SQ${level}`;
}

export function getSqStatusConfig(status: SqStatus): { label: string; color: string } {
  const map: Record<SqStatus, { label: string; color: string }> = {
    not_submitted: { label: 'Not Submitted', color: 'bg-gray-100 text-gray-600' },
    pending: { label: 'Pending Review', color: 'bg-yellow-100 text-yellow-800' },
    pending_franchise: { label: 'Franchise Review', color: 'bg-orange-100 text-orange-800' },
    pending_edr: { label: 'EDR Review', color: 'bg-red-100 text-red-800' },
    approved: { label: 'Approved', color: 'bg-green-100 text-green-800' },
    rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800' },
  };
  return map[status] ?? { label: status, color: 'bg-gray-100 text-gray-600' };
}

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Other',
] as const;
