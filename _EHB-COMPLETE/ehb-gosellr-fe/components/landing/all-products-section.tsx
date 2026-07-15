'use client';

import { useState } from 'react';
import { useGetProductsQuery, type Product } from '@/lib/store/api/products.api';
import { ProductCardMini } from '@/components/landing/product-card-mini';
import { SectionHeader } from '@/components/landing/section-header';
import { Package, ChevronRight, Info, AlertTriangle, RotateCw } from 'lucide-react';

interface AllProductsSectionProps {
  onAddToCart: (product: Product) => void;
}

/**
 * "All Products" grid — every active product (verified + pending) with an
 * SQ-verified-only toggle and pagination. Extracted from the landing page so
 * it can sit anywhere in the page order and be reused. Page size is bounded
 * (24) so the query stays fast at scale.
 */
export function AllProductsSection({ onAddToCart }: AllProductsSectionProps) {
  const [allPage, setAllPage] = useState(1);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const ALL_PAGE_SIZE = 24;
  const all = useGetProductsQuery({
    limit: ALL_PAGE_SIZE,
    page: allPage,
    sort: 'newest',
    status: verifiedOnly ? 'approved' : 'all',
  });
  const allProducts = all.data?.data ?? [];
  const allTotal = all.data?.total ?? 0;
  const totalPages = all.data?.total_pages ?? 1;

  return (
    <section className="max-w-[1320px] mx-auto px-4 md:px-6 mt-10 md:mt-12">
      <SectionHeader
        title={allTotal > 0 ? `All Products (${allTotal.toLocaleString()})` : 'All Products'}
        subtitle={
          verifiedOnly
            ? 'Showing SQ-verified products only'
            : 'Every product on GoSellr — verified and pending'
        }
        viewAllHref="/browse"
        viewAllLabel="Open browse"
      />

      {/* Verified-only toggle */}
      <div className="flex items-center justify-between mb-4 -mt-1 flex-wrap gap-3">
        <label className="inline-flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => { setVerifiedOnly(e.target.checked); setAllPage(1); }}
            className="rounded border-border text-accent focus:ring-ring"
          />
          <span>Show SQ-verified only</span>
        </label>
        {!verifiedOnly && (
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            Some items are still pending verification — buy at your discretion.
          </p>
        )}
      </div>

      {all.isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="aspect-square bg-surface-alt animate-pulse-soft" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-surface-alt rounded animate-pulse-soft" />
                <div className="h-3 bg-surface-alt rounded w-2/3 animate-pulse-soft" />
                <div className="h-4 bg-surface-alt rounded w-1/2 animate-pulse-soft" />
              </div>
            </div>
          ))}
        </div>
      ) : all.isError ? (
        <div className="bg-card border border-dashed border-destructive/40 rounded-xl p-10 text-center">
          <AlertTriangle className="w-10 h-10 mx-auto mb-3 text-destructive opacity-80" />
          <p className="text-sm font-medium text-foreground">Couldn&rsquo;t load products</p>
          <p className="text-xs mt-1 text-muted-foreground">
            Please check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => all.refetch()}
            className="mt-4 inline-flex items-center gap-2 h-9 px-4 rounded-pill bg-accent hover:bg-accent-600 text-accent-foreground font-semibold text-xs transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" /> Try again
          </button>
        </div>
      ) : allProducts.length === 0 ? (
        <div className="bg-card border border-dashed border-border rounded-xl p-10 text-center text-muted-foreground">
          <Package className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm">
            {verifiedOnly
              ? 'No SQ-verified products yet.'
              : 'No active products in the catalog yet.'}
          </p>
          <p className="text-xs mt-1 opacity-70">
            {verifiedOnly
              ? 'Try unchecking the verified-only filter to see pending products.'
              : 'When sellers add products, they will show up here immediately.'}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {allProducts.map((p) => (
              <ProductCardMini
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                showVerificationBadge
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setAllPage((p) => Math.max(1, p - 1))}
                disabled={allPage === 1}
                className="px-4 h-9 rounded-pill border border-border text-sm font-semibold text-foreground hover:bg-surface-alt disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-sm text-muted-foreground">
                Page <span className="font-semibold text-foreground">{allPage}</span> of {totalPages}
              </span>
              <button
                onClick={() => setAllPage((p) => Math.min(totalPages, p + 1))}
                disabled={allPage >= totalPages}
                className="px-4 h-9 rounded-pill border border-border text-sm font-semibold text-foreground hover:bg-surface-alt disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
              <a href="/browse" className="ml-1 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-700">
                Open full browse
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </>
      )}
    </section>
  );
}
