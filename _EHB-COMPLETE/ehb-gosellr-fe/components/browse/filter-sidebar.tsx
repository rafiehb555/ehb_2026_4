'use client';

import { FilterSection } from './filter-section';
import { FacetGroup } from './facet-group';
import { getBrowseFacets } from '@/lib/browse-facets';

const FACETS = getBrowseFacets();

export interface PriceBucket {
  label: string;
  min?: number;
  max?: number;
}

export const PRICE_BUCKETS: PriceBucket[] = [
  { label: 'Under Rs 5,000', max: 5000 },
  { label: 'Rs 5,000 – 20,000', min: 5000, max: 20000 },
  { label: 'Rs 20,000 – 50,000', min: 20000, max: 50000 },
  { label: 'Rs 50,000 – 100,000', min: 50000, max: 100000 },
  { label: 'Over Rs 100,000', min: 100000 },
];

interface FilterSidebarProps {
  categories: { name: string; count: number }[];
  category?: string;
  onSelectCategory: (name?: string) => void;

  minInput: string;
  maxInput: string;
  setMinInput: (v: string) => void;
  setMaxInput: (v: string) => void;
  onApplyPrice: (e: React.FormEvent) => void;
  onSelectBucket: (min?: number, max?: number) => void;
  activeBucket?: string;

  status: 'approved' | 'all';
  onStatusChange: (s: 'approved' | 'all') => void;

  // Data-driven facets (dummy for now).
  facets: Record<string, string[]>;
  onToggleFacet: (key: string, value: string, single: boolean) => void;

  hasActiveFilters: boolean;
  onClearAll: () => void;
}

/** Faceted filter sidebar for the Browse page. */
export function FilterSidebar({
  categories, category, onSelectCategory,
  minInput, maxInput, setMinInput, setMaxInput, onApplyPrice, onSelectBucket, activeBucket,
  status, onStatusChange, facets, onToggleFacet, hasActiveFilters, onClearAll,
}: FilterSidebarProps) {
  const row = (active: boolean) =>
    `w-full flex items-center justify-between gap-2 text-left text-sm py-1 transition-colors ${
      active ? 'text-accent font-semibold' : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <div className="bg-card border border-border rounded-xl px-4 pb-2">
      <div className="flex items-center justify-between pt-3 pb-1">
        <h2 className="text-sm font-bold text-foreground">Filters</h2>
        {hasActiveFilters && (
          <button type="button" onClick={onClearAll} className="text-xs font-semibold text-accent hover:underline">
            Clear all
          </button>
        )}
      </div>

      {/* Category (real data) */}
      <FilterSection title="Category" defaultOpen>
        <button type="button" onClick={() => onSelectCategory(undefined)} className={row(!category)}>
          <span>All Categories</span>
        </button>
        {categories.map((c) => (
          <button key={c.name} type="button" onClick={() => onSelectCategory(c.name)} className={row(category === c.name)}>
            <span className="truncate">{c.name}</span>
            <span className="text-xs text-muted-foreground shrink-0">{c.count}</span>
          </button>
        ))}
        {categories.length === 0 && <p className="text-xs text-muted-foreground">No categories yet.</p>}
      </FilterSection>

      {/* Data-driven facets (dummy) */}
      {FACETS.map((f) => (
        <FacetGroup
          key={f.key}
          facet={f}
          selected={facets[f.key] ?? []}
          onToggle={(value) => onToggleFacet(f.key, value, !!f.single)}
        />
      ))}

      {/* Price (real data) */}
      <FilterSection title="Price">
        <ul className="space-y-1">
          {PRICE_BUCKETS.map((b) => (
            <li key={b.label}>
              <button type="button" onClick={() => onSelectBucket(b.min, b.max)} className={row(activeBucket === b.label)}>
                <span>{b.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={onApplyPrice} className="flex items-center gap-1.5 pt-2">
          <input
            type="number" min="0" inputMode="numeric" value={minInput}
            onChange={(e) => setMinInput(e.target.value)} placeholder="Min" aria-label="Minimum price"
            className="w-full h-9 rounded-md border border-border bg-surface-alt px-2.5 text-sm outline-none focus:border-accent transition-colors"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <input
            type="number" min="0" inputMode="numeric" value={maxInput}
            onChange={(e) => setMaxInput(e.target.value)} placeholder="Max" aria-label="Maximum price"
            className="w-full h-9 rounded-md border border-border bg-surface-alt px-2.5 text-sm outline-none focus:border-accent transition-colors"
          />
          <button type="submit" className="h-9 px-3 rounded-md bg-accent text-accent-foreground text-xs font-semibold hover:bg-accent-600 transition-colors shrink-0">
            Go
          </button>
        </form>
      </FilterSection>

      {/* Verification (real data) */}
      <FilterSection title="Verification">
        <button type="button" onClick={() => onStatusChange('approved')} className={row(status === 'approved')}>
          <span>SQ-Verified only</span>
        </button>
        <button type="button" onClick={() => onStatusChange('all')} className={row(status === 'all')}>
          <span>All products</span>
        </button>
      </FilterSection>
    </div>
  );
}
