/**
 * Per-key circuit breaker (Vol 5 §4 — retries + circuit-breaker).
 * closed → (failures ≥ threshold) → open → (after cooldown) → half-open → closed/open.
 */
type State = 'closed' | 'open' | 'half-open';

export class CircuitBreaker {
  private state: State = 'closed';
  private failures = 0;
  private openedAt = 0;

  constructor(
    private readonly threshold = 3,
    private readonly cooldownMs = 30_000,
  ) {}

  /** Can a call proceed now? */
  canPass(now: number = Date.now()): boolean {
    if (this.state === 'open') {
      if (now - this.openedAt >= this.cooldownMs) {
        this.state = 'half-open';
        return true; // allow one trial
      }
      return false;
    }
    return true; // closed or half-open
  }

  onSuccess(): void {
    this.state = 'closed';
    this.failures = 0;
  }

  onFailure(now: number = Date.now()): void {
    this.failures += 1;
    if (this.state === 'half-open' || this.failures >= this.threshold) {
      this.state = 'open';
      this.openedAt = now;
    }
  }

  get status(): State {
    return this.state;
  }
}
