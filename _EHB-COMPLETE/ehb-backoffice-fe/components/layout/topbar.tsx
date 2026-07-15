'use client';

import { LogOut, Menu } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { clearCredentials } from '@/lib/store/auth.slice';
import { useLogoutMutation } from '@/lib/store/api/auth.api';

const TITLES: Record<string, string> = {
  '/overview': 'Overview',
  '/franchises': 'Franchises',
  '/purchase-requests': 'Purchase Requests',
};
function titleFor(pathname: string): string {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith('/franchises/')) return 'Franchise detail';
  for (const [p, t] of Object.entries(TITLES)) if (pathname.startsWith(p + '/')) return t;
  return 'Backoffice';
}

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const staff = useAppSelector((s) => s.auth.staff);
  const [logout] = useLogoutMutation();

  async function onLogout() {
    try { await logout().unwrap(); } catch { /* token already invalid */ }
    dispatch(clearCredentials());
    router.replace('/login');
  }

  const initials = staff?.full_name
    ? staff.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'ST';

  return (
    <header className="flex h-16 items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        {/* Hamburger — opens the sidebar drawer on mobile/tablet */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="truncate text-base font-bold tracking-tight text-slate-900">{titleFor(pathname)}</div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <div className="flex items-center gap-2.5 rounded-full bg-slate-50 py-1 pl-1 pr-1 sm:pr-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-600 text-xs font-bold text-white">{initials}</span>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-semibold text-slate-800">{staff?.full_name ?? 'Staff'}</p>
            {staff?.role && <p className="text-[10px] capitalize text-slate-400">{staff.role}</p>}
          </div>
        </div>
        <button
          onClick={onLogout}
          aria-label="Log out"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
