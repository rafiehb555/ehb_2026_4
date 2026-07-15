import { Injectable, Logger } from '@nestjs/common';

/**
 * SecretStore — provider credentials/endpoints live here, never in product code
 * (Vol 5 §4, Vol 6 §6). Phase 1 = env-backed; Phase 2 can swap to a real secret
 * manager behind the same interface. Missing secret → undefined (degrade, no crash).
 */
@Injectable()
export class SecretStore {
  private readonly logger = new Logger('SecretStore');

  get(key: string): string | undefined {
    const v = process.env[key];
    if (!v) this.logger.warn(`secret "${key}" not set — adapter runs in degraded/skeleton mode`);
    return v;
  }

  has(key: string): boolean {
    return !!process.env[key];
  }
}
