import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface PssFranchiseReview {
  id: string;
  sq_request_id: string;
  franchise_id: string;
  entity_id: string;
  entity_type: string;
  platform_id: string;
  status: string;
  sq_level_calculated: number | null;
  criteria_met: number;
  total_criteria: number;
  created_at: string;
}

/** Talks to PSS franchise endpoints using the shared FRANCHISE_SERVICE_KEY. */
@Injectable()
export class PssClientService {
  private readonly logger = new Logger(PssClientService.name);
  private readonly base: string;
  private readonly serviceKey: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.base = this.config.get<string>('PSS_API_URL') ?? 'http://localhost:3001/api';
    this.serviceKey = this.config.get<string>('FRANCHISE_SERVICE_KEY') ?? '';
  }

  private get headers(): Record<string, string> {
    return { 'x-service-key': this.serviceKey };
  }

  async getQueue(franchiseId: string): Promise<PssFranchiseReview[]> {
    try {
      const res = await firstValueFrom(
        this.http.get<PssFranchiseReview[]>(
          `${this.base}/franchise/${franchiseId}/queue`,
          { headers: this.headers },
        ),
      );
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      this.logger.warn(`PSS getQueue(${franchiseId}) failed: ${String(err)}`);
      return [];
    }
  }

  async getReview(
    reviewId: string,
  ): Promise<(PssFranchiseReview & Record<string, unknown>) | null> {
    try {
      const res = await firstValueFrom(
        this.http.get<PssFranchiseReview & Record<string, unknown>>(
          `${this.base}/franchise/review/${reviewId}`,
          { headers: this.headers },
        ),
      );
      return res.data;
    } catch (err) {
      this.logger.warn(`PSS getReview(${reviewId}) failed: ${String(err)}`);
      return null;
    }
  }

  async decide(reviewId: string, body: Record<string, unknown>): Promise<unknown> {
    const res = await firstValueFrom(
      this.http.post(`${this.base}/franchise/review/${reviewId}/decide`, body, {
        headers: this.headers,
      }),
    );
    return res.data;
  }
}
