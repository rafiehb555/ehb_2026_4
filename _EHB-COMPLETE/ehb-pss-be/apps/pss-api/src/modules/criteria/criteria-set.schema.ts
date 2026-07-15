import { CriteriaSet as PrismaCriteriaSet } from '@prisma/client';

/**
 * Criteria Set — pss_db.criteria_sets (PostgreSQL via Prisma)
 *
 * Each platform configures one criteria set per entity_type.
 * The `criteria` column is a Json array of Criterion objects (embedded).
 * See prisma/schema.prisma model CriteriaSet.
 */

/** Prisma row type for a criteria set (criteria is stored as Json) */
export type CriteriaSet = PrismaCriteriaSet;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type CriteriaSetDocument = PrismaCriteriaSet;

/**
 * How to evaluate entity_data[field_key]:
 *
 *   presence   — field is non-null and non-empty (any type)
 *   min_length — string or array length >= check_value
 *   min_value  — numeric value >= check_value
 *   regex      — string matches check_value pattern
 */
export type CriterionCheckType = 'presence' | 'min_length' | 'min_value' | 'regex' | 'verification_app';

/**
 * A single criterion within a criteria set.
 * Stored as an element of the CriteriaSet.criteria Json array.
 */
export interface Criterion {
  /** Short identifier — "c1", "c2", ... */
  id: string;
  /** Human-readable label shown in UI */
  label: string;
  /** Key in entity_data to evaluate (falls back to id when absent) */
  field_key: string;
  /** If true, failing this criterion is a hard blocker regardless of score */
  required: boolean;
  /** Minimum SQ level this criterion is evaluated for */
  sq_min: number;
  /** presence | min_length | min_value | regex */
  check_type: CriterionCheckType;
  /** Threshold for min_length/min_value, or pattern for regex; null for presence */
  check_value: string | number | null;
  /** For check_type 'verification_app': which verification app to require (e.g. 'facial'). */
  verification_app_id?: string;
}
