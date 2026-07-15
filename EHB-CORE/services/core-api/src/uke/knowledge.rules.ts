import { Lifecycle, SourceClass, KnowledgeKind } from '@ehb/contracts';

/** Lifecycle transitions — Vol 2 §12 / Vol 3 knowledge-grid. */
export const LIFECYCLE_TRANSITIONS: Record<Lifecycle, Lifecycle[]> = {
  draft: ['review', 'quarantined'],
  review: ['official', 'draft', 'quarantined'],
  official: ['deprecated', 'quarantined'],
  deprecated: ['official', 'quarantined'],
  quarantined: ['review'],
};

export function canTransition(from: Lifecycle, to: Lifecycle): boolean {
  return LIFECYCLE_TRANSITIONS[from].includes(to);
}

/** Default trust floor by kind (OFFICIAL≥60 · mainline≥70 · exam prep≥75). */
export function defaultTrustFloor(kind: KnowledgeKind): number {
  if (kind === 'exercise') return 75; // exam/practice
  if (kind === 'lesson' || kind === 'canon' || kind === 'policy') return 70;
  return 60;
}

export interface PublishGuardInput {
  sourceClass: SourceClass;
  approvedBy?: string; // human
  hallucinationClear?: boolean;
}

/**
 * Publish rule — Vol 2 §12: canon is human-authored AND human-approved; UKE serves,
 * it does not author truth. AI_GENERATED hard rule: must be hallucination-clear AND
 * human-reviewed, or it is NEVER published.
 */
export function canPublish(u: PublishGuardInput): { ok: boolean; reason?: string } {
  if (!u.approvedBy) return { ok: false, reason: 'NEEDS_HUMAN_APPROVAL' };
  if (u.sourceClass === 'ai_generated' && u.hallucinationClear !== true) {
    return { ok: false, reason: 'AI_GENERATED_NEEDS_HALLUCINATION_CLEAR' };
  }
  return { ok: true };
}
