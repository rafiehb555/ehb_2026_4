'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCw, Home } from 'lucide-react';

/**
 * Route-segment error boundary. Catches errors thrown while rendering any
 * page under the app, so a crash shows recoverable fallback UI with a
 * "Try again" action instead of an unmounted white screen.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface for debugging. Swap for a real client logger when available.
    // eslint-disable-next-line no-console
    console.error('GoSellr render error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-surface-alt flex flex-col items-center justify-center px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2">
        Something went wrong
      </h1>
      <p className="text-muted-foreground max-w-md mb-8">
        An unexpected error stopped this page from loading. You can try again, or
        head back to the homepage.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-pill bg-accent hover:bg-accent-600 text-accent-foreground font-semibold text-sm transition-colors"
        >
          <RotateCw className="w-4 h-4" /> Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-pill bg-background border border-border hover:bg-surface-alt text-foreground font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" /> Back to home
        </Link>
      </div>

      {error?.digest && (
        <p className="mt-6 text-xs text-muted-foreground">
          Error reference: {error.digest}
        </p>
      )}
    </main>
  );
}
