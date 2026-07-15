'use client';

import { AlertTriangle, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  /** Headline. Defaults to a generic "Couldn’t load" message. */
  title?: string;
  /** Detailed, human-readable cause — pass getErrorMessage(error) here. */
  message?: string;
  /** When provided, renders a "Try again" button wired to this handler. */
  onRetry?: () => void;
  className?: string;
}

/**
 * Section-level error UI for failed data fetches. Distinct from an empty
 * state: this means "we tried and it failed," and offers a retry — never
 * shown when a list is simply empty.
 */
export function ErrorState({
  title = 'Couldn’t load this content',
  message = 'Something went wrong. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center text-center py-16 px-4',
        className,
      )}
    >
      <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
        <AlertTriangle className="w-7 h-7 text-destructive" />
      </div>
      <p className="text-lg font-semibold text-foreground mb-1">{title}</p>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-pill bg-accent hover:bg-accent-600 text-accent-foreground font-semibold text-sm transition-colors"
        >
          <RotateCw className="w-4 h-4" /> Try again
        </button>
      )}
    </div>
  );
}
