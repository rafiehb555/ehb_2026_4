'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Building2, ShoppingCart, PanelLeftClose, PanelLeftOpen, ShieldCheck, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Overview', href: '/overview', icon: LayoutDashboard },
  { label: 'Franchises', href: '/franchises', icon: Building2 },
  { label: 'Purchase Requests', href: '/purchase-requests', icon: ShoppingCart },
];

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Backdrop — mobile/tablet only, shown while the drawer is open. Sits
          above the Leaflet map legend (z-[1100]) but below the drawer. */}
      <div
        onClick={onClose}
        aria-hidden
        className={cn(
          'fixed inset-0 z-[1900] bg-black/30 transition-opacity duration-300 lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        className={cn(
          // Below lg: off-canvas slide-in drawer. lg+: static column in flow.
          'fixed inset-y-0 left-0 z-[2000] flex h-full flex-col border-r border-slate-100 bg-white transition-all duration-300 lg:static lg:z-auto lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          // Wider as a mobile drawer; collapse-aware width on desktop.
          collapsed ? 'w-[76px] lg:w-[64px]' : 'w-[260px] lg:w-[232px]',
        )}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-100 px-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-600 text-white">
            <ShieldCheck className="h-4 w-4" />
          </span>
          {!collapsed && (
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-slate-900">EHB Backoffice</p>
              <p className="text-[10px] text-slate-400">Admin Console</p>
            </div>
          )}
          {/* Close — mobile/tablet only */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={cn(
              'ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden',
              collapsed && 'hidden',
            )}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {!collapsed && <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Management</p>}
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                  active ? 'bg-primary-50 text-primary-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800',
                )}
              >
                <Icon className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-700')} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle — desktop only (mobile uses the drawer + ✕). */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex items-center gap-2 border-t border-slate-100 px-4 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </aside>
    </>
  );
}
