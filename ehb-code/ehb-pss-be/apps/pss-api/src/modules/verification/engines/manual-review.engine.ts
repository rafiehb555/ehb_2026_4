import { Injectable } from '@nestjs/common';
import {
  VerificationEngine,
  VerificationEngineDecision,
} from './engine.interface';

/**
 * Manual Review Engine (v1 — the only engine).
 *
 * Never auto-passes. It parks every submission for a human PSS admin, who
 * compares the submitted proof (e.g. selfie) against the user's CNIC in the
 * admin Facial Review queue and approves/rejects there.
 */
@Injectable()
export class ManualReviewEngine implements VerificationEngine {
  readonly engine_id = 'manual_review';

  async decide(): Promise<VerificationEngineDecision> {
    return { pass: false, needs_review: true };
  }
}
