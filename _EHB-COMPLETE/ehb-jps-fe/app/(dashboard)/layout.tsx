'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';
import { OfflineBanner } from '@/components/ui/offline-banner';
import { NavigationLoader } from '@/components/layout/navigation-loader';
import { useAppSelector } from '@/lib/store/hooks';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useAppSelector((s) => s.auth.access_token);
  // `mounted` starts false so the first render (server + client) is identical.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!token) {
      // No session → show the public JPS landing (which offers "Login with EHB").
      router.replace('/');
    }
  }, [mounted, token, router]);

  if (!mounted) {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-50/80 dark:bg-gray-950">
        <div className="hidden w-[230px] shrink-0 border-r border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900 lg:block" />
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="h-16 border-b border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900" />
          <main className="relative flex-1 overflow-y-auto">
            <div className="p-6">{children}</div>
          </main>
        </div>
      </div>
    );
  }

  // No token (just logged out, or unauthenticated landing here): show a spinner
  // instead of a blank screen while the redirect / cross-origin login page loads
  // — on a slow network that gap was rendering as a blank page.
  if (!token) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50/80 dark:bg-gray-950">
        <Loader2 className="h-6 w-6 animate-spin text-teal-600 dark:text-teal-400" />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-50/80 dark:bg-gray-950">
      {/* Full-width offline banner - spans above sidebar + content */}
      <OfflineBanner />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Fixed sidebar */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <Topbar />
          <main className="relative flex-1 overflow-y-auto">
            <NavigationLoader />
            <div className="p-4 sm:p-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
