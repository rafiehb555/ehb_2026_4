import { SignalSource, ReputationBand } from '@ehb/contracts';

/**
 * Default source weights — Vol 2 §4 (weight varies by industry/role/type; these are
 * the platform defaults). Products may override via config later.
 */
export const SOURCE_WEIGHTS: Record<SignalSource, number> = {
  performance: 1.0,
  rating: 0.8,
  work_quality: 0.9,
  research: 0.7,
  innovation: 0.7,
  collaboration: 0.6,
  learning: 0.5,
};

/** Neutral baseline; signals nudge up/down from here. */
export const BASE_SCORE = 50;

export interface Signal {
  source: SignalSource;
  value: number; // -1..1
  weight: number; // 0..1
}

/** score = clamp( BASE + Σ(value × weight × 10), 0, 100 ). Deterministic. */
export function computeScore(signals: Signal[]): number {
  const delta = signals.reduce((sum, s) => sum + s.value * s.weight * 10, 0);
  return Math.max(0, Math.min(100, Math.round(BASE_SCORE + delta)));
}

/** Bands — Vol 2 §4 / UPRE. */
export function bandFor(score: number): ReputationBand {
  if (score <= 20) return 'Beginner';
  if (score <= 40) return 'Developing';
  if (score <= 60) return 'Professional';
  if (score <= 80) return 'Advanced';
  if (score <= 95) return 'Expert';
  return 'Elite';
}

export const weightFor = (source: SignalSource): number => SOURCE_WEIGHTS[source];
