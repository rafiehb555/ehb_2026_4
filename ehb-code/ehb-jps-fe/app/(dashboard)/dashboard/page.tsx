'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search, Briefcase, RefreshCw, FolderOpen, CheckCircle2, Clock, Star, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useGetProfilesQuery } from '@/lib/store/api/profiles.api';
import { StatusBadge } from '@/components/profile/status-badge';
import { SqBadge } from '@/components/profile/sq-badge';
import { getRoleLabel, getRoleIcon, getPlatformLabel, formatDateShort } from '@/lib/utils';
import { toast } from '@/components/ui/toaster';
import { Select } from '@/components/ui/select';
import { StatTile, SegTabs, EmptyState, RefreshButton } from '@/components/dashboard/ui-kit';

const ROLES = [
  '', 'seller', 'buyer', 'rider', 'chef', 'driver',
  'cleaner', 'electrician', 'plumber', 'trainer',
  'worker', 'employer', 'freelancer', 'recruiter',
  'doctor', 'nurse', 'lawyer', 'teacher', 'other',
];

// Options for the custom role <Select> ('' → "All Roles").
const ROLE_OPTIONS = [
  { value: '', label: 'All Roles' },
  ...ROLES.filter(Boolean).map((r) => ({ value: r, label: getRoleLabel(r) })),
];

const STATUS_TABS: { key: string; label: string }[] = [
  { key: '', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'under_review', label: 'Reviewing' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

// Same statuses as a dropdown (mobile, where the pill row would not fit).
const STATUS_OPTIONS = STATUS_TABS.map((t) => ({ value: t.key, label: t.label }));

const ROLE_TINT: Record<string, string> = {
  seller: 'bg-amber-50 dark:bg-amber-900/30', buyer: 'bg-amber-50 dark:bg-amber-900/30', rider: 'bg-sky-50 dark:bg-sky-900/30', driver: 'bg-sky-50 dark:bg-sky-900/30',
  doctor: 'bg-rose-50 dark:bg-rose-900/30', nurse: 'bg-rose-50 dark:bg-rose-900/30', lawyer: 'bg-indigo-50 dark:bg-indigo-900/30', teacher: 'bg-violet-50 dark:bg-violet-900/30',
  trainer: 'bg-violet-50 dark:bg-violet-900/30', chef: 'bg-orange-50 dark:bg-orange-900/30', freelancer: 'bg-teal-50 dark:bg-teal-900/30',
  recruiter: 'bg-emerald-50 dark:bg-emerald-900/30', employer: 'bg-emerald-50 dark:bg-emerald-900/30',
};

export default function DashboardPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading, isError, refetch, isFetching } = useGetProfilesQuery({
    page,
    limit,
    role: roleFilter || undefined,
    status: statusFilter || undefined,
  });

  // Dedicated, UNFILTERED query that powers the four stat tiles. Kept separate
  // from the list query so the totals are accurate regardless of the current
  // filter/page (the old tiles counted only the current page → wrong numbers),
  // and so the tiles can be reloaded / retried on their own. These are a single
  // user's own profiles, so a generous page size covers the full set.
  const {
    data: statsData,
    isError: statsError,
    refetch: statsRefetch,
    isFetching: statsFetching,
  } = useGetProfilesQuery({ page: 1, limit: 100 });

  // Show the "profile deleted" toast after the dashboard (the destination after
  // deletion) has loaded — profiles/[id] sets this flag before navigating here.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('jps_profile_deleted') === '1') {
      sessionStorage.removeItem('jps_profile_deleted');
      toast({ title: 'Profile deleted', variant: 'success' });
    }
  }, []);

  const profiles = data?.profiles ?? [];
  const listTotal = data?.total ?? 0;
  const totalPages = Math.ceil(listTotal / limit);

  const filtered = search
    ? profiles.filter(
        (p) =>
          p.display_name.toLowerCase().includes(search.toLowerCase()) ||
          p.role.toLowerCase().includes(search.toLowerCase()),
      )
    : profiles;

  // Summary — derived from the dedicated unfiltered stats query (accurate global
  // counts, not just the current page). Reload/retry-able on its own.
  const allProfiles = statsData?.profiles ?? [];
  const total = statsData?.total ?? 0;
  const approvedCount = allProfiles.filter((p) => p.status === 'approved').length;
  const inReviewCount = allProfiles.filter((p) => p.status === 'submitted' || p.status === 'under_review').length;
  const unverified = allProfiles.filter((p) => p.status !== 'approved').length;
  const topSq = Math.max(0, ...allProfiles.map((p) => p.sq_level ?? 0));

  // The page-level refresh (header button) re-fetches BOTH the list and the stats.
  function refreshAll() {
    refetch();
    statsRefetch();
  }

  return (
    <div className="relative space-y-6 pb-20">
      <div aria-hidden className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-teal-100/40 blur-3xl" />

      {/* Header */}
      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 md:text-[28px]">My Profiles</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your verified professional profiles across EHB platforms.</p>
        </div>
        <div className="flex items-center gap-2">
          <RefreshButton onClick={refreshAll} busy={isFetching || statsFetching} label="Refresh" />
          <Link
            href="/profiles/new"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" /> New Profile
          </Link>
        </div>
      </div>

      {/* Stat tiles — powered by the dedicated stats query */}
      {statsError ? (
        <div className="relative rounded-2xl border border-red-200 bg-red-50 p-5 text-center dark:border-red-800 dark:bg-red-950/40">
          <p className="text-sm text-red-600 dark:text-red-300">Couldn&apos;t load your stats. Please try again.</p>
          <button
            onClick={() => statsRefetch()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-800 dark:bg-gray-900 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${statsFetching ? 'animate-spin' : ''}`} /> Retry
          </button>
        </div>
      ) : (
        <div className="relative grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile icon={FolderOpen} label="Total profiles" value={total} tone="teal" onReload={statsRefetch} reloading={statsFetching} />
          <StatTile icon={CheckCircle2} label="Verified" value={approvedCount} sub={approvedCount > 0 ? 'live' : undefined} subTone="emerald" tone="emerald" onReload={statsRefetch} reloading={statsFetching} />
          <StatTile icon={Clock} label="In review" value={inReviewCount} sub={inReviewCount > 0 ? 'pending' : undefined} subTone="amber" tone="amber" onReload={statsRefetch} reloading={statsFetching} />
          <StatTile icon={Star} label="Top trust score" value={topSq > 0 ? `SQ ${topSq}` : '—'} tone="teal" onReload={statsRefetch} reloading={statsFetching} />
        </div>
      )}

      {/* Verification banner */}
      {total > 0 && unverified > 0 && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 px-5 py-4 text-white shadow-card sm:px-6 sm:py-5">
          <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15"><ShieldCheck className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-bold">Boost your visibility with verification</p>
                <p className="mt-0.5 max-w-xl text-xs text-teal-50">
                  {inReviewCount > 0 ? `${inReviewCount} profile${inReviewCount !== 1 ? 's' : ''} in review · ` : ''}
                  {unverified} not yet verified. Verified profiles rank higher and unlock more job matches.
                </p>
              </div>
            </div>
            <Link href="/profiles/new" className="shrink-0 rounded-lg bg-white px-4 py-2 text-xs font-bold text-teal-700 transition-transform hover:scale-[1.02]">
              Add a profile →
            </Link>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Status — pill tabs on desktop, a dropdown on mobile (all options stay
            reachable; nothing is clipped or scrolled off-screen). */}
        <div className="hidden sm:block">
          <SegTabs tabs={STATUS_TABS} active={statusFilter} onChange={(k) => { setStatusFilter(k); setPage(1); }} />
        </div>
        <div className="w-full sm:hidden">
          <Select
            value={statusFilter}
            onChange={(v) => { setStatusFilter(v); setPage(1); }}
            options={STATUS_OPTIONS}
            className="w-full"
          />
        </div>
        {/* Search + role filter. Stacked on very small screens (< ~4in), inline
            once there's room (>= 400px); fixed widths on the desktop bar. */}
        <div className="flex w-full flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap sm:w-auto">
          <div className="relative w-full min-[400px]:flex-1 sm:w-auto sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search profiles…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500 sm:w-52"
            />
          </div>
          <Select
            value={roleFilter}
            onChange={(v) => { setRoleFilter(v); setPage(1); }}
            options={ROLE_OPTIONS}
            className="w-full min-[400px]:flex-1 sm:w-44 sm:flex-none"
          />
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-card dark:border-gray-800 dark:bg-gray-900">
              <div className="skeleton h-11 w-11 rounded-xl" />
              <div className="skeleton h-5 w-40" />
              <div className="skeleton h-3 w-full" />
              <div className="skeleton h-5 w-16 rounded-full" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-800 dark:bg-red-950/40">
          <p className="text-sm text-red-600 dark:text-red-300">Failed to load profiles. Please try again.</p>
          <button
            onClick={() => refetch()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-800 dark:bg-gray-900 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Retry
          </button>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          icon={Briefcase}
          title="No profiles yet"
          hint="Create your first professional profile to get matched with verified employers."
          action={
            <Link href="/profiles/new" className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700">
              <Plus className="h-4 w-4" /> Create Profile
            </Link>
          }
        />
      )}

      {/* Grid */}
      {!isLoading && !isError && filtered.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((profile) => (
              <Link
                key={profile.id}
                href={`/profiles/${profile.id}`}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-teal-800"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl ${ROLE_TINT[profile.role] ?? 'bg-teal-50 dark:bg-teal-900/30'}`}>
                    {getRoleIcon(profile.role)}
                  </span>
                  <StatusBadge status={profile.status} />
                </div>
                <div className="mt-3.5">
                  <p className="font-bold text-gray-900 transition-colors group-hover:text-teal-600 dark:text-gray-100 dark:group-hover:text-teal-400">{profile.display_name}</p>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    {getRoleLabel(profile.role)}
                    {profile.platform && <span className="text-gray-400 dark:text-gray-500"> · {getPlatformLabel(profile.platform)}</span>}
                  </p>
                </div>
                {profile.bio && <p className="mt-2.5 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">{profile.bio}</p>}
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-50 pt-3.5 dark:border-gray-800">
                  <SqBadge level={profile.sq_level} />
                  <span className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                    {formatDateShort(profile.updated_at)}
                    <span className="grid h-7 w-7 place-items-center rounded-lg border border-gray-100 text-gray-400 transition-colors group-hover:border-teal-600 group-hover:bg-teal-600 group-hover:text-white dark:border-gray-800 dark:text-gray-500">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
