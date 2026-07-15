'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Settings,
  LogOut,
  HelpCircle,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAppDispatch } from '@/lib/store/hooks';
import { clearCredentials } from '@/lib/store/auth.slice';
import { useMobileSidebar } from '@/lib/use-mobile-sidebar';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const MAIN_NAV: NavItem[] = [
  { label: 'My Profiles', href: '/dashboard', icon: LayoutDashboard },
];

const ACCOUNT_NAV: NavItem[] = [
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Support',  href: '/support',  icon: HelpCircle },
];

function NavLink({ item, pathname, collapsed, onNavigate }: { item: NavItem; pathname: string; collapsed: boolean; onNavigate: () => void }) {
  const Icon = item.icon;
  const isActive =
    item.href === '/dashboard'
      ? pathname === '/dashboard' || pathname.startsWith('/profiles')
      : pathname.startsWith(item.href);

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={cn(
        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150',
        collapsed && 'lg:justify-center lg:px-0',
        isActive
          ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300'
          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100',
      )}
    >
      <Icon
        className={cn(
          'h-[18px] w-[18px] shrink-0',
          isActive ? 'text-teal-600 dark:text-teal-400' : 'text-gray-400 dark:text-gray-500',
        )}
      />
      <span className={cn(collapsed && 'lg:hidden')}>{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isOpen, closeSidebar } = useMobileSidebar();
  // Desktop-only collapse to an icon rail. Mobile always shows the full drawer.
  const [collapsed, setCollapsed] = useState(false);

  function handleLogout() {
    closeSidebar();
    dispatch(clearCredentials());
    // Send logged-out users to the public JPS landing (not straight to EHB).
    router.replace('/');
  }

  return (
    <>
      {/* Mobile backdrop — closes the drawer on tap (mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          'flex h-full w-[230px] shrink-0 flex-col border-r border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 transition-all duration-200',
          // Mobile: off-canvas drawer that slides in over the content.
          'fixed inset-y-0 left-0 z-50 lg:static lg:z-auto lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          // Desktop: static, collapsible width.
          collapsed ? 'lg:w-[68px]' : 'lg:w-[230px]',
        )}
      >

        {/* ── Logo ── */}
        <div className={cn('flex h-16 items-center border-b border-gray-100 dark:border-gray-800 px-5', collapsed && 'lg:justify-center lg:px-0')}>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white font-bold text-sm shadow-sm">
              J
            </div>
            <div className={cn('leading-tight', collapsed && 'lg:hidden')}>
              <p className="text-sm font-bold tracking-tight text-gray-900 dark:text-gray-100">JPS</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500">Job Providing Service</p>
            </div>
          </div>

          {/* Mobile close button (drawer only) */}
          <button
            onClick={closeSidebar}
            aria-label="Close menu"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-200 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-6">

          {/* Main Menu */}
          <div>
            <p className={cn('mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400 dark:text-gray-500', collapsed && 'lg:hidden')}>
              Main Menu
            </p>
            <ul className="space-y-0.5">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} pathname={pathname} collapsed={collapsed} onNavigate={closeSidebar} />
                </li>
              ))}
            </ul>
          </div>

          {/* Account Management */}
          <div>
            <p className={cn('mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400 dark:text-gray-500', collapsed && 'lg:hidden')}>
              Account Management
            </p>
            <ul className="space-y-0.5">
              {ACCOUNT_NAV.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} pathname={pathname} collapsed={collapsed} onNavigate={closeSidebar} />
                </li>
              ))}
            </ul>
          </div>

        </nav>

        {/* ── Footer ── */}
        <div className="border-t border-gray-100 dark:border-gray-800 px-3 py-3 space-y-0.5">
          <button
            onClick={handleLogout}
            title={collapsed ? 'Log out' : undefined}
            className={cn(
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-500 dark:text-gray-400 transition-all duration-150 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100',
              collapsed && 'lg:justify-center lg:px-0',
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0 text-gray-400 dark:text-gray-500" />
            <span className={cn(collapsed && 'lg:hidden')}>Log out</span>
          </button>

          {/* Collapse toggle — desktop only (mobile uses the drawer) */}
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              'hidden w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-500 dark:text-gray-400 transition-all duration-150 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100 lg:flex',
              collapsed && 'lg:justify-center lg:px-0',
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-[18px] w-[18px] shrink-0 text-gray-400 dark:text-gray-500" />
            ) : (
              <>
                <PanelLeftClose className="h-[18px] w-[18px] shrink-0 text-gray-400 dark:text-gray-500" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>

      </aside>
    </>
  );
}
