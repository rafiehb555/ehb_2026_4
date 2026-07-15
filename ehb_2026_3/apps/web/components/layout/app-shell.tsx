'use client';

/**
 * AppShell — persistent global chrome (top nav + left sidebar) rendered ONCE in
 * the root layout so they never unmount/disappear on navigation, and never double.
 *
 * Exactly one top bar + one sidebar on every page:
 *  - FULL_OWN pages use the Compliance Portal layout (own topbar + own sidebar)
 *    → shell renders bare (adds nothing).
 *  - OWN_SIDEBAR sections have their own sidebar but no topbar (DMO admin, Dev AI)
 *    → shell adds the top nav only (no global sidebar). DMO/Dev sidebars are in
 *    normal flow / offset, so no overlap with the sticky nav.
 *  - Everything else → shell adds top nav + global sidebar.
 */

import { usePathname } from 'next/navigation';
import { PublicNav } from '@/components/ui/public-nav';
import { HomeSidebar } from '@/components/home/home-sidebar';

// Pages that render the full Compliance Portal chrome (own topbar + own sidebar).
// Exact matches (some sibling /affiliate/* pages are plain and DO want the shell).
const FULL_OWN_EXACT = [
  '/',
  '/affiliate',
  '/affiliate/analytics',
  '/affiliate/network-growth',
  '/affiliate/notifications',
  '/affiliate/help',
];
// Whole sections that always use the portal chrome.
const FULL_OWN_PREFIX = ['/portal'];
// Sections with their own sidebar but no top bar → give them the global top nav.
const OWN_SIDEBAR_PREFIX = ['/dmo', '/dev-ai'];

const underPrefix = (pathname: string, list: string[]) =>
  list.some((p) => pathname === p || pathname.startsWith(p + '/'));

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';

  // Full own chrome → nothing added
  if (FULL_OWN_EXACT.includes(pathname) || underPrefix(pathname, FULL_OWN_PREFIX)) {
    return <>{children}</>;
  }

  // Own sidebar, no topbar → top nav only
  if (underPrefix(pathname, OWN_SIDEBAR_PREFIX)) {
    return (
      <>
        <PublicNav />
        {children}
      </>
    );
  }

  // Default → top nav + global sidebar
  return (
    <>
      <PublicNav />
      <div className="flex" style={{ background: '#0C0E1A' }}>
        <HomeSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  );
}
