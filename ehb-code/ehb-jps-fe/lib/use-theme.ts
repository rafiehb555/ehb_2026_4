'use client';

import { flushSync } from 'react-dom';
import { useSyncExternalStore } from 'react';

/**
 * Tiny theme store (no extra deps) — same useSyncExternalStore pattern as the
 * other JPS stores. The `dark` class on <html> is the single source of truth;
 * it is set BEFORE paint by the inline script in app/layout.tsx (no flash), and
 * this store reads/toggles it and persists the choice to localStorage.
 *
 * Switching light/dark runs through the View Transitions API: the browser
 * crossfades two COMPLETE page snapshots on the compositor, so the change
 * dissolves cleanly instead of repainting element-by-element (which flashed
 * white borders and janked on heavy pages). Falls back to an instant swap where
 * the API is unavailable or the user prefers reduced motion.
 */
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'jps_theme';
const listeners = new Set<() => void>();

// The View Transitions API isn't in every TS lib.dom yet — narrow it locally.
type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

// Server (and the very first client render) must agree → always 'light' here.
// Components that show theme-specific UI gate on a mounted flag to avoid a
// hydration mismatch when the no-flash script has already applied 'dark'.
function getServerSnapshot(): Theme {
  return 'light';
}

// Flip the <html> class, persist, and notify subscribers (the topbar/landing
// icon). The caller wraps this in flushSync so the icon lands in the same paint.
function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* localStorage unavailable — class still toggles for this session */
  }
  emit();
}

export function setTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;

  // Flip the class + the icon together, forced synchronously, so the View
  // Transition captures the finished light/dark frame in a single snapshot.
  const commit = () => flushSync(() => applyTheme(theme));

  const doc = document as ViewTransitionDocument;
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // Crossfade the whole page between two COMPLETE snapshots (GPU-composited),
  // so light/dark dissolves cleanly instead of flashing white borders or
  // repainting region-by-region (sidebar lagging the content). Instant swap
  // where the API is unavailable or the user asked for reduced motion.
  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(commit);
  } else {
    commit();
  }
}

export function toggleTheme(): void {
  setTheme(getSnapshot() === 'dark' ? 'light' : 'dark');
}

/**
 * Current theme read straight from the DOM (non-hook). Use this when building
 * the EHB SSO redirect URL so the EHB login/checking-session matches whatever
 * theme JPS is currently in (e.g. dark JPS → dark EHB login).
 */
export function currentTheme(): Theme {
  return getSnapshot();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
