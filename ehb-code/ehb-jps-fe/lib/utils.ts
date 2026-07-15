import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { EhbPlatform, ProfileRole, ProfileStatus } from '@/types/jps.types';

// ── Tailwind merge utility ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Date formatting ───────────────────────────────────────────────────────────

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr: string | null | undefined): string {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

// ── SQ Level helpers ──────────────────────────────────────────────────────────

const SQ_LEVEL_COLORS: Record<number, string> = {
  1: 'bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
  2: 'bg-orange-200 text-orange-900 dark:bg-orange-900/50 dark:text-orange-200',
  3: 'bg-amber-200 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
  4: 'bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-slate-100',
  5: 'bg-yellow-400 text-yellow-900 dark:bg-yellow-500 dark:text-yellow-950',
  6: 'bg-cyan-200 text-cyan-900 dark:bg-cyan-900/50 dark:text-cyan-200',
  7: 'bg-blue-400 text-white',
  8: 'bg-sky-500 text-white',
  9: 'bg-gray-900 text-white dark:bg-gray-700',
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

export function getSqLevelColor(level: number | null | undefined): string {
  if (level === null || level === undefined) return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300';
  return SQ_LEVEL_COLORS[level] ?? 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
}

export function getSqLevelLabel(level: number | null | undefined): string {
  if (level === null || level === undefined) return 'Unscored';
  const name = SQ_LEVEL_NAMES[level];
  return name ? `SQ${level} · ${name}` : `SQ${level}`;
}

// ── Profile status helpers ────────────────────────────────────────────────────

export function getStatusColor(status: ProfileStatus | string): string {
  const map: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
    submitted: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    under_review: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
    approved: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    rejected: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    resubmit_required: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  };
  return map[status] ?? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300';
}

export function getStatusLabel(status: ProfileStatus | string): string {
  const map: Record<string, string> = {
    draft: 'Draft',
    submitted: 'Submitted',
    under_review: 'Under Review',
    approved: 'Approved',
    rejected: 'Rejected',
    resubmit_required: 'Resubmit Required',
  };
  return map[status] ?? status;
}

// ── Role helpers ──────────────────────────────────────────────────────────────

export function getRoleLabel(role: ProfileRole | string): string {
  const map: Record<string, string> = {
    seller: 'Seller',
    buyer: 'Buyer',
    rider: 'Rider / Delivery',
    chef: 'Chef / Cook',
    driver: 'Driver',
    cleaner: 'Cleaner',
    electrician: 'Electrician',
    plumber: 'Plumber',
    trainer: 'Trainer / Instructor',
    worker: 'Worker',
    employer: 'Employer',
    freelancer: 'Freelancer',
    recruiter: 'Recruiter',
    doctor: 'Doctor',
    nurse: 'Nurse',
    lawyer: 'Lawyer',
    teacher: 'Teacher',
    other: 'Other',
  };
  return map[role] ?? role;
}

export function getRoleIcon(role: ProfileRole | string): string {
  const map: Record<string, string> = {
    seller: '🛍️',
    buyer: '🛒',
    rider: '🛵',
    chef: '👨‍🍳',
    driver: '🚗',
    cleaner: '🧹',
    electrician: '⚡',
    plumber: '🔧',
    trainer: '🎓',
    worker: '👷',
    employer: '🏢',
    freelancer: '💼',
    recruiter: '🔍',
    doctor: '🩺',
    nurse: '💉',
    lawyer: '⚖️',
    teacher: '📚',
    other: '👤',
  };
  return map[role] ?? '👤';
}

// ── Platform helpers ──────────────────────────────────────────────────────────

export function getPlatformLabel(platform: EhbPlatform | string): string {
  const map: Record<string, string> = {
    gosellr: 'GoSellr — Marketplace',
    jps: 'JPS — Job Providing Service',
    hps: 'HPS — Healthcare Platform',
    ols: 'OLS — Legal Marketplace',
    wms: 'WMS — Hospital Management',
    obs: 'OBS — Book Retail',
  };
  return map[platform] ?? platform;
}
