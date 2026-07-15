'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

/**
 * Lightweight custom dropdown (no extra deps) — replaces the native <select> so
 * the OPEN panel can be styled (rounded card, checkmark on the selected row,
 * hover highlight, dark mode), matching the PSS Select look.
 *
 * The panel is rendered in a PORTAL with fixed positioning, so it floats above
 * everything and is never clipped by a short page or a scrollable container
 * (the page no longer needs spare height beneath the control). Its max-height
 * is capped to the space left in the viewport, so it scrolls internally instead
 * of running off-screen. Closes on outside-click / Escape; follows the trigger
 * on scroll / resize.
 */
export function Select({
  value,
  onChange,
  options,
  placeholder = 'Select',
  className,
  buttonClassName,
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Position the panel just under the trigger when it opens.
  useEffect(() => {
    if (!open) return;
    const el = triggerRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const gap = 4;
      // Leave a comfortable gap below the panel so it never sits flush against
      // the bottom edge of the screen (desktop and mobile alike).
      const bottomSpace = 24;
      setPos({
        top: r.bottom + gap,
        left: r.left,
        width: r.width,
        maxHeight: Math.max(176, window.innerHeight - r.bottom - gap - bottomSpace),
      });
    }

    // Close on page scroll or window resize so the fixed panel never floats over
    // the navbar or drifts away from its trigger. Scrolling INSIDE the panel's
    // own option list is ignored so long lists stay scrollable.
    function onScroll(e: Event) {
      if (panelRef.current && e.target instanceof Node && panelRef.current.contains(e.target)) return;
      setOpen(false);
    }
    function onResize() {
      setOpen(false);
    }
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  // Close on outside-click / Escape.
  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const selected = options.find((o) => o.value === value);

  return (
    <div className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700/50',
          buttonClassName,
        )}
      >
        <span className={cn('truncate', !selected && 'text-gray-400 dark:text-gray-500')}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-gray-400 transition-transform dark:text-gray-500', open && 'rotate-180')} />
      </button>

      {open && pos &&
        createPortal(
          <div
            ref={panelRef}
            role="listbox"
            style={{ position: 'fixed', top: pos.top, left: pos.left, width: pos.width, maxHeight: pos.maxHeight }}
            className="z-[60] overflow-auto rounded-lg border border-gray-100 bg-white p-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
          >
            {options.map((o) => {
              const on = o.value === value;
              return (
                <button
                  key={o.value}
                  type="button"
                  role="option"
                  aria-selected={on}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors',
                    on
                      ? 'bg-teal-50 font-medium text-teal-700 dark:bg-teal-950/40 dark:text-teal-300'
                      : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800',
                  )}
                >
                  <Check className={cn('h-4 w-4 shrink-0', on ? 'opacity-100' : 'opacity-0')} />
                  <span className="truncate">{o.label}</span>
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
