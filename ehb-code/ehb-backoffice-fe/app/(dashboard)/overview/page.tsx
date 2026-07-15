'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { Sparkles, Store, UserCheck, CheckCircle2, ArrowRight, GitBranch } from 'lucide-react';
import { useListFranchisesQuery } from '@/lib/store/api/franchises.api';
import { ErrorState } from '@/components/ui/error-state';
import type { FranchiseStatus } from '@/types/backoffice.types';
import { PageHeader, StatTile, SectionCard, type Tone } from '@/components/dashboard/ui-kit';

const STATUSES: { key: FranchiseStatus; label: string; tone: Tone; icon: typeof Sparkles }[] = [
  { key: 'Auto-Created', label: 'Auto-Created', tone: 'slate', icon: Sparkles },
  { key: 'Available', label: 'Available', tone: 'sky', icon: Store },
  { key: 'Assigned', label: 'Assigned', tone: 'warning', icon: UserCheck },
  { key: 'Active', label: 'Active', tone: 'success', icon: CheckCircle2 },
];

const STEPS: { label: string; desc: string }[] = [
  { label: 'Auto-Created', desc: 'System creates the franchise from a new store location.' },
  { label: 'Available', desc: 'Staff review opens it up for assignment.' },
  { label: 'Assigned', desc: 'Admin assigns it to an EHB user.' },
  { label: 'Active', desc: 'Owner signs in to their dashboard.' },
];

export default function OverviewPage() {
  const { data: franchises, isLoading, isError, refetch } = useListFranchisesQuery({});

  const counts: Record<FranchiseStatus, number> = { 'Auto-Created': 0, Available: 0, Assigned: 0, Active: 0 };
  if (franchises) for (const f of franchises) counts[f.status] = (counts[f.status] ?? 0) + 1;
  const total = franchises?.length ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        subtitle="Franchise pipeline across the four lifecycle statuses. Click a card to open the filtered list."
      />

      {isError ? (
        <ErrorState
          message="Could not reach the franchises service. Please try again."
          onRetry={refetch}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATUSES.map((s) => (
            <Link key={s.key} href={`/franchises?status=${encodeURIComponent(s.key)}`} className="block">
              <StatTile
                icon={s.icon}
                tone={s.tone}
                label={s.label}
                value={isLoading ? '—' : counts[s.key] ?? 0}
                sub={total > 0 && !isLoading ? `${Math.round(((counts[s.key] ?? 0) / total) * 100)}% of ${total}` : undefined}
                subTone={s.tone}
              />
            </Link>
          ))}
        </div>
      )}

      <SectionCard title="How the pipeline flows" subtitle="Auto-Created → Available → Assigned → Active" icon={GitBranch}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          {STEPS.map((st, i) => (
            <Fragment key={st.label}>
              <div className="flex-1 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-600 text-xs font-bold text-white">{i + 1}</span>
                  <span className="text-sm font-bold text-slate-900">{st.label}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{st.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="hidden items-center justify-center sm:flex">
                  <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden />
                </div>
              )}
            </Fragment>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Payment is intentionally out of scope right now — the assign action is the only step.
        </p>
      </SectionCard>
    </div>
  );
}
