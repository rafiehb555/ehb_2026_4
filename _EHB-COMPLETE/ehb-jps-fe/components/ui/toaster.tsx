'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

type ToastVariant = 'default' | 'success' | 'destructive';

interface ToastItem {
  id: number;
  title?: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastOptions {
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

let counter = 0;
let items: ToastItem[] = [];
const listeners = new Set<(items: ToastItem[]) => void>();

function emit() {
  for (const l of listeners) l(items);
}

function dismiss(id: number) {
  items = items.filter((t) => t.id !== id);
  emit();
}

// Imperative toast — callable from React components AND non-React modules
// (e.g. the RTK Query base-api error handler).
export function toast(opts: ToastOptions) {
  const id = ++counter;
  items = [
    ...items,
    { id, title: opts.title, description: opts.description, variant: opts.variant ?? 'default' },
  ];
  emit();
  const duration = opts.duration ?? 4000;
  if (typeof window !== 'undefined') {
    window.setTimeout(() => dismiss(id), duration);
  }
  return id;
}

const VARIANT_STYLES: Record<ToastVariant, string> = {
  default: 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100',
  success: 'border-green-200 dark:border-green-900/40 bg-green-50 dark:bg-green-950/40 text-green-900 dark:text-green-300',
  destructive: 'border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-300',
};

function VariantIcon({ variant }: { variant: ToastVariant }) {
  if (variant === 'success') return <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />;
  if (variant === 'destructive') return <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />;
  return <Info className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const listener = (next: ToastItem[]) => setToasts([...next]);
    listeners.add(listener);
    setToasts([...items]);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`flex items-start gap-3 rounded-lg border px-4 py-3 shadow-sm ${VARIANT_STYLES[t.variant]}`}
        >
          <span className="mt-0.5 shrink-0">
            <VariantIcon variant={t.variant} />
          </span>
          <div className="min-w-0 flex-1">
            {t.title && <p className="text-sm font-semibold leading-tight">{t.title}</p>}
            {t.description && <p className="mt-0.5 text-xs leading-snug opacity-80">{t.description}</p>}
          </div>
          <button
            onClick={() => dismiss(t.id)}
            className="shrink-0 rounded p-0.5 text-gray-400 dark:text-gray-500 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
