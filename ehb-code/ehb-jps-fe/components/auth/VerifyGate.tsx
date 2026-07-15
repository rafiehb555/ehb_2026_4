'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { clearCredentials } from '@/lib/store/auth.slice';
import { currentTheme } from '@/lib/use-theme';

/**
 * Active per-page verification for SENSITIVE JPS pages. Re-checks the token
 * with a fresh GET /auth/me every time the page mounts and does NOT render the
 * content until it resolves:
 *   - pending / slow / blocked auth -> stay on the spinner (content stays hidden)
 *   - token rejected / missing      -> clear creds + redirect to EHB login
 *   - token valid                   -> render the children
 * (The dashboard layout already gates on token presence; this adds an active
 * backend check so a sensitive page never paints before auth is confirmed.)
 */
export function VerifyGate({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const tokenFromStore = useAppSelector((s) => s.auth.access_token);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    let active = true;
    const token =
      tokenFromStore ??
      (typeof window !== 'undefined' ? sessionStorage.getItem('jps_token') : null);

    const fail = () => {
      dispatch(clearCredentials());
      if (typeof window !== 'undefined') {
        const ehbUrl = process.env.NEXT_PUBLIC_EHB_URL ?? 'http://localhost:4000';
        window.location.href = `${ehbUrl}/login?redirect=jps&theme=${currentTheme()}`;
      }
    };

    if (!token) {
      fail();
      return;
    }

    const apiUrl = process.env.NEXT_PUBLIC_JPS_API_URL ?? 'http://localhost:3006';
    fetch(`${apiUrl}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!active) return;
        if (res.ok) setVerified(true);
        else fail();
      })
      .catch(() => {
        // Network / blocked — keep the content hidden (don't reveal sensitive data).
      });

    return () => {
      active = false;
    };
  }, [tokenFromStore, dispatch]);

  if (!verified) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Loader2 className="h-5 w-5 animate-spin text-teal-600 dark:text-teal-400" />
          Verifying access…
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
