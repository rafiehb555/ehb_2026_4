import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import {
  PssSubmitResponse,
  PssSqStatusResponse,
  PssBulkStatusResponse,
} from '@ehb-jps/types';

export interface PssPreflightItem {
  app_id: string;
  name: string;
  status: string;
  satisfied: boolean;
  expires_at: string | null;
}
export interface PssPreflightResponse {
  required: PssPreflightItem[];
  all_satisfied: boolean;
}
export interface PssVerifyStartResponse {
  request_id: string;
  capture_spec: Record<string, unknown>;
}
export interface PssVerifySubmitResponse {
  status: string;
  message?: string;
}

@Injectable()
export class PssClientService {
  private readonly logger = new Logger(PssClientService.name);
  private readonly pssUrl: string;
  private readonly platformKey: string;
  private readonly platformId: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.pssUrl = this.config.getOrThrow<string>('PSS_API_URL');
    this.platformKey = this.config.getOrThrow<string>('PSS_PLATFORM_KEY');
    this.platformId = this.config.getOrThrow<string>('PLATFORM_ID');
  }

  private get headers() {
    return {
      'x-platform-key': this.platformKey,
      'x-platform-id': this.platformId,
    };
  }

  async submitForSQ(
    entityId: string,
    userId: string,
    entityType: string,
    entityData: Record<string, unknown>,
    entitySubtype?: string,
  ): Promise<PssSubmitResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<PssSubmitResponse>(
          `${this.pssUrl}/sq/submit`,
          {
            entity_id: entityId,
            entity_type: entityType,
            entity_subtype: entitySubtype,
            user_id: userId,
            platform_id: this.platformId,
            entity_data: entityData,
          },
          { headers: this.headers },
        ),
      );
      return response.data;
    } catch (err: unknown) {
      const axiosErr = err as {
        response?: { status?: number; data?: PssSubmitResponse };
      };
      // Log PSS's actual response body — it carries the validation/error detail
      // (e.g. class-validator messages). `String(err)` alone only yields the
      // bare "status code 400" and hides the real cause.
      this.logger.error(
        `PSS submitForSQ failed (status ${axiosErr.response?.status ?? 'n/a'}): ` +
          `${JSON.stringify(axiosErr.response?.data ?? String(err))}`,
      );
      if (axiosErr.response?.data) return axiosErr.response.data;
      return { success: false, error: 'PSS unavailable' };
    }
  }

  async preflight(
    userId: string,
    entityType: string,
    entitySubtype?: string,
  ): Promise<PssPreflightResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<PssPreflightResponse>(
          `${this.pssUrl}/verification/preflight`,
          {
            user_id: userId,
            platform_id: this.platformId,
            entity_type: entityType,
            entity_subtype: entitySubtype,
          },
          { headers: this.headers },
        ),
      );
      return response.data;
    } catch (err: unknown) {
      // Fail OPEN on PSS outage: the required verification_app criterion blocks at
      // scoring time anyway, so an unreachable preflight does not hard-block submit.
      this.logger.error(`PSS preflight failed: ${String(err)}`);
      return { required: [], all_satisfied: true };
    }
  }

  async startVerification(
    userId: string,
    appId: string,
    originEntity?: string,
  ): Promise<PssVerifyStartResponse> {
    const response = await firstValueFrom(
      this.httpService.post<PssVerifyStartResponse>(
        `${this.pssUrl}/verification/platform/start`,
        { app_id: appId, user_id: userId, platform_id: this.platformId, origin_entity: originEntity },
        { headers: this.headers },
      ),
    );
    return response.data;
  }

  async submitVerification(
    userId: string,
    appId: string,
    requestId: string,
    proofRef: string,
  ): Promise<PssVerifySubmitResponse> {
    const response = await firstValueFrom(
      this.httpService.post<PssVerifySubmitResponse>(
        `${this.pssUrl}/verification/platform/submit`,
        { app_id: appId, user_id: userId, request_id: requestId, proof_ref: proofRef },
        { headers: this.headers },
      ),
    );
    return response.data;
  }

  async getSqStatus(entityId: string): Promise<PssSqStatusResponse | { error: string }> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<PssSqStatusResponse>(
          `${this.pssUrl}/sq/status/${entityId}?platform_id=${this.platformId}`,
          { headers: this.headers },
        ),
      );
      return response.data;
    } catch (err: unknown) {
      // 404 = PSS has no record for this entity yet — not an outage, just "not_found".
      // Return a synthetic not_found response so syncFromPss can distinguish this from
      // a real PSS outage (which returns { error: 'PSS unavailable' }).
      const axiosErr = err as { response?: { status?: number } };
      if (axiosErr.response?.status === 404) {
        this.logger.debug(`PSS getSqStatus: entity ${entityId} not found in PSS (not submitted yet or pending)`);
        return {
          entity_id: entityId,
          platform_id: this.platformId,
          status: 'not_found',
          sq_level: null,
        };
      }
      this.logger.error(`PSS getSqStatus failed: ${String(err)}`);
      return { error: 'PSS unavailable' };
    }
  }

  async getBulkSqStatus(entityIds: string[]): Promise<PssBulkStatusResponse | { error: string }> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<PssBulkStatusResponse>(
          `${this.pssUrl}/sq/status/bulk`,
          { platform_id: this.platformId, entity_ids: entityIds },
          { headers: this.headers },
        ),
      );
      return response.data;
    } catch (err: unknown) {
      this.logger.error(`PSS getBulkSqStatus failed: ${String(err)}`);
      return { error: 'PSS unavailable' };
    }
  }
}
