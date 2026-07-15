'use client';

import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ──────────────────────────────────────────────────────────────
   Shared JPS dashboard UI kit — soft, light, teal surfaces.
   Pure presentation; reused across every dashboard page.
   ────────────────────────────────────────────────────────────── */

export type Tone = 'teal' | 'emerald' | 'amber' | 'sky' | 'rose' | 'violet' | 'slate';

const TONE: Record<Tone, { soft: string; fg: string }> = {
  teal:    { soft: 'bg-teal-50 dark:bg-teal-950/40',       fg: 'text-teal-600 dark:text-teal-400' },
  emerald: { soft: 'bg-emerald-50 dark:bg-emerald-950/40', fg: 'text-emerald-600 dark:text-emerald-400' },
  amber:   { soft: 'bg-amber-50 dark:bg-amber-950/40',     fg: 'text-amber-600 dark:text-amber-400' },
  sky:     { soft: 'bg-sky-50 dark:bg-sky-950/40',         fg: 'text-sky-600 dark:text-sky-400' },
  rose:    { soft: 'bg-rose-50 dark:bg-rose-950/40',       fg: 'text-rose-600 dark:text-rose-400' },
  violet:  { soft: 'bg-violet-50 dark:bg-violet-950/40',   fg: 'text-violet-600 dark:text-violet-400' },
  slate:   { soft: 'bg-slate-100 dark:bg-slate-800',       fg: 'text-slate-500 dark:text-slate-400' },
};

export function IconTile({ icon: Icon, tone = 'teal', className = 'h-10 w-10', iconClassName = 'h-5 w-5' }: {
  icon: LucideIcon; tone?: Tone; className?: string; iconClassName?: string;
}) {
  const t = TONE[tone];
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-xl', t.soft, t.fg, className)}>
      <Icon className={iconClassName} aria-hidden />
    </span>
  );
}

export function StatTile({ icon: Icon, label, value, sub, subTone = 'emerald', tone = 'teal', onReload, reloading = false }: {
  icon: LucideIcon; label: string; value: string | number; sub?: string; subTone?: Tone; tone?: Tone;
  onReload?: () => void; reloading?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-card transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <IconTile icon={Icon} tone={tone} className="h-9 w-9" iconClassName="h-[18px] w-[18px]" />
        {onReload ? (
          <button
            type="button"
            onClick={onReload}
            disabled={reloading}
            title="Reload"
            aria-label={`Reload ${label}`}
            className="grid h-7 w-7 place-items-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-60 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-200"
          >
            <RefreshCw className={cn('h-3.5 w-3.5', reloading && 'animate-spin')} />
          </button>
        ) : (
          <span className="text-gray-300 dark:text-gray-600">···</span>
        )}
      </div>
      <p className="mt-3 text-2xl font-extrabold leading-none tracking-tight text-gray-900 dark:text-gray-100">{value}</p>
      <div className="mt-1.5 flex items-center gap-1.5">
        <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
        {sub && <span className={cn('text-xs font-medium', TONE[subTone].fg)}>· {sub}</span>}
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function SectionCard({ title, subtitle, icon: Icon, action, children, bodyClassName = 'p-5' }: {
  title?: string; subtitle?: string; icon?: LucideIcon; action?: ReactNode; children: ReactNode; bodyClassName?: string;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-card">
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-50 dark:border-gray-800 px-5 py-4">
          <div className="flex items-center gap-2 min-w-0">
            {Icon && <IconTile icon={Icon} tone="teal" className="h-8 w-8" iconClassName="h-4 w-4" />}
            <div className="min-w-0">
              {title && <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>}
              {subtitle && <p className="text-xs text-gray-400 dark:text-gray-500">{subtitle}</p>}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function SoftBadge({ tone = 'slate', dot = false, children }: { tone?: Tone; dot?: boolean; children: ReactNode }) {
  const t = TONE[tone];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', t.soft, t.fg)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}

export function SegTabs<T extends string>({ tabs, active, onChange }: {
  tabs: { key: T; label: string }[]; active: T; onChange: (key: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-gray-200 bg-white p-1 dark:border-gray-700 dark:bg-gray-900">
      {tabs.map((tab) => {
        const on = tab.key === active;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={cn('whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
              on ? 'bg-teal-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-100')}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Per-component refresh control. Drop it next to any data section so the user
 * can re-fetch that section's data on demand. Pass the query's `refetch` and
 * its `isFetching` so the icon spins while loading.
 */
export function RefreshButton({ onClick, busy = false, label = 'Refresh', className }: {
  onClick: () => void; busy?: boolean; label?: string; className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      title={label}
      aria-label={label}
      className={cn(
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100',
        className,
      )}
    >
      <RefreshCw className={cn('h-4 w-4', busy && 'animate-spin')} />
    </button>
  );
}

export function EmptyState({ icon: Icon, title, hint, action }: {
  icon: LucideIcon; title: string; hint?: string; action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-6 py-12 text-center shadow-card">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
        <Icon className="h-7 w-7" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-sm text-gray-500 dark:text-gray-400">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
