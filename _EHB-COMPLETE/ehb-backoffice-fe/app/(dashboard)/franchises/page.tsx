'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useListFranchisesQuery } from '@/lib/store/api/franchises.api';
import { getLevelLabel, getStatusColor, cn } from '@/lib/utils';
import { ErrorState } from '@/components/ui/error-state';
import { Skeleton } from '@/components/ui/skeleton';
import type { FranchiseLevel, FranchiseStatus } from '@/types/backoffice.types';

const LEVELS: { key: '' | FranchiseLevel; label: string }[] = [
  { key: '', label: 'All' },
  { key: 'sub', label: 'Sub' },
  { key: 'corporate', label: 'Corporate' },
  { key: 'master', label: 'Master' },
  { key: 'country', label: 'Country' },
];

const STATUSES: { key: '' | FranchiseStatus; label: string }[] = [
  { key: '', label: 'All' },
  { key: 'Auto-Created', label: 'Auto-Created' },
  { key: 'Available', label: 'Available' },
  { key: 'Assigned', label: 'Assigned' },
  { key: 'Active', label: 'Active' },
];

function FranchisesList() {
  // Pre-select filters from URL query string (Overview deep-link uses ?status=...)
  const search = useSearchParams();
  const [level, setLevel] = useState<'' | FranchiseLevel>(
    (search.get('level') as FranchiseLevel) || '',
  );
  const [status, setStatus] = useState<'' | FranchiseStatus>(
    (search.get('status') as FranchiseStatus) || '',
  );
  const [region, setRegion] = useState<string>('');

  const { data: franchises, isLoading, isError, refetch } = useListFranchisesQuery({
    level: level || undefined,
    status: status || undefined,
    region: region.trim() || undefined,
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Franchises</h1>
        <p className="text-sm text-gray-500">Browse auto-created franchises and assign them to EHB users.</p>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Level</span>
          {LEVELS.map((l) => (
            <button
              key={l.key || 'all'}
              onClick={() => setLevel(l.key as '' | FranchiseLevel)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                level === l.key
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-slate-100 bg-white text-gray-600 hover:bg-gray-50',
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Status</span>
          {STATUSES.map((s) => (
            <button
              key={s.key || 'all'}
              onClick={() => setStatus(s.key as '' | FranchiseStatus)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                status === s.key
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-slate-100 bg-white text-gray-600 hover:bg-gray-50',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">Region</span>
          <input
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="e.g. geo:31.5,74.3"
            className="w-72 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
      </div>

      {isLoading && <Skeleton className="h-40 w-full" />}
      {isError && (
        <ErrorState
          message="Could not load franchises. Please try again."
          onRetry={refetch}
        />
      )}

      {franchises && (
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
          {/* Desktop (lg+): full table */}
          <table className="hidden w-full text-sm lg:table">
            <thead className="border-b border-slate-100 bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-2 font-medium">Code</th>
                <th className="px-4 py-2 font-medium">Name</th>
                <th className="px-4 py-2 font-medium">Level</th>
                <th className="px-4 py-2 font-medium">Region</th>
                <th className="px-4 py-2 font-medium">Stores</th>
                <th className="px-4 py-2 font-medium">Owner</th>
                <th className="px-4 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {franchises.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                    No franchises match these filters.
                  </td>
                </tr>
              )}
              {franchises.map((f) => (
                <tr key={f.id} className="border-b border-slate-100 last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[11px] text-gray-700">
                      {f.code ?? '—'}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <Link href={`/franchises/${f.id}`} className="text-primary-700 hover:underline">
                      {f.display_name ?? f.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2 text-gray-600">{getLevelLabel(f.level)}</td>
                  <td className="px-4 py-2 text-gray-600">{f.region}</td>
                  <td className="px-4 py-2 text-gray-600">{f.store_count}</td>
                  <td className="px-4 py-2 text-gray-500">{f.owner_id ?? '—'}</td>
                  <td className="px-4 py-2">
                    <span className={`rounded-full px-2 py-0.5 text-xs ${getStatusColor(f.status)}`}>
                      {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile/tablet (< lg): same rows as stacked cards — the 7-col table
              would clip horizontally on a phone, so each row becomes a card with
              the columns turned into labeled dl rows. */}
          <ul className="divide-y divide-slate-100 lg:hidden">
            {franchises.length === 0 && (
              <li className="px-4 py-8 text-center text-gray-400">
                No franchises match these filters.
              </li>
            )}
            {franchises.map((f) => {
              // FranchiseSummary's type exposes _id, but the API returns id at
              // runtime (the desktop table reads f.id too). Cast locally so this
              // duplicated render stays runtime-identical and adds no tsc error.
              const id = (f as unknown as { id: string }).id;
              return (
                <li key={id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/franchises/${id}`}
                        className="font-medium text-primary-700 hover:underline"
                      >
                        {f.display_name ?? f.name}
                      </Link>
                      <div className="mt-1">
                        <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[11px] text-gray-700">
                          {f.code ?? '—'}
                        </span>
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${getStatusColor(f.status)}`}>
                      {f.status}
                    </span>
                  </div>
                  <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                    <dt className="text-gray-400">Level</dt>
                    <dd className="text-gray-700">{getLevelLabel(f.level)}</dd>
                    <dt className="text-gray-400">Region</dt>
                    <dd className="break-all text-gray-700">{f.region}</dd>
                    <dt className="text-gray-400">Stores</dt>
                    <dd className="text-gray-700">{f.store_count}</dd>
                    <dt className="text-gray-400">Owner</dt>
                    <dd className="break-all text-gray-500">{f.owner_id ?? '—'}</dd>
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function FranchisesPage() {
  // useSearchParams() needs a Suspense boundary in the App Router.
  return (
    <Suspense fallback={<Skeleton className="h-40 w-full" />}>
      <FranchisesList />
    </Suspense>
  );
}
