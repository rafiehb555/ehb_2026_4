/**
 * Verification Engine contract.
 *
 * v1 ships ONLY the manual-review engine (a human PSS admin decides). The interface
 * exists so an automated engine (e.g. a biometric/facial vendor) can be slotted in
 * later WITHOUT touching the controller, vault, preflight, evaluation, or UI — only
 * the decision source changes. An automated engine is explicitly out of scope now.
 */
export interface VerificationEngineInput {
  user_id: string;
  proof_ref: string;
  capture: Record<string, unknown>;
  config: Record<string, unknown>;
}

export interface VerificationEngineDecision {
  /** true = automatically passed (future engines). v1 manual engine always returns false. */
  pass: boolean;
  /** true = park for a human PSS admin (the v1 manual-review path). */
  needs_review?: boolean;
  match_score?: number;
  meta?: Record<string, unknown>;
}

export interface VerificationEngine {
  /** Matches VerificationApp.engine (e.g. 'manual_review'). */
  readonly engine_id: string;
  decide(input: VerificationEngineInput): Promise<VerificationEngineDecision>;
}
