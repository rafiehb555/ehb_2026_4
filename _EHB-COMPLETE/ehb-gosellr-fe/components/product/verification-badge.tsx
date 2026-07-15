import { ShieldCheck, Clock, ShieldAlert, ShieldOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SqStatus } from '@/lib/store/api/products.api';

interface VerificationBadgeInfo {
  label: string;
  icon: React.ElementType;
  className: string;
  tooltip: string;
}

/**
 * Maps a product's SQ status to its badge label / icon / colour. Single source
 * of truth so every product surface (cards, detail, rows) stays consistent.
 */
export function getVerificationBadge(status: SqStatus): VerificationBadgeInfo {
  switch (status) {
    case 'approved':
      return {
        label: 'Verified',
        icon: ShieldCheck,
        className: 'bg-success-50 text-success-700',
        tooltip: 'SQ-verified by EHB — passed background, compliance and trust scoring.',
      };
    case 'pending':
    case 'pending_franchise':
    case 'pending_edr':
      return {
        label: 'Pending',
        icon: Clock,
        className: 'bg-warning-50 text-warning-500',
        tooltip: 'Under SQ review — verification in progress.',
      };
    case 'rejected':
      return {
        label: 'Rejected',
        icon: ShieldOff,
        className: 'bg-destructive/10 text-destructive',
        tooltip: 'Did not pass SQ verification. Buy at your own discretion.',
      };
    case 'not_submitted':
    default:
      return {
        label: 'Unverified',
        icon: ShieldAlert,
        className: 'bg-surface-muted text-muted-foreground',
        tooltip: 'Seller has not submitted this product for SQ verification yet.',
      };
  }
}

/**
 * Verification chip shown on every product image/card across GoSellr.
 * Renders Verified / Pending / Rejected / Unverified by SQ status.
 */
export function VerificationBadge({
  status,
  className,
}: {
  status: SqStatus;
  className?: string;
}) {
  const badge = getVerificationBadge(status);
  const Icon = badge.icon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 h-6 rounded-pill text-[10px] font-bold shadow-xs',
        badge.className,
        className,
      )}
      title={badge.tooltip}
    >
      <Icon className="w-3 h-3" />
      {badge.label}
    </span>
  );
}
