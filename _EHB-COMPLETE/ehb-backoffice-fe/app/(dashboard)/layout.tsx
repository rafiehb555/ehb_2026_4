'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { useGetMeQuery } from '@/lib/store/api/auth.api';
import { clearCredentials, setCredentials } from '@/lib/store/auth.slice';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.access_token);
  const staff = useAppSelector((s) => s.auth.staff);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // `access_token` is seeded from sessionStorage, which only exists on the client.
  // On the server `token` is always null, so the server renders one thing and the
  // first client paint another -> hydration mismatch. Defer all token-based
  // branching until after mount so server + first client render are identical.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Token survives in sessionStorage across reloads, but state.staff resets to
  // null on hydration, so role gates silently fail until we re-fetch /me.
  const { data: me, error: meError } = useGetMeQuery(undefined, {
    skip: !token || !!staff,
  });

  useEffect(() => {
    if (hydrated && !token) router.replace('/login');
  }, [hydrated, token, router]);

  useEffect(() => {
    if (me && token) {
      dispatch(setCredentials({ staff: me, access_token: token }));
    }
  }, [me, token, dispatch]);

  useEffect(() => {
    if (meError && typeof meError === 'object' && 'status' in meError && meError.status === 401) {
      dispatch(clearCredentials());
      router.replace('/login');
    }
  }, [meError, dispatch, router]);

  // First paint (server + pre-hydration client): identical neutral shell so
  // React's hydration check passes. Token-based UI renders only after mount.
  if (!hydrated) {
    return <div className="flex h-screen overflow-hidden bg-slate-50" />;
  }

  if (!token) return null;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setMobileNavOpen(true)} />
        <main className="relative flex-1 overflow-y-auto bg-slate-50 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
