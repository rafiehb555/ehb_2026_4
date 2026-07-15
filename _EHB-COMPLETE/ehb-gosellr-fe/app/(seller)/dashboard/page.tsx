'use client';

import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/store';
import {
  useGetStoreProfileQuery,
  useGetStoreStatsQuery,
  useGetMyFranchiseQuery,
  useGetLinkedJpsProfileQuery,
} from '@/lib/store/api/store.api';
import { useGetMyOrdersQuery } from '@/lib/store/api/orders.api';
import { getSqStatusConfig } from '@/lib/utils';
import type { SqStatus } from '@/lib/store/api/products.api';
import Link from 'next/link';
import {
  AlertCircle, MapPin, Package, ShieldCheck, ShoppingBag, Star, TrendingUp, Plus, ArrowRight,
} from 'lucide-react';
import {
  StatTile, SegTabs, OrderCard, EmptyOrders, type OrderCardData,
} from '@/components/seller/dashboard-cards';

type TabKey = 'all' | 'pending' | 'active' | 'delivered';
const ACTIVE_STATUSES = ['confirmed', 'ready_for_delivery', 'picked', 'out_for_delivery'];

export default function SellerDashboardPage() {
  const user = useSelector((s: RootState) => s.auth.user);
  const { data: profile } = useGetStoreProfileQuery();
  const { data: stats } = useGetStoreStatsQuery();
  const { data: orders = [] } = useGetMyOrdersQuery();
  const { data: franchiseData } = useGetMyFranchiseQuery();
  const { data: jpsProfile } = useGetLinkedJpsProfileQuery(undefined, {
    skip: !profile?.jps_profile_id,
  });

  const [tab, setTab] = useState<TabKey>('all');

  const revenue = orders.filter((o) => o.status === 'delivered').reduce((sum, o) => sum + o.total, 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;
  const weekAgo = Date.now() - 7 * 86_400_000;
  const recentCount = orders.filter((o) => new Date(o.created_at).getTime() >= weekAgo).length;
  const sqConfig = getSqStatusConfig((stats?.sq_status ?? 'not_submitted') as SqStatus);
  const sqTone = stats?.sq_status === 'approved' ? 'success'
    : stats?.sq_status === 'rejected' || stats?.sq_status === 'pending_edr' ? 'danger'
    : 'warning';
  const subFranchise = franchiseData?.hierarchy?.sub ?? null;

  const counts: Record<TabKey, number> = {
    all: orders.length,
    pending: pendingCount,
    active: orders.filter((o) => ACTIVE_STATUSES.includes(o.status)).length,
    delivered: deliveredCount,
  };

  const cards: OrderCardData[] = useMemo(() => {
    const match = (s: string) =>
      tab === 'all' ? true
      : tab === 'pending' ? s === 'pending'
      : tab === 'active' ? ACTIVE_STATUSES.includes(s)
      : s === 'delivered';
    return orders
      .filter((o) => match(o.status))
      .slice(0, 9)
      .map((o) => ({
        id: o.id,
        itemsCount: o.items.length,
        total: o.total,
        status: o.status,
        createdAt: o.created_at,
        href: '/dashboard/orders',
      }));
  }, [orders, tab]);

  return (
    <div className="relative space-y-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-accent-100/40 blur-3xl"
      />

      {/* Header */}
      <div className="relative flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
          Welcome back, {user?.full_name?.split(' ')[0] ?? 'Seller'}
        </h1>
        {profile && <p className="mt-0.5 text-muted-foreground break-words">{profile.business_name}</p>}
        {subFranchise ? (
          <Link
            href="/dashboard/franchise"
            className="mt-1 flex w-fit max-w-full items-start gap-1.5 text-xs font-medium text-accent hover:text-accent-700"
          >
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span className="min-w-0">
              <span className="text-muted-foreground">Sub-franchise: </span>
              <span className="font-semibold">{subFranchise.name}</span>
              <span className="text-muted-foreground"> · {subFranchise.region}</span>
            </span>
          </Link>
        ) : franchiseData && !franchiseData.has_store_location ? (
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            No store location set — sub-franchise not assigned
          </p>
        ) : null}
      </div>

      {/* JPS banner */}
      {profile?.jps_profile_id ? (
        <Link
          href="/dashboard/jps-profile"
          className="relative flex items-center gap-3 rounded-2xl border border-success-100 bg-success-50/60 px-4 py-3.5 shadow-card transition-colors hover:bg-success-50"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-success-100 text-success-700">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-success-800">
              {jpsProfile?.display_name ?? 'JPS Profile linked'}
            </p>
            <p className="text-xs text-success-600">
              {jpsProfile?.status === 'approved'
                ? 'Verified — buyers can see your seller profile'
                : 'Pending verification by JPS'}
            </p>
          </div>
          {jpsProfile?.sq_level != null && (
            <span className="shrink-0 rounded-pill bg-success-100 px-2.5 py-0.5 text-xs font-bold text-success-800">
              SQ {jpsProfile.sq_level}
            </span>
          )}
        </Link>
      ) : (
        <Link
          href="/dashboard/jps-profile"
          className="relative flex items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50/70 px-4 py-3.5 shadow-card transition-colors hover:bg-orange-50"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-100 text-orange-600">
            <AlertCircle className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-orange-800">JPS profile not linked</p>
            <p className="text-xs text-orange-600">Link your JPS profile to upload products</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-orange-500" />
        </Link>
      )}

      {/* Stat tiles — one per row on phones, 2 on tablet, 4 on desktop */}
      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile icon={TrendingUp} label="Revenue (PKR)" value={revenue.toLocaleString()} sub={`${deliveredCount} delivered`} subTone="success" tone="success" />
        <StatTile icon={ShoppingBag} label="Total orders" value={orders.length} sub={recentCount > 0 ? `${recentCount} this week` : 'No new this week'} subTone="accent" tone="accent" />
        <StatTile icon={Package} label="Pending" value={pendingCount} sub={pendingCount > 0 ? 'Needs action' : 'All clear'} subTone={pendingCount > 0 ? 'warning' : 'success'} tone="warning" />
        <StatTile icon={Star} label="Trust score" value={stats?.sq_level != null ? `L${stats.sq_level}` : '—'} sub={sqConfig.label} subTone={sqTone} tone="accent" />
      </div>

      {/* Orders panel */}
      <div className="relative rounded-3xl border border-border bg-card p-5 shadow-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">Your orders</h2>
            <p className="text-xs text-muted-foreground">Track and fulfil orders across their lifecycle.</p>
          </div>
          <Link
            href="/dashboard/products/new"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" /> Add Product
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SegTabs<TabKey>
            tabs={[
              { key: 'all', label: 'All', count: counts.all },
              { key: 'pending', label: 'Pending', count: counts.pending },
              { key: 'active', label: 'Active', count: counts.active },
              { key: 'delivered', label: 'Delivered', count: counts.delivered },
            ]}
            active={tab}
            onChange={setTab}
          />
          <Link href="/dashboard/orders" className="text-sm font-semibold text-accent hover:text-accent-700">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.length === 0 ? (
            <EmptyOrders label={tab === 'all' ? 'No orders yet' : `No ${tab} orders`} />
          ) : (
            cards.map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </div>
      </div>
    </div>
  );
}
