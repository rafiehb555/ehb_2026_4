import { Intent, IntegrationResult, IntegrationDomain } from '@ehb/contracts';

/**
 * Integration adapter port — Vol 5 §4. Each adapter wraps ONE external provider
 * for ONE domain. Products/engines never implement these directly; they raise an
 * Intent to the IntegrationBus. Swapping a provider = swapping the adapter.
 */
export interface IntegrationAdapter {
  readonly domain: IntegrationDomain;
  readonly provider: string;
  fulfill(intent: Intent): Promise<IntegrationResult>;
}

export const INTEGRATION_ADAPTERS = 'INTEGRATION_ADAPTERS';
