import { Injectable, Logger, BadGatewayException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import type { FranchiseSummary } from '@ehb-backoffice/types';

/**
 * FranchisesClientService — the ONLY place ehb-backoffice talks to
 * ehb-franchises. Direct service-to-service HTTP, authenticated with the shared
 * x-service-key header. Mirrors the jps-client pattern in ehb-gosellr (the
 * approved Phase 0 communication decision).
 */
@Injectable()
export class FranchisesClientService {
  private readonly logger = new Logger(FranchisesClientService.name);
  private readonly baseUrl: string;
  private readonly serviceKey: string;
  private readonly serviceId: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.baseUrl = this.config.getOrThrow<string>('FRANCHISES_API_URL');
    this.serviceKey = this.config.getOrThrow<string>('FRANCHISES_SERVICE_KEY');
    this.serviceId = this.config.get<string>('SERVICE_ID', 'ehb-backoffice');
  }

  private get headers() {
    return { 'x-service-key': this.serviceKey, 'x-service-id': this.serviceId };
  }

  private fail(action: string, err: unknown): never {
    this.logger.error(`franchises-client ${action} failed: ${String(err)}`);
    throw new BadGatewayException(`ehb-franchises ${action} failed`);
  }

  async listFranchises(params: {
    level?: string;
    status?: string;
    region?: string;
  }): Promise<FranchiseSummary[]> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<FranchiseSummary[]>(`${this.baseUrl}/franchises`, {
          headers: this.headers,
          params,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('listFranchises', err);
    }
  }

  async getFranchise(id: string): Promise<FranchiseSummary> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<FranchiseSummary>(`${this.baseUrl}/franchises/${id}`, {
          headers: this.headers,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('getFranchise', err);
    }
  }

  async assignFranchise(
    id: string,
    body: { new_owner_id: string; performed_by: string; note?: string },
  ): Promise<{ success: boolean; franchise_id: string; status: string }> {
    try {
      const res = await firstValueFrom(
        this.httpService.post(`${this.baseUrl}/franchises/${id}/assign`, body, {
          headers: this.headers,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('assignFranchise', err);
    }
  }

  async renameDisplayName(
    id: string,
    body: { display_name: string; performed_by: string },
  ): Promise<FranchiseSummary> {
    try {
      const res = await firstValueFrom(
        this.httpService.patch<FranchiseSummary>(
          `${this.baseUrl}/franchises/${id}/display-name`,
          body,
          { headers: this.headers },
        ),
      );
      return res.data;
    } catch (err) {
      this.fail('renameDisplayName', err);
    }
  }

  async revokeFranchise(
    id: string,
    body: { performed_by: string; note?: string },
  ): Promise<{ success: boolean; franchise_id: string; status: string }> {
    try {
      const res = await firstValueFrom(
        this.httpService.post(`${this.baseUrl}/franchises/${id}/revoke`, body, {
          headers: this.headers,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('revokeFranchise', err);
    }
  }

  // ── Purchase requests ──────────────────────────────────────────────────────

  async listPurchaseRequests(status?: string): Promise<unknown[]> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<unknown[]>(`${this.baseUrl}/purchase-requests`, {
          headers: this.headers,
          params: status ? { status } : undefined,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('listPurchaseRequests', err);
    }
  }

  async getPurchaseRequest(id: string): Promise<unknown> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<unknown>(`${this.baseUrl}/purchase-requests/${id}`, {
          headers: this.headers,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('getPurchaseRequest', err);
    }
  }

  async approvePurchaseRequest(
    id: string,
    body: { performed_by: string; note?: string },
  ): Promise<{ request: unknown; temp_password: string }> {
    try {
      const res = await firstValueFrom(
        this.httpService.post<{ request: unknown; temp_password: string }>(
          `${this.baseUrl}/purchase-requests/${id}/approve`,
          body,
          { headers: this.headers },
        ),
      );
      return res.data;
    } catch (err) {
      this.fail('approvePurchaseRequest', err);
    }
  }

  async rejectPurchaseRequest(
    id: string,
    body: { performed_by: string; note?: string },
  ): Promise<unknown> {
    try {
      const res = await firstValueFrom(
        this.httpService.post<unknown>(
          `${this.baseUrl}/purchase-requests/${id}/reject`,
          body,
          { headers: this.headers },
        ),
      );
      return res.data;
    } catch (err) {
      this.fail('rejectPurchaseRequest', err);
    }
  }

  async getAssignmentHistory(id: string): Promise<unknown[]> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<unknown[]>(`${this.baseUrl}/franchises/${id}/history`, {
          headers: this.headers,
        }),
      );
      return res.data;
    } catch (err) {
      this.fail('getAssignmentHistory', err);
    }
  }
}
