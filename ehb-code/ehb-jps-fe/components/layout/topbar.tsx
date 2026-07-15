'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Mail, ChevronDown, LogOut, Sun, Moon, Menu } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { clearCredentials } from '@/lib/store/auth.slice';
import { NavDropdown } from '@/components/layout/nav-dropdown';
import { useTheme, toggleTheme } from '@/lib/use-theme';
import { useMobileSidebar } from '@/lib/use-mobile-sidebar';

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'My Profiles', subtitle: 'Manage your professional profiles' },
  '/profiles': { title: 'My Profiles', subtitle: 'Manage your professional profiles' },
  '/settings': { title: 'Settings', subtitle: 'Your account settings' },
  '/support': { title: 'Support', subtitle: 'Help and frequently asked questions' },
};

function getPageMeta(pathname: string): { title: string; subtitle: string } {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  for (const [path, meta] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(path + '/')) return meta;
  }
  return { title: 'JPS', subtitle: 'Job Providing Service' };
}

const iconTriggerClass =
  'flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 text-gray-400 transition-colors hover:bg-gray-50 hover:text-gray-600 dark:border-gray-700 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300';

const panelClass =
  'absolute right-0 mt-2 w-64 rounded-lg border border-gray-100 bg-white p-1 shadow-lg z-50 dark:border-gray-700 dark:bg-gray-900';

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const theme = useTheme();
  const { openSidebar } = useMobileSidebar();
  const [mounted, setMounted] = useState(false);
  // Mobile-only: Messages / Notifications live inside the account dropdown and
  // reveal their data on click (the desktop has them as standalone dropdowns).
  const [msgOpen, setMsgOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { title, subtitle } = getPageMeta(pathname);

  const initials = user?.full_name
    ? user.full_name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  function handleLogout() {
    // Clear creds and go to the public JPS landing — same as the sidebar. Going
    // to the EHB login instead would auto-bounce back (EHB session still valid)
    // and silently re-log the user in. The dashboard layout shows a spinner (not
    // a blank screen) during the brief redirect.
    dispatch(clearCredentials());
    router.replace('/');
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — opens the mobile sidebar drawer (mobile only) */}
        <button
          onClick={openSidebar}
          aria-label="Open menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold leading-tight text-gray-900 dark:text-gray-100">{title}</h1>
          <p className="truncate text-xs leading-tight text-gray-400 dark:text-gray-500">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={mounted && theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
          className={iconTriggerClass}
        >
          {mounted && theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Messages + Notifications — separate icons on tablet/desktop only.
            On mobile they live inside the account dropdown below. */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Messages */}
          <NavDropdown
            triggerLabel="Messages"
            triggerClassName={iconTriggerClass}
            trigger={<Mail className="h-4 w-4" />}
            panelClassName={panelClass}
          >
            <div className="border-b border-gray-100 px-3 py-2 dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Messages</p>
            </div>
            <div className="px-3 py-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">No new messages</p>
            </div>
          </NavDropdown>

          {/* Notifications */}
          <NavDropdown
            triggerLabel="Notifications"
            triggerClassName={iconTriggerClass}
            trigger={<Bell className="h-4 w-4" />}
            panelClassName={panelClass}
          >
            <div className="border-b border-gray-100 px-3 py-2 dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Notifications</p>
            </div>
            <div className="px-3 py-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">No new notifications</p>
            </div>
          </NavDropdown>

          {/* Divider */}
          <div className="mx-1 h-6 w-px bg-gray-100 dark:bg-gray-700" />
        </div>

        {/* User */}
        {user && (
          <NavDropdown
            triggerLabel="Account"
            triggerClassName="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-200 dark:focus-visible:ring-gray-700"
            trigger={
              <>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
                  {initials}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-semibold leading-tight text-gray-800 dark:text-gray-100">{user.full_name}</span>
                  <span className="block max-w-[140px] truncate text-[10px] leading-tight text-gray-400 dark:text-gray-500">{user.email}</span>
                </span>
              </>
            }
            panelClassName={panelClass}
          >
            <div className="border-b border-gray-100 px-3 py-2 dark:border-gray-700">
              <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">{user.full_name}</p>
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
            </div>

            {/* Messages + Notifications — mobile only (their topbar icons are hidden < md).
                Click a row to reveal its data; stopPropagation keeps the account
                dropdown open (the panel otherwise closes on any inner click). */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setMsgOpen((o) => !o); }}
                className="flex w-full items-center justify-between gap-2 border-b border-gray-100 px-3 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
              >
                <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-gray-400 dark:text-gray-500" /> Messages</span>
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform dark:text-gray-500 ${msgOpen ? 'rotate-180' : ''}`} />
              </button>
              {msgOpen && (
                <div className="border-b border-gray-100 px-3 py-3 pl-9 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  No new messages
                </div>
              )}

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setNotifOpen((o) => !o); }}
                className="flex w-full items-center justify-between gap-2 border-b border-gray-100 px-3 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
              >
                <span className="flex items-center gap-2"><Bell className="h-4 w-4 text-gray-400 dark:text-gray-500" /> Notifications</span>
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform dark:text-gray-500 ${notifOpen ? 'rotate-180' : ''}`} />
              </button>
              {notifOpen && (
                <div className="border-b border-gray-100 px-3 py-3 pl-9 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
                  No new notifications
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </NavDropdown>
        )}
      </div>
    </header>
  );
}
