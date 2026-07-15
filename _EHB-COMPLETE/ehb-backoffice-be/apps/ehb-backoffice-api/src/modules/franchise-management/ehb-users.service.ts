import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import type { EhbUserSummary } from '@ehb-backoffice/types';

/**
 * EhbUsersService — searches EHB users to assign franchises to.
 *
 * Approved Phase 0 decision: backoffice queries EHB Main's user API
 * (identity lives in pss_db.users, owned by EHB Main). EHB_API_URL points at
 * EHB Main backend (port 5000 in dev). EHB_PLATFORM_KEY must be one of the
 * values in ALLOWED_PLATFORM_KEYS on EHB Main's side (PlatformKeyGuard).
 */
@Injectable()
export class EhbUsersService {
  private readonly logger = new Logger(EhbUsersService.name);
  private readonly ehbApiUrl: string;
  private readonly ehbPlatformKey: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.ehbApiUrl = this.config.getOrThrow<string>('EHB_API_URL');
    this.ehbPlatformKey = this.config.get<string>('EHB_PLATFORM_KEY', '');
  }

  /**
   * GET /users/search?q=... on EHB Main. Returns at most 20 minimal summaries
   * (ehb_user_id, email, full_name) — enough for the typeahead picker and
   * never enough to dump the user table.
   */
  async search(query: string): Promise<EhbUserSummary[]> {
    if (!query?.trim()) return [];
    if (!this.ehbPlatformKey) {
      this.logger.error('EHB_PLATFORM_KEY not configured — cannot call EHB Main /users/search');
      return [];
    }
    try {
      const res = await firstValueFrom(
        this.httpService.get<EhbUserSummary[]>(`${this.ehbApiUrl}/users/search`, {
          params: { q: query },
          headers: { 'x-platform-key': this.ehbPlatformKey },
        }),
      );
      return res.data;
    } catch (err) {
      this.logger.warn(`EHB user search failed (returning empty): ${String(err)}`);
      return [];
    }
  }
}
