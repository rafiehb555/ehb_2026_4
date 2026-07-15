'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/store';
import Link from 'next/link';
import {
  LayoutDashboard, Package, ShoppingBag, Star, Settings, Store, Loader2, ShieldCheck, Building2,
} from 'lucide-react';
import { useGetStoreProfileQuery } from '@/lib/store/api/store.api';
import { useGetMyOrdersQuery } from '@/lib/store/api/orders.api';
import { RoleSwitchModal } from '@/components/role-switch-modal';
import { DashboardTopbar } from '@/components/layout/DashboardTopbar';
import { useOrdersSocket } from '@/lib/hooks/useOrdersSocket';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';

type NavBadgeTone = 'accent' | 'warning' | 'destructive';

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  /** Resolved at render time from a counts map keyed by href. */
  badgeKey?: 'orders';
  badgeTone?: NavBadgeTone;
}

const NAV: NavItem[] = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/products', label: 'Products', icon: Package },
  { href: '/dashboard/jps-profile', label: 'JPS Profile', icon: ShieldCheck },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingBag, badgeKey: 'orders', badgeTone: 'accent' },
  { href: '/dashboard/sq-status', label: 'Trust Score', icon: Star },
  { href: '/dashboard/franchise', label: 'My Franchise', icon: Building2 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

const BADGE_TONE: Record<NavBadgeTone, string> = {
  accent: 'bg-accent text-accent-foreground',
  warning: 'bg-warning-500 text-white',
  destructive: 'bg-destructive text-destructive-foreground',
};

/**
 * Descriptive topbar title derived from the current route — so each page
 * shows its own name (e.g. "Add New Product") instead of the generic store
 * name. Longest matching nav href wins, with special cases for sub-routes.
 */
function resolvePageTitle(pathname: string): string {
  if (pathname === '/dashboard/products/new') return 'Add New Product';
  if (/^\/dashboard\/products\/[^/]+$/.test(pathname)) return 'Product Details';
  const match = [...NAV]
    .sort((a, b) => b.href.length - a.href.length)
    .find((n) => pathname === n.href || pathname.startsWith(n.href + '/'));
  return match?.label ?? 'Dashboard';
}

/**
 * Seller layout guard.
 *
 * Access is allowed when EITHER:
 *   1. User.role === 'seller' (legacy single-role accounts), OR
 *   2. A seller profile exists for this user (multi-role accounts where
 *      a buyer added a seller profile via /seller/register).
 *
 * This avoids the "registered store but kicked out of dashboard" bug
 * where the User document still has role='buyer' even though they own
 * an active GoSellr store.
 */
export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isHydrated, user } = useSelector((s: RootState) => s.auth);
  // Subscribe to live order + delivery-request + notification updates.
  useOrdersSocket();

  // Mobile sidebar drawer state — closes automatically on route change.
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => { setSidebarOpen(false); }, [pathname]);

  // Skip the seller-profile lookup if not even authenticated yet.
  const {
    data: profile,
    isLoading: profileLoading,
    isError: profileError,
    error: profileErr,
    refetch: refetchProfile,
  } = useGetStoreProfileQuery(undefined, {
    skip: !isHydrated || !isAuthenticated,
  });

  // Live badge counts. Hits the same /orders/my cache the orders page uses,
  // so this is free after the first page load.
  const { data: orders = [] } = useGetMyOrdersQuery(undefined, {
    skip: !isHydrated || !isAuthenticated || user?.role !== 'seller',
  });
  const counts: Record<string, number> = {
    // Orders waiting on a seller action: confirm or mark-ready.
    orders: orders.filter((o) => o.status === 'pending' || o.status === 'confirmed').length,
  };

  const hasSellerProfile = !!profile;
  const allowed = user?.role === 'seller' || hasSellerProfile;

  useEffect(() => {
    if (!isHydrated) return;
    if (!isAuthenticated) { router.push('/login'); return; }
    // Wait for the INITIAL profile lookup before deciding. Use isLoading (first
    // load only), never isFetching — isFetching is true on every background
    // refetch, which would re-run this redirect logic repeatedly.
    if (profileLoading) return;
    // If the lookup failed we can't tell whether a profile exists — don't bounce
    // the user to /seller/register; the error UI below offers a retry instead.
    if (profileError) return;
    if (!allowed) {
      // Not a seller and no profile — invite them to register a store first
      router.push('/seller/register');
    }
  }, [
    isHydrated, isAuthenticated, allowed,
    profileLoading, profileError, router,
  ]);

  if (!isHydrated || !isAuthenticated) return null;

  // Loading skeleton ONLY on the first load (isLoading), never on background
  // refetches (isFetching) — gating on isFetching is what made this screen hang
  // indefinitely and storm the API whenever the profile request kept failing.
  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-alt text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        <span className="text-sm">Loading your store…</span>
      </div>
    );
  }

  // The profile lookup failed and the user isn't a seller by role, so we can't
  // grant access — show a recoverable error instead of hanging or mis-redirecting.
  // (A seller-by-role falls through and each page renders its own error state.)
  if (profileError && !allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-alt">
        <ErrorState
          title="Couldn’t load your store"
          message={getErrorMessage(profileErr)}
          onRetry={refetchProfile}
        />
      </div>
    );
  }

  // If allowed check failed, the effect will redirect — render nothing here
  if (!allowed) return null;

  // User has a seller profile but their active role is still 'buyer'.
  // Show the role-switch modal so they can flip to Seller mode.
  if (user?.role !== 'seller') {
    return (
      <RoleSwitchModal
        targetRole="seller"
        onDismiss={() => router.back()}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-surface-alt">
      {/* Mobile drawer backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      {/* ── Sidebar — off-canvas drawer on mobile, static from lg up ──────── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 shrink-0 flex-col border-r border-border bg-card transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 border-b border-border px-5 py-4 transition-opacity hover:opacity-80"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white">
            <Store className="h-5 w-5" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-sm font-bold text-foreground">Seller Hub</p>
            <p className="truncate text-[11px] text-muted-foreground">GoSellr Marketplace</p>
          </div>
        </Link>

        <nav className="flex-1 overflow-y-auto p-3">
          <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Menu
          </p>
          <div className="space-y-1">
            {NAV.map(({ href, label, icon: Icon, badgeKey, badgeTone = 'accent' }) => {
              const active = pathname === href || pathname.startsWith(href + '/');
              const count = badgeKey ? counts[badgeKey] ?? 0 : 0;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-accent-50 text-accent shadow-sm'
                      : 'text-muted-foreground hover:bg-surface-alt hover:text-foreground'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-accent' : 'text-neutral-400 group-hover:text-foreground'}`} />
                  <span className="flex-1">{label}</span>
                  {count > 0 && (
                    <span className={`flex h-5 min-w-[20px] items-center justify-center rounded-pill px-1.5 text-[10px] font-bold ${BADGE_TONE[badgeTone]}`}>
                      {count > 99 ? '99+' : count}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-border p-3">
          <Link
            href="/browse"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-surface-alt hover:text-foreground"
          >
            <Store className="h-4 w-4 shrink-0 text-neutral-400" />
            View storefront
          </Link>
        </div>
      </aside>

      {/* ── Right column: topbar + page content ──────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardTopbar subtitle={resolvePageTitle(pathname)} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-auto">
          <div className="p-6 md:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
