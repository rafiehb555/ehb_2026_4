'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileQuestion } from 'lucide-react';

/**
 * Custom 404 page. Replaces Next.js' bare default so the user always has a
 * clear way back (dashboard or browser-back) instead of a dead end.
 */
export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-50 p-6 text-center dark:bg-gray-950">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500">
        <FileQuestion className="h-7 w-7" />
      </div>
      <div className="space-y-2">
        <p className="text-5xl font-bold text-gray-900 dark:text-gray-100">404</p>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Page not found</h1>
        <p className="max-w-md text-sm text-gray-500 dark:text-gray-400">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/dashboard"
          className="inline-flex items-center rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          Go to dashboard
        </Link>
        <button
          onClick={() => router.back()}
          className="rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          Go back
        </button>
      </div>
    </div>
  );
}
