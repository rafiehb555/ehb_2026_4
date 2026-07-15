import { Injectable } from '@nestjs/common';
import { FranchisesClientService } from '../franchises-client/franchises-client.service';
import { EhbUsersService } from './ehb-users.service';
import { AuditService } from '../audit/audit.service';
import type { FranchiseSummary, EhbUserSummary } from '@ehb-backoffice/types';

/**
 * FranchiseManagementService — the backoffice-side orchestration for franchise
 * review + assignment. All franchise data is read live from ehb-franchises via
 * FranchisesClientService; the backoffice stores none of it locally.
 */
@Injectable()
export class FranchiseManagementService {
  constructor(
    private readonly franchisesClient: FranchisesClientService,
    private readonly ehbUsers: EhbUsersService,
    private readonly audit: AuditService,
  ) {}

  list(filter: { level?: string; status?: string; region?: string }): Promise<FranchiseSummary[]> {
    return this.franchisesClient.listFranchises(filter);
  }

  detail(id: string): Promise<FranchiseSummary> {
    return this.franchisesClient.getFranchise(id);
  }

  history(id: string): Promise<unknown[]> {
    return this.franchisesClient.getAssignmentHistory(id);
  }

  searchUsers(query: string): Promise<EhbUserSummary[]> {
    return this.ehbUsers.search(query);
  }

  async assign(
    id: string,
    input: { new_owner_id: string; staff_id: string; note?: string },
  ) {
    const result = await this.franchisesClient.assignFranchise(id, {
      new_owner_id: input.new_owner_id,
      performed_by: input.staff_id,
      note: input.note,
    });
    await this.audit.write(input.staff_id, 'franchise.assigned', {
      franchise_id: id,
      new_owner_id: input.new_owner_id,
    });
    return result;
  }

  async renameDisplayName(
    id: string,
    input: { display_name: string; staff_id: string },
  ) {
    const updated = await this.franchisesClient.renameDisplayName(id, {
      display_name: input.display_name,
      performed_by: input.staff_id,
    });
    await this.audit.write(input.staff_id, 'franchise.renamed', {
      franchise_id: id,
      display_name: input.display_name,
    });
    return updated;
  }

  async revoke(id: string, input: { staff_id: string; note?: string }) {
    const result = await this.franchisesClient.revokeFranchise(id, {
      performed_by: input.staff_id,
      note: input.note,
    });
    await this.audit.write(input.staff_id, 'franchise.revoked', { franchise_id: id });
    return result;
  }
}
