import Link from 'next/link';
import { PackageSearch, ArrowLeft, Search } from 'lucide-react';

/**
 * Branded 404 page. Renders for unknown routes and for any `notFound()`
 * call (e.g. a product/order id that doesn't exist). Replaces Next.js's
 * default bare "404 | This page could not be found" screen.
 */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-surface-alt flex flex-col items-center justify-center px-4 text-center">
      <Link
        href="/"
        className="flex items-center gap-1 select-none mb-8"
        aria-label="GoSellr home"
      >
        <span className="text-2xl font-extrabold tracking-tight text-primary leading-none lowercase">
          gosellr
        </span>
        <span className="flex flex-col gap-0.5 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-pill bg-accent" />
          <span className="w-1.5 h-1.5 rounded-pill bg-accent" />
        </span>
      </Link>

      <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mb-6">
        <PackageSearch className="w-8 h-8 text-muted-foreground" />
      </div>

      <p className="text-sm font-semibold text-accent mb-2">404 &mdash; Page not found</p>
      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2">
        We couldn&rsquo;t find that page
      </h1>
      <p className="text-muted-foreground max-w-md mb-8">
        The page or product you&rsquo;re looking for doesn&rsquo;t exist, may have been
        moved, or is no longer available.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-pill bg-accent hover:bg-accent-600 text-accent-foreground font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
        <Link
          href="/browse"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-pill bg-background border border-border hover:bg-surface-alt text-foreground font-semibold text-sm transition-colors"
        >
          <Search className="w-4 h-4" /> Browse products
        </Link>
      </div>
    </main>
  );
}
