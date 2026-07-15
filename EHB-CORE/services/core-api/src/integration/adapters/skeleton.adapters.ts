import { Injectable, Logger } from '@nestjs/common';
import { Intent, IntegrationResult } from '@ehb/contracts';
import { createHash } from 'crypto';
import { IntegrationAdapter } from '../adapter.port';
import { SecretStore } from '../secret-store';

/**
 * SKELETON adapters (F5). They prove the provider-agnostic contract WITHOUT
 * calling any real third party. Real providers (SES/Twilio/WhatsApp, banks,
 * NADRA, Polkadot, model APIs) drop in behind the same interface in later phases,
 * reading credentials from SecretStore. No product code changes when they do.
 */

@Injectable()
export class ConsoleMessagingAdapter implements IntegrationAdapter {
  readonly domain = 'messaging' as const;
  readonly provider = 'console-skeleton';
  private readonly logger = new Logger('MessagingAdapter');

  constructor(private readonly secrets: SecretStore) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async fulfill(intent: Intent): Promise<IntegrationResult> {
    // Real adapter would: const key = this.secrets.get('SES_API_KEY'); ...call provider.
    this.secrets.has('MESSAGING_PROVIDER_KEY'); // documents where creds come from
    this.logger.log(`[skeleton] ${intent.capability} → ${JSON.stringify(intent.payload)}`);
    return { ok: true, provider: this.provider, data: { delivered: false, skeleton: true } };
  }
}

@Injectable()
export class NullChainAnchorAdapter implements IntegrationAdapter {
  readonly domain = 'chain' as const;
  readonly provider = 'local-hash-skeleton';

  constructor(private readonly secrets: SecretStore) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async fulfill(intent: Intent): Promise<IntegrationResult> {
    // Real adapter would anchor on Polkadot; skeleton returns a local hash so the
    // audit/cert flow (UGE) is exercisable before the chain is wired.
    this.secrets.has('CHAIN_RPC_URL');
    const hash = createHash('sha256').update(JSON.stringify(intent.payload)).digest('hex');
    return { ok: true, provider: this.provider, data: { anchored: false, localHash: hash } };
  }
}
