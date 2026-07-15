import { Injectable } from '@nestjs/common';
import { FranchisesClientService } from '../franchises-client/franchises-client.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class PurchaseRequestsService {
  constructor(
    private readonly franchisesClient: FranchisesClientService,
    private readonly audit: AuditService,
  ) {}

  list(status?: string): Promise<unknown[]> {
    return this.franchisesClient.listPurchaseRequests(status);
  }

  detail(id: string): Promise<unknown> {
    return this.franchisesClient.getPurchaseRequest(id);
  }

  async approve(
    id: string,
    input: { staff_id: string; note?: string },
  ): Promise<{ request: unknown; temp_password: string }> {
    const result = await this.franchisesClient.approvePurchaseRequest(id, {
      performed_by: input.staff_id,
      note: input.note,
    });
    await this.audit.write(input.staff_id, 'purchase_request.approved', {
      request_id: id,
    });
    return result;
  }

  async reject(id: string, input: { staff_id: string; note?: string }): Promise<unknown> {
    const result = await this.franchisesClient.rejectPurchaseRequest(id, {
      performed_by: input.staff_id,
      note: input.note,
    });
    await this.audit.write(input.staff_id, 'purchase_request.rejected', {
      request_id: id,
    });
    return result;
  }
}
