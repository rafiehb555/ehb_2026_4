import { Injectable } from '@nestjs/common';
import { VerificationEngine } from './engine.interface';
import { ManualReviewEngine } from './manual-review.engine';

/**
 * Resolves a VerificationApp.engine string to its engine implementation.
 * v1 only registers manual_review; unknown engines fall back to it (fail-safe:
 * an unrecognised engine still routes to a human rather than auto-passing).
 */
@Injectable()
export class EngineRegistry {
  private readonly engines = new Map<string, VerificationEngine>();

  constructor(private readonly manualReview: ManualReviewEngine) {
    this.register(manualReview);
  }

  register(engine: VerificationEngine): void {
    this.engines.set(engine.engine_id, engine);
  }

  get(engineId: string): VerificationEngine {
    return this.engines.get(engineId) ?? this.manualReview;
  }
}
