'use client';

import { useCallback, useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  useGetProductsQuery, useGetCategoriesQuery,
  type ProductSort, type ProductStatusFilter,
} from '@/lib/store/api/products.api';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { ProductCard } from '@/components/product/product-card';
import { FilterSidebar, PRICE_BUCKETS } from '@/components/browse/filter-sidebar';
import { ActiveFilters, type FilterChip } from '@/components/browse/active-filters';
import { facetOptionLabel, isSingleFacet, readFacetSelections } from '@/lib/browse-facets';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { getErrorMessage } from '@/lib/utils/api-error';
import { ShoppingBag, Search, SlidersHorizontal, X } from 'lucide-react';

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 200;

const SORT_OPTIONS: ReadonlyArray<{ value: ProductSort | 'default'; label: string }> = [
  { value: 'default', label: 'Default' },
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Popular' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

function parsePrice(value: string): number | undefined {
  if (!value.trim()) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

function priceLabel(min: string, max: string): string {
  const lo = min ? Number(min).toLocaleString() : '';
  const hi = max ? Number(max).toLocaleString() : '';
  if (min && max) return `Rs ${lo} – ${hi}`;
  if (min) return `Over Rs ${lo}`;
  if (max) return `Under Rs ${hi}`;
  return '';
}

function BrowseContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sellerId = searchParams.get('seller_id') ?? undefined;

  const [category, setCategory] = useState<string | undefined>(searchParams.get('category') ?? undefined);
  const [sort, setSort] = useState<ProductSort | undefined>((searchParams.get('sort') as ProductSort | null) ?? undefined);
  const [status, setStatus] = useState<ProductStatusFilter>(searchParams.get('status') === 'approved' ? 'approved' : 'all');
  const [minInput, setMinInput] = useState(searchParams.get('min_price') ?? '');
  const [maxInput, setMaxInput] = useState(searchParams.get('max_price') ?? '');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [facets, setFacets] = useState<Record<string, string[]>>(() => readFacetSelections((k) => searchParams.get(k)));

  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '');
  const searchTerm = useDebounce(searchInput.trim(), SEARCH_DEBOUNCE_MS);

  // Re-hydrate from the URL when it changes externally (mega-menu, back/forward).
  useEffect(() => {
    setCategory(searchParams.get('category') ?? undefined);
    setSort((searchParams.get('sort') as ProductSort | null) ?? undefined);
    setStatus(searchParams.get('status') === 'approved' ? 'approved' : 'all');
    setMinInput(searchParams.get('min_price') ?? '');
    setMaxInput(searchParams.get('max_price') ?? '');
    setSearchInput(searchParams.get('q') ?? '');
    setFacets(readFacetSelections((k) => searchParams.get(k)));
    setPage(1);
  }, [searchParams]);

  const { data: categoriesData } = useGetCategoriesQuery();
  const categories = categoriesData ?? [];

  const { data, isLoading, isFetching, isError, error, refetch } = useGetProductsQuery({
    category,
    q: searchTerm || undefined,
    sort,
    status,
    seller_id: sellerId,
    min_price: parsePrice(minInput),
    max_price: parsePrice(maxInput),
    page,
    limit: PAGE_SIZE,
  });
  const products = data?.data ?? [];
  const totalPages = data?.total_pages ?? 1;

  const pushUrl = useCallback(
    (overrides: Partial<{ category?: string; sort?: ProductSort; status: ProductStatusFilter; minPrice: string; maxPrice: string; q: string; facets: Record<string, string[]> }> = {}) => {
      const params = new URLSearchParams();
      const cat = 'category' in overrides ? overrides.category : category;
      const srt = 'sort' in overrides ? overrides.sort : sort;
      const sts = 'status' in overrides ? overrides.status : status;
      const lo = overrides.minPrice ?? minInput;
      const hi = overrides.maxPrice ?? maxInput;
      const term = (overrides.q ?? searchInput).trim();
      if (cat) params.set('category', cat);
      if (term) params.set('q', term);
      if (srt) params.set('sort', srt);
      if (lo) params.set('min_price', lo);
      if (hi) params.set('max_price', hi);
      if (sts === 'approved') params.set('status', 'approved');
      if (sellerId) params.set('seller_id', sellerId);
      const fac = overrides.facets ?? facets;
      for (const [k, vals] of Object.entries(fac)) {
        if (vals.length) params.set(k, vals.join(','));
      }
      const qs = params.toString();
      router.push(`/browse${qs ? `?${qs}` : ''}`);
    },
    [category, sort, status, minInput, maxInput, searchInput, sellerId, facets, router],
  );

  const onSelectCategory = (name?: string) => { setCategory(name); setPage(1); pushUrl({ category: name }); setMobileFiltersOpen(false); };
  const onSortChange = (value: string) => { const next = value === 'default' ? undefined : (value as ProductSort); setSort(next); setPage(1); pushUrl({ sort: next }); };
  const onStatusChange = (s: ProductStatusFilter) => { setStatus(s); setPage(1); pushUrl({ status: s }); };
  const onApplyPrice = (e: React.FormEvent) => { e.preventDefault(); setPage(1); pushUrl({ minPrice: minInput, maxPrice: maxInput }); };
  const onSelectBucket = (min?: number, max?: number) => {
    const lo = min != null ? String(min) : '';
    const hi = max != null ? String(max) : '';
    setMinInput(lo); setMaxInput(hi); setPage(1);
    pushUrl({ minPrice: lo, maxPrice: hi });
  };
  const onSearchSubmit = (e: React.FormEvent) => { e.preventDefault(); setPage(1); pushUrl({ q: searchInput }); };

  const toggleFacet = (key: string, value: string, single: boolean) => {
    const next = { ...facets };
    const cur = next[key] ?? [];
    next[key] = single
      ? (cur.includes(value) ? [] : [value])
      : (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]);
    if (next[key].length === 0) delete next[key];
    setFacets(next);
    setPage(1);
    pushUrl({ facets: next });
  };

  const clearAll = useCallback(() => {
    setCategory(undefined); setSort(undefined); setStatus('all');
    setMinInput(''); setMaxInput(''); setSearchInput(''); setFacets({}); setPage(1);
    const params = new URLSearchParams();
    if (sellerId) params.set('seller_id', sellerId);
    const qs = params.toString();
    router.push(`/browse${qs ? `?${qs}` : ''}`);
  }, [sellerId, router]);

  const activeBucket = PRICE_BUCKETS.find(
    (b) => String(b.min ?? '') === minInput && String(b.max ?? '') === maxInput,
  )?.label;

  const hasActiveFilters = Boolean(
    category || sort || minInput || maxInput || searchInput || status === 'approved' || Object.keys(facets).length > 0,
  );

  // Applied-filter chips.
  const chips: FilterChip[] = [];
  if (category) chips.push({ key: 'category', label: category, onRemove: () => onSelectCategory(undefined) });
  if (minInput || maxInput) chips.push({ key: 'price', label: priceLabel(minInput, maxInput), onRemove: () => onSelectBucket(undefined, undefined) });
  if (status === 'approved') chips.push({ key: 'status', label: 'Verified only', onRemove: () => onStatusChange('all') });
  if (sort) chips.push({ key: 'sort', label: SORT_OPTIONS.find((o) => o.value === sort)?.label ?? sort, onRemove: () => onSortChange('default') });
  if (searchTerm) chips.push({ key: 'q', label: `“${searchTerm}”`, onRemove: () => { setSearchInput(''); setPage(1); pushUrl({ q: '' }); } });
  for (const [key, vals] of Object.entries(facets)) {
    for (const v of vals) {
      chips.push({ key: `${key}:${v}`, label: facetOptionLabel(key, v), onRemove: () => toggleFacet(key, v, isSingleFacet(key)) });
    }
  }

  const sidebarProps = {
    categories, category, onSelectCategory,
    minInput, maxInput, setMinInput, setMaxInput, onApplyPrice, onSelectBucket, activeBucket,
    status, onStatusChange, facets, onToggleFacet: toggleFacet, hasActiveFilters, onClearAll: clearAll,
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 flex-wrap">
        <ShoppingBag className="h-6 w-6 text-accent" />
        <h1 className="text-2xl font-bold text-foreground">Browse Products</h1>
        {data && (
          <span className="text-sm text-muted-foreground">
            ({data.total.toLocaleString()} {status === 'approved' ? 'SQ-verified ' : ''}product{data.total !== 1 ? 's' : ''})
          </span>
        )}
      </div>

      {/* Top bar: search + sort + mobile filters trigger.
          Stacks on phones (search full-width, then sort+Filters) → single row from sm up. */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <form onSubmit={onSearchSubmit} className="w-full sm:flex-1 min-w-0 flex items-center bg-surface-alt border border-border rounded-pill h-10 pl-3.5 pr-1 gap-2 focus-within:border-accent transition-colors">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            type="text" value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products" aria-label="Search products"
            className="flex-1 min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button type="submit" className="px-3 h-8 rounded-pill bg-accent text-accent-foreground text-xs font-semibold hover:bg-accent-600 transition-colors shrink-0">
            Search
          </button>
        </form>

        <div className="flex items-center gap-2 sm:gap-3">
          <Select value={sort ?? 'default'} onValueChange={onSortChange}>
            <SelectTrigger className="flex-1 sm:w-40 sm:flex-none"><SelectValue placeholder="Sort by" /></SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>

          <button
            type="button" onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden inline-flex items-center gap-1.5 h-10 px-3 rounded-pill border border-border text-sm font-semibold text-foreground shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {chips.length > 0 && <ActiveFilters chips={chips} onClearAll={clearAll} />}

      {/* Sidebar + results */}
      <div className="flex gap-6 items-start">
        <aside className="hidden md:block w-60 shrink-0 sticky top-20">
          <FilterSidebar {...sidebarProps} />
        </aside>

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-72 w-full rounded-lg" />)}
            </div>
          ) : isError ? (
            <ErrorState
              title="Couldn’t load products"
              message={getErrorMessage(error)}
              onRetry={refetch}
            />
          ) : products.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <ShoppingBag className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">{searchTerm ? `No products match "${searchTerm}"` : 'No products found'}</p>
              <p className="text-sm">{hasActiveFilters ? 'Try adjusting or clearing your filters.' : 'Check back soon as sellers add products.'}</p>
            </div>
          ) : (
            <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 transition-opacity ${isFetching ? 'opacity-60' : ''}`}>
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center gap-2 justify-center pt-6">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <span className="text-sm">{page} / {totalPages}</span>
              <Button variant="outline" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-foreground/30" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-xs bg-background overflow-y-auto p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-foreground">Filters</h2>
              <button type="button" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters"><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <FilterSidebar {...sidebarProps} />
            <button
              type="button" onClick={() => setMobileFiltersOpen(false)}
              className="w-full mt-4 h-11 rounded-pill bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent-600 transition-colors"
            >
              Show results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-lg" />)}
      </div>
    }>
      <BrowseContent />
    </Suspense>
  );
}
