'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

/* ──────────────────────────────────────────────────────────────
   Shared seller-dashboard UI kit — soft, light, rounded surfaces
   (Pillio-inspired). Used across every seller page for a consistent
   look. Pure presentation; no data access.
   ────────────────────────────────────────────────────────────── */

export type Tone = 'accent' | 'success' | 'warning' | 'danger' | 'neutral';

const TONE: Record<Tone, { soft: string; fg: string }> = {
  accent:  { soft: 'bg-accent-50',     fg: 'text-accent-600' },
  success: { soft: 'bg-success-50',    fg: 'text-success-600' },
  warning: { soft: 'bg-warning-50',    fg: 'text-warning-500' },
  danger:  { soft: 'bg-red-50',        fg: 'text-red-600' },
  neutral: { soft: 'bg-surface-muted', fg: 'text-muted-foreground' },
};

/* ─── Tinted icon tile ───────────────────────────────────────── */
export function IconTile({
  icon: Icon,
  tone = 'accent',
  className = 'h-10 w-10',
  iconClassName = 'h-5 w-5',
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
  iconClassName?: string;
}) {
  const t = TONE[tone];
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl ${t.soft} ${t.fg} ${className}`}>
      <Icon className={iconClassName} aria-hidden />
    </span>
  );
}

/* ─── Page header ────────────────────────────────────────────── */
export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ─── Section card (rounded surface w/ optional header) ──────── */
export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = 'p-5',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={`overflow-hidden rounded-3xl border border-border bg-card shadow-card ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            {title && <h2 className="text-base font-bold text-foreground">{title}</h2>}
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

/* ─── Soft status pill ───────────────────────────────────────── */
export function SoftBadge({
  tone = 'neutral',
  dot = false,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  children: ReactNode;
}) {
  const t = TONE[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs font-semibold ${t.soft} ${t.fg}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}

/* ─── Empty state ────────────────────────────────────────────── */
export function EmptyState({
  icon: Icon,
  title,
  hint,
  action,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-alt/50 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-600">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-foreground">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/* ─── Primary / soft buttons (as links) ──────────────────────── */
export function PrimaryLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-full bg-primary-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </Link>
  );
}
