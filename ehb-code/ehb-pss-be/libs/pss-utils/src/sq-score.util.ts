import { SqLevel, SQ_LEVEL_LABELS } from '@ehb-pss/types';

/**
 * SQ Score Utilities
 *
 * Pure helpers for SQ score calculation — no business logic, no DB access.
 * Business logic lives in the sq-engine module service.
 */

/**
 * Maps a criteria-met percentage (0–100) to the highest achievable SQ level.
 *
 * Tier thresholds (full sequential ladder SQ1–SQ10):
 *   < 10%   → null  (too few criteria met — not eligible)
 *   10–19%  → SQ1   Iron
 *   20–29%  → SQ2   Bronze
 *   30–39%  → SQ3   Copper
 *   40–49%  → SQ4   Silver
 *   50–59%  → SQ5   Gold
 *   60–69%  → SQ6   Platinum
 *   70–79%  → SQ7   Titanium
 *   80–84%  → SQ8   Diamond
 *   85–89%  → SQ9   Obsidian
 *   90–100% → SQ10  Mythic
 *
 * These thresholds apply to the SQ LEVEL assignment only.
 * Routing (auto / franchise / EDR) is governed by platform_rules,
 * not by these thresholds — that is rule-engine's job.
 *
 * @param criteriaMetPercent - Number from 0 to 100
 * @returns SqLevel or null if below minimum eligibility
 */
export function calculateSqLevel(criteriaMetPercent: number): SqLevel | null {
  if (criteriaMetPercent < 10) return null;
  if (criteriaMetPercent < 20) return SqLevel.SQ1;
  if (criteriaMetPercent < 30) return SqLevel.SQ2;
  if (criteriaMetPercent < 40) return SqLevel.SQ3;
  if (criteriaMetPercent < 50) return SqLevel.SQ4;
  if (criteriaMetPercent < 60) return SqLevel.SQ5;
  if (criteriaMetPercent < 70) return SqLevel.SQ6;
  if (criteriaMetPercent < 80) return SqLevel.SQ7;
  if (criteriaMetPercent < 85) return SqLevel.SQ8;
  if (criteriaMetPercent < 90) return SqLevel.SQ9;
  return SqLevel.SQ10;
}

/**
 * Returns the human-readable badge label for a given SQ level.
 * e.g. SqLevel.SQ5 → 'SQ5 — Professional Credentials Verified'
 *
 * @param level - A valid SqLevel enum value
 */
export function getSqBadgeLabel(level: SqLevel): string {
  return SQ_LEVEL_LABELS[level] ?? `SQ${level}`;
}
