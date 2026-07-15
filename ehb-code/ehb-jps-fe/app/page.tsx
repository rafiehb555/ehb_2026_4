'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Loader2 } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';
import JpsLanding from '@/components/landing/jps-landing';

/**
 * Root page.
 *   Authenticated   → redirect to /dashboard
 *   Unauthenticated → render the public JPS landing page (Login with EHB)
 *
 * A `mounted` gate avoids a hydration mismatch (the token is read from
 * sessionStorage on the client only) and prevents flashing the landing to
 * already-signed-in users before the redirect runs.
 */
export default function RootPage() {
  const router = useRouter();
  const token = useAppSelector((s) => s.auth.access_token);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && token) router.replace('/dashboard');
  }, [mounted, token, router]);

  // Brief splash before hydration settles, and while a signed-in user is redirected.
  if (!mounted || token) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-white dark:bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-600 text-white">
            <Briefcase className="h-6 w-6" />
          </span>
          <Loader2 className="h-5 w-5 animate-spin text-primary-600" />
        </div>
      </div>
    );
  }

  return <JpsLanding />;
}
