'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Grid2x2, ChevronDown, ChevronRight, ArrowLeft } from 'lucide-react';
import { getCategoryTree, categoryHref, type Category } from '@/lib/categories';

const TREE = getCategoryTree();

/**
 * "All Categories" trigger + 3-level category mega-menu.
 *
 * Desktop: three cascading columns — hover a top category to fill column 2,
 * hover a sub-category to fill column 3; click any item to browse it.
 * Mobile: a tap drill-down (top → sub → leaf) with a Back control.
 *
 * Fully data-driven from `getCategoryTree()`, so growing the taxonomy (or
 * swapping it for a backend source later) needs no changes here.
 */
export function CategoriesMegaMenu() {
  const [open, setOpen] = useState(false);
  const [topId, setTopId] = useState<string | undefined>(TREE[0]?.id);
  const [subId, setSubId] = useState<string | undefined>(TREE[0]?.children?.[0]?.id);
  const [mobilePath, setMobilePath] = useState<Category[]>([]);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const top = TREE.find((t) => t.id === topId) ?? TREE[0];
  const sub = top?.children?.find((s) => s.id === subId) ?? top?.children?.[0];

  // Reset selection each time the panel opens.
  useEffect(() => {
    if (!open) return;
    setTopId(TREE[0]?.id);
    setSubId(TREE[0]?.children?.[0]?.id);
    setMobilePath([]);
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  const mobileParent = mobilePath[mobilePath.length - 1];
  const mobileList = mobileParent ? mobileParent.children ?? [] : TREE;

  return (
    <div className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
      >
        <Grid2x2 className="w-4 h-4" />
        <span className="hidden sm:inline">All Categories</span>
        <span className="sm:hidden">Categories</span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          {/* Click-outside backdrop */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="fixed inset-0 z-40 bg-foreground/10 cursor-default"
            tabIndex={-1}
          />

          {/* Panel */}
          <div
            role="menu"
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 top-full mt-2 z-50 bg-card border border-border rounded-2xl shadow-lg overflow-hidden animate-fade-in
                       w-[88vw] max-w-sm md:w-[760px] md:max-w-[95vw]"
          >
            {/* ── Desktop: 3 cascading columns ───────────────────────────── */}
            <div className="hidden md:grid grid-cols-3">
              {/* Column 1 — top categories */}
              <ul className="py-2 max-h-[70vh] overflow-y-auto border-r border-border">
                {TREE.map((t) => {
                  const Icon = t.icon;
                  const active = t.id === top?.id;
                  return (
                    <li key={t.id}>
                      <Link
                        href={categoryHref(t)}
                        onClick={close}
                        onMouseEnter={() => { setTopId(t.id); setSubId(t.children?.[0]?.id); }}
                        onFocus={() => { setTopId(t.id); setSubId(t.children?.[0]?.id); }}
                        className={`flex items-center gap-2.5 px-4 py-2 text-sm transition-colors ${
                          active ? 'bg-surface-alt text-accent font-semibold' : 'text-foreground hover:bg-surface-alt'
                        }`}
                      >
                        {Icon && <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-accent' : 'text-muted-foreground'}`} />}
                        <span className="flex-1 truncate">{t.name}</span>
                        {t.children?.length ? <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Column 2 — sub-categories of the active top */}
              <ul className="py-2 max-h-[70vh] overflow-y-auto border-r border-border">
                {top?.children?.map((s) => {
                  const active = s.id === sub?.id;
                  return (
                    <li key={s.id}>
                      <Link
                        href={categoryHref(s)}
                        onClick={close}
                        onMouseEnter={() => setSubId(s.id)}
                        onFocus={() => setSubId(s.id)}
                        className={`flex items-center gap-2 px-4 py-1.5 text-sm transition-colors ${
                          active ? 'text-accent font-semibold' : 'text-foreground hover:text-accent'
                        }`}
                      >
                        <span className="flex-1 truncate">{s.name}</span>
                        {s.children?.length ? <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Column 3 — leaf categories of the active sub */}
              <ul className="py-2 max-h-[70vh] overflow-y-auto">
                {sub?.children?.map((leaf) => (
                  <li key={leaf.id}>
                    <Link
                      href={categoryHref(leaf)}
                      onClick={close}
                      className="block px-4 py-1.5 text-sm text-muted-foreground hover:text-accent transition-colors truncate"
                    >
                      {leaf.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Mobile: tap drill-down ──────────────────────────────────── */}
            <div className="md:hidden py-2 max-h-[70vh] overflow-y-auto">
              {mobileParent && (
                <div className="flex items-center gap-2 px-3 pb-2 mb-1 border-b border-border">
                  <button
                    type="button"
                    onClick={() => setMobilePath((p) => p.slice(0, -1))}
                    className="flex items-center gap-1.5 text-sm font-semibold text-accent"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <span className="text-sm font-semibold text-foreground truncate">{mobileParent.name}</span>
                </div>
              )}

              {mobileParent && (
                <Link
                  href={categoryHref(mobileParent)}
                  onClick={close}
                  className="block px-4 py-2 text-sm font-semibold text-accent hover:bg-surface-alt"
                >
                  View all {mobileParent.name}
                </Link>
              )}

              <ul>
                {mobileList.map((item) => {
                  const Icon = mobilePath.length === 0 ? item.icon : undefined;
                  return (
                    <li key={item.id}>
                      {item.children?.length ? (
                        <button
                          type="button"
                          onClick={() => setMobilePath((p) => [...p, item])}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:bg-surface-alt transition-colors text-left"
                        >
                          {Icon && <Icon className="w-4 h-4 shrink-0 text-muted-foreground" />}
                          <span className="flex-1 truncate">{item.name}</span>
                          <ChevronRight className="w-4 h-4 shrink-0 opacity-60" />
                        </button>
                      ) : (
                        <Link
                          href={categoryHref(item)}
                          onClick={close}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:bg-surface-alt transition-colors"
                        >
                          {Icon && <Icon className="w-4 h-4 shrink-0 text-muted-foreground" />}
                          <span className="flex-1 truncate">{item.name}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs">
              <p className="text-muted-foreground">All products SQ-verified</p>
              <Link
                href="/browse"
                onClick={close}
                className="text-accent font-semibold hover:text-accent-700 inline-flex items-center gap-1"
              >
                View all
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
