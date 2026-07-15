import { Inject, Injectable, Logger } from '@nestjs/common';
import { Intent, IntegrationResult, IntegrationDomain } from '@ehb/contracts';
import { IntegrationAdapter, INTEGRATION_ADAPTERS } from './adapter.port';
import { CircuitBreaker } from './circuit-breaker';

/**
 * IntegrationBus (F5) — Vol 5 §4. The ONLY path to the outside world. Products/
 * engines raise an Intent; the bus routes to the right adapter with retry +
 * circuit-breaker. No product ever calls a provider SDK directly.
 */
@Injectable()
export class IntegrationBus {
  private readonly logger = new Logger('IntegrationBus');
  private readonly byDomain = new Map<IntegrationDomain, IntegrationAdapter>();
  private readonly breakers = new Map<string, CircuitBreaker>();

  constructor(@Inject(INTEGRATION_ADAPTERS) adapters: IntegrationAdapter[]) {
    for (const a of adapters) this.register(a);
  }

  register(adapter: IntegrationAdapter): void {
    this.byDomain.set(adapter.domain, adapter);
    this.breakers.set(adapter.domain, new CircuitBreaker());
  }

  /** Route + execute an intent (Vol 5 §4). Retries once, honours the breaker. */
  async execute(intent: Intent): Promise<IntegrationResult> {
    const adapter = this.byDomain.get(intent.domain);
    if (!adapter) {
      return { ok: false, provider: 'none', error: { code: 'NO_ADAPTER', message: `no adapter for ${intent.domain}` } };
    }
    const breaker = this.breakers.get(intent.domain)!;
    if (!breaker.canPass()) {
      return { ok: false, provider: adapter.provider, error: { code: 'CIRCUIT_OPEN', message: `${intent.domain} temporarily unavailable` } };
    }

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await adapter.fulfill(intent);
        if (res.ok) {
          breaker.onSuccess();
          return res;
        }
        breaker.onFailure();
        if (attempt === 2) return res;
      } catch (err) {
        breaker.onFailure();
        if (attempt === 2) {
          this.logger.error(`adapter ${adapter.provider} failed for ${intent.domain}.${intent.capability}`, err as Error);
          return { ok: false, provider: adapter.provider, error: { code: 'ADAPTER_ERROR', message: (err as Error).message } };
        }
      }
    }
    return { ok: false, provider: adapter.provider, error: { code: 'ADAPTER_ERROR', message: 'exhausted retries' } };
  }
}
