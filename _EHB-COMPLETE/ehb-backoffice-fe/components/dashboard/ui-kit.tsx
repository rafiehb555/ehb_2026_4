'use client';

import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/* Backoffice admin kit — clean, professional, blue/slate. */

export type Tone = 'primary' | 'success' | 'warning' | 'danger' | 'sky' | 'slate';

const TONE: Record<Tone, { soft: string; fg: string }> = {
  primary: { soft: 'bg-primary-50', fg: 'text-primary-600' },
  success: { soft: 'bg-green-50',   fg: 'text-green-600' },
  warning: { soft: 'bg-amber-50',   fg: 'text-amber-600' },
  danger:  { soft: 'bg-red-50',     fg: 'text-red-600' },
  sky:     { soft: 'bg-sky-50',     fg: 'text-sky-600' },
  slate:   { soft: 'bg-slate-100',  fg: 'text-slate-500' },
};

export function IconTile({ icon: Icon, tone = 'primary', className = 'h-10 w-10', iconClassName = 'h-5 w-5' }: {
  icon: LucideIcon; tone?: Tone; className?: string; iconClassName?: string;
}) {
  const t = TONE[tone];
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-xl', t.soft, t.fg, className)}>
      <Icon className={iconClassName} aria-hidden />
    </span>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StatTile({ icon: Icon, label, value, sub, subTone = 'success', tone = 'primary' }: {
  icon: LucideIcon; label: string; value: ReactNode; sub?: string; subTone?: Tone; tone?: Tone;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft transition-shadow hover:shadow-lift">
      <div className="flex items-center justify-between">
        <IconTile icon={Icon} tone={tone} className="h-10 w-10" />
        <span className="text-slate-300">···</span>
      </div>
      <p className="mt-3 text-3xl font-bold tabular-nums tracking-tight text-slate-900">{value}</p>
      <div className="mt-1 flex flex-wrap items-center gap-x-1.5">
        <span className="text-sm text-slate-500">{label}</span>
        {sub && <span className={cn('text-xs font-medium', TONE[subTone].fg)}>· {sub}</span>}
      </div>
    </div>
  );
}

export function SectionCard({ title, subtitle, icon: Icon, action, children, bodyClassName = 'p-5' }: {
  title?: string; subtitle?: string; icon?: LucideIcon; action?: ReactNode; children: ReactNode; bodyClassName?: string;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-50 px-5 py-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {Icon && <IconTile icon={Icon} tone="primary" className="h-9 w-9" iconClassName="h-4 w-4" />}
            <div className="min-w-0">
              {title && <h2 className="text-base font-bold text-slate-900">{title}</h2>}
              {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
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
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
      {tabs.map((tab) => {
        const on = tab.key === active;
        return (
          <button key={tab.key} onClick={() => onChange(tab.key)}
            className={cn('rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
              on ? 'bg-primary-600 text-white' : 'text-slate-500 hover:text-slate-800')}>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, hint, action }: {
  icon: LucideIcon; title: string; hint?: string; action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center shadow-soft">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-50 text-primary-600">
        <Icon className="h-7 w-7" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-slate-800">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-sm text-slate-500">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
