/**
 * SQ Level System — EHB Trust Scoring
 *
 * SQ (Standard Quality) levels are assigned per entity, not per user.
 * One user with 5 products has 5 separate SQ levels.
 * Key = user_id + platform_id + entity_id
 */

/** Valid SQ levels — full sequential ladder SQ1 through SQ10 */
export enum SqLevel {
  SQ1 = 1,
  SQ2 = 2,
  SQ3 = 3,
  SQ4 = 4,
  SQ5 = 5,
  SQ6 = 6,
  SQ7 = 7,
  SQ8 = 8,
  SQ9 = 9,
  SQ10 = 10,
}

/** Human-readable name per SQ level */
export const SQ_LEVEL_LABELS: { [key in SqLevel]: string } = {
  [SqLevel.SQ1]: 'Iron',
  [SqLevel.SQ2]: 'Bronze',
  [SqLevel.SQ3]: 'Copper',
  [SqLevel.SQ4]: 'Silver',
  [SqLevel.SQ5]: 'Gold',
  [SqLevel.SQ6]: 'Platinum',
  [SqLevel.SQ7]: 'Titanium',
  [SqLevel.SQ8]: 'Diamond',
  [SqLevel.SQ9]: 'Obsidian',
  [SqLevel.SQ10]: 'Mythic',
};

/**
 * Badge display string per SQ level — "SQ{n} · {Name}" format.
 * e.g. SqLevel.SQ5 → 'SQ5 · Gold'
 */
export const SQ_LEVEL_DISPLAY: { [key in SqLevel]: string } = {
  [SqLevel.SQ1]: 'SQ1 · Iron',
  [SqLevel.SQ2]: 'SQ2 · Bronze',
  [SqLevel.SQ3]: 'SQ3 · Copper',
  [SqLevel.SQ4]: 'SQ4 · Silver',
  [SqLevel.SQ5]: 'SQ5 · Gold',
  [SqLevel.SQ6]: 'SQ6 · Platinum',
  [SqLevel.SQ7]: 'SQ7 · Titanium',
  [SqLevel.SQ8]: 'SQ8 · Diamond',
  [SqLevel.SQ9]: 'SQ9 · Obsidian',
  [SqLevel.SQ10]: 'SQ10 · Mythic',
};

/**
 * Returns the bare level name for a given SQ level.
 * e.g. getSqLevelName(SqLevel.SQ5) → 'Gold'
 */
export function getSqLevelName(level: SqLevel): string {
  return SQ_LEVEL_LABELS[level] ?? `SQ${level}`;
}

/**
 * Returns the "SQ{n} · {Name}" badge display string for a given SQ level.
 * e.g. getSqLevelDisplay(SqLevel.SQ5) → 'SQ5 · Gold'
 */
export function getSqLevelDisplay(level: SqLevel): string {
  return SQ_LEVEL_DISPLAY[level] ?? `SQ${level}`;
}

/**
 * All possible statuses for an SQ record or request.
 * Platforms receive these values from GET /sq/status/:entity_id
 */
export type SqStatus =
  | 'pending'            // PSS is processing
  | 'pending_franchise'  // Waiting for franchise manual review
  | 'pending_edr'        // Waiting for EDR oversight review
  | 'approved'           // SQ level fully assigned
  | 'conditional'        // Intermediate SQ assigned — conditions apply
  | 'rejected'           // Rejected — reason logged in audit_logs
  | 'changes_requested'; // Reviewer asked the user to fix items & resubmit

/** Who made the final SQ decision */
export type SqDecidedBy =
  | 'auto'       // PSS rule engine — no human involved
  | 'franchise'  // Franchise reviewer approved
  | 'edr';       // EDR overrode or approved
