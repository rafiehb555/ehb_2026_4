/** Governance (UGE) contracts — Vol 2 §9, Vol 3 §3.10, Vol 5 §2.10. */

/** RBAC roles, highest → lowest authority. `ai_agent` = read/recommend only. */
export type RoleName =
  | 'founder'
  | 'dmo'
  | 'dept_officer'
  | 'franchise'
  | 'company_admin'
  | 'manager'
  | 'member'
  | 'guest'
  | 'ai_agent';

export type ApprovalStatus = 'pending' | 'approved' | 'denied' | 'escalated';

export interface AssignRoleInput {
  principalId: string;
  role: RoleName;
  scopeId?: string;
}

export interface RequestApprovalInput {
  action: string;
  requestedBy: string;
  workspaceId?: string;
}

export interface DecideApprovalInput {
  outcome: 'approved' | 'denied' | 'escalated';
  decidedBy: string;
}

export interface Approval {
  id: string;
  action: string;
  requestedBy: string;
  decidedBy?: string;
  status: ApprovalStatus;
  workspaceId?: string;
  createdAt: string;
  decidedAt?: string;
}

export interface AuditRecord {
  id: string;
  seq: number;
  actorId?: string;
  action: string;
  targetId?: string;
  workspaceId?: string;
  hashPrev?: string;
  hash: string;
  at: string;
}
