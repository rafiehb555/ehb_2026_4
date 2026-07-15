'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { FilterSection } from './filter-section';
import type { Facet } from '@/lib/browse-facets';

/** Renders one facet (checkbox / rating / color) inside a collapsible section. */
export function FacetGroup({
  facet,
  selected,
  onToggle,
}: {
  facet: Facet;
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const isSel = (v: string) => selected.includes(v);

  let options = facet.options;
  if (facet.searchable && query.trim()) {
    const q = query.toLowerCase();
    options = options.filter((o) => o.label.toLowerCase().includes(q));
  }
  const limit = facet.collapsedCount ?? options.length;
  const visible = expanded ? options : options.slice(0, limit);

  return (
    <FilterSection title={facet.title} defaultOpen={facet.defaultOpen ?? false}>
      {facet.searchable && (
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${facet.title}`}
          aria-label={`Search ${facet.title}`}
          className="w-full h-8 mb-1 rounded-md border border-border bg-surface-alt px-2.5 text-xs outline-none focus:border-accent transition-colors"
        />
      )}

      {facet.type === 'color' ? (
        <div className="flex flex-wrap gap-2 pt-1">
          {visible.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => onToggle(o.value)}
              title={`${o.label}${o.count != null ? ` (${o.count})` : ''}`}
              aria-label={o.label}
              aria-pressed={isSel(o.value)}
              className={`w-7 h-7 rounded-full border transition ${
                isSel(o.value) ? 'border-accent ring-2 ring-accent/40' : 'border-border hover:border-accent/60'
              }`}
              style={{ background: o.color }}
            />
          ))}
        </div>
      ) : facet.type === 'rating' ? (
        <ul className="space-y-1">
          {visible.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                onClick={() => onToggle(o.value)}
                aria-pressed={isSel(o.value)}
                className={`w-full flex items-center justify-between text-sm py-1 transition-colors ${
                  isSel(o.value) ? 'font-semibold' : ''
                }`}
              >
                <span className="flex items-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i <= Number(o.value) ? 'fill-warning text-warning' : 'fill-surface-muted text-surface-muted'}`}
                    />
                  ))}
                  <span className={`ml-1.5 text-xs ${isSel(o.value) ? 'text-accent' : 'text-muted-foreground'}`}>&amp; Up</span>
                </span>
                {o.count != null && <span className="text-xs text-muted-foreground">{o.count.toLocaleString()}</span>}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="space-y-1">
          {visible.map((o) => (
            <li key={o.value}>
              <label className="flex items-center gap-2 text-sm cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={isSel(o.value)}
                  onChange={() => onToggle(o.value)}
                  className="rounded border-border text-accent focus:ring-ring"
                />
                <span className={`flex-1 truncate ${isSel(o.value) ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                  {o.label}
                </span>
                {o.count != null && <span className="text-xs text-muted-foreground">{o.count.toLocaleString()}</span>}
              </label>
            </li>
          ))}
          {visible.length === 0 && <li className="text-xs text-muted-foreground">No matches.</li>}
        </ul>
      )}

      {!query && options.length > limit && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="text-xs font-semibold text-accent hover:underline pt-1.5"
        >
          {expanded ? 'View less' : `View more (${options.length - limit})`}
        </button>
      )}
    </FilterSection>
  );
}
