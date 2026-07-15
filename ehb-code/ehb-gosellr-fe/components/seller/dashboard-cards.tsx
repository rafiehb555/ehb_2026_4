'use client';

import Link from 'next/link';
import {
  MoreHorizontal,
  ArrowUpRight,
  AlertTriangle,
  Package,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

/* ──────────────────────────────────────────────────────────────
   Pillio-inspired seller dashboard building blocks.
   Soft, light, rounded surfaces with progress tracks + status pills.
   Pure presentation — all data is passed in as props.
   ────────────────────────────────────────────────────────────── */

type Tone = 'accent' | 'success' | 'warning' | 'danger' | 'neutral';

const TINT: Record<Tone, { soft: string; fg: string; bar: string; dot: string }> = {
  accent:  { soft: 'bg-accent-50',  fg: 'text-accent-600',  bar: 'from-accent-400 to-accent-500',   dot: 'bg-accent-500' },
  success: { soft: 'bg-success-50', fg: 'text-success-600', bar: 'from-success-500 to-success-600', dot: 'bg-success-500' },
  warning: { soft: 'bg-warning-50', fg: 'text-warning-500', bar: 'from-warning-400 to-warning-500', dot: 'bg-warning-500' },
  danger:  { soft: 'bg-red-50',     fg: 'text-red-600',     bar: 'from-red-400 to-red-500',          dot: 'bg-red-500' },
  neutral: { soft: 'bg-surface-muted', fg: 'text-muted-foreground', bar: 'from-neutral-300 to-neutral-400', dot: 'bg-neutral-400' },
};

/* ─── Stat tile ──────────────────────────────────────────────── */
export function StatTile({
  icon: Icon,
  label,
  value,
  sub,
  subTone = 'success',
  tone = 'accent',
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  sub?: string;
  subTone?: Tone;
  tone?: Tone;
}) {
  const t = TINT[tone];
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className={`grid h-8 w-8 place-items-center rounded-xl ${t.soft} ${t.fg}`}>
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
        </div>
        <button
          className="rounded-lg p-1 text-neutral-300 transition-colors hover:bg-surface-alt hover:text-muted-foreground"
          aria-label={`${label} options`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-extrabold leading-none tracking-tight text-foreground">{value}</span>
        {sub && (
          <span className={`mb-0.5 text-xs font-medium ${TINT[subTone].fg}`}>{sub}</span>
        )}
      </div>
    </div>
  );
}

/* ─── Segmented filter tabs ──────────────────────────────────── */
export function SegTabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { key: T; label: string; count?: number }[];
  active: T;
  onChange: (key: T) => void;
}) {
  return (
    <div className="flex w-full items-center gap-1 rounded-full bg-surface-alt p-1 sm:inline-flex sm:w-auto">
      {tabs.map((tab) => {
        const on = tab.key === active;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`flex-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-semibold transition-colors sm:flex-none sm:px-3.5 ${
              on ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            {tab.count != null && tab.count > 0 && (
              <span className={`ml-1.5 text-xs ${on ? 'text-accent' : 'text-neutral-400'}`}>{tab.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Progress track ─────────────────────────────────────────── */
function ProgressTrack({ pct, tone }: { pct: number; tone: Tone }) {
  const t = TINT[tone];
  const clamped = Math.max(6, Math.min(100, pct));
  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface-alt">
      <div
        className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${t.bar}`}
        style={{ width: `${clamped}%` }}
      />
      {/* dashed remainder hint */}
      <div
        className="absolute inset-y-0 right-0 rounded-full opacity-50"
        style={{
          width: `${100 - clamped}%`,
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(148,163,184,0.45) 0 4px, transparent 4px 8px)',
        }}
      />
    </div>
  );
}

/* ─── Order status → stage / tone / next action ──────────────── */
const STAGE: Record<string, { i: number; tone: Tone; label: string; next: string }> = {
  pending:            { i: 1, tone: 'warning', label: 'Pending',        next: 'Confirm order' },
  confirmed:          { i: 2, tone: 'accent',  label: 'Confirmed',      next: 'Mark as ready' },
  ready_for_delivery: { i: 3, tone: 'accent',  label: 'Ready',          next: 'Awaiting rider' },
  picked:             { i: 4, tone: 'accent',  label: 'Picked',         next: 'In transit' },
  out_for_delivery:   { i: 5, tone: 'accent',  label: 'Out for delivery', next: 'On the way' },
  delivered:          { i: 6, tone: 'success', label: 'Delivered',      next: 'Completed' },
  cancelled:          { i: 0, tone: 'danger',  label: 'Cancelled',      next: '—' },
};
const MAX_STAGE = 6;

export type OrderCardData = {
  id: string;
  itemsCount: number;
  total: number;
  status: string;
  createdAt: string;
  href: string;
};

function relDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const days = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

/* ─── Order card (Pillio "medication card" analog) ───────────── */
export function OrderCard({ order }: { order: OrderCardData }) {
  const stage = STAGE[order.status] ?? STAGE.pending;
  const pct = stage.i === 0 ? 100 : (stage.i / MAX_STAGE) * 100;
  const tint = TINT[stage.tone];
  const needsAction = order.status === 'pending' || order.status === 'confirmed';

  return (
    <Link
      href={order.href}
      className="group flex flex-col rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {/* head */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tint.soft} ${tint.fg}`}>
            <Package className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-foreground">Order #{order.id.slice(-6).toUpperCase()}</p>
            <p className="text-xs text-muted-foreground">{order.itemsCount} item{order.itemsCount !== 1 ? 's' : ''}</p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-surface-alt px-2.5 py-1 text-xs font-semibold text-foreground">
          <span className={`h-1.5 w-1.5 rounded-full ${tint.dot}`} aria-hidden />
          {stage.label}
          {needsAction && <AlertTriangle className="h-3 w-3 text-warning-500" aria-hidden />}
        </span>
      </div>

      {/* amount + progress */}
      <div className="mt-3.5 flex items-center justify-between text-xs">
        <span className="font-bold text-foreground">PKR {order.total.toLocaleString()}</span>
        <span className="text-muted-foreground">{relDate(order.createdAt)}</span>
      </div>
      <div className="mt-2">
        <ProgressTrack pct={pct} tone={stage.tone} />
      </div>

      {/* footer */}
      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border pt-3">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wide text-neutral-400">Placed</p>
          <p className="truncate text-xs font-medium text-foreground">{relDate(order.createdAt)}</p>
        </div>
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wide text-neutral-400">Next</p>
          <p className="truncate text-xs font-medium text-foreground">{stage.next}</p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/* ─── Empty state ────────────────────────────────────────────── */
export function EmptyOrders({ label }: { label: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-alt/50 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-600">
        <TrendingUp className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-foreground">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground">New orders will appear here as buyers check out.</p>
    </div>
  );
}
