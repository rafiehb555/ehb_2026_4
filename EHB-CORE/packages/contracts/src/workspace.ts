/** Workspace / tenant — Vol 3 §3.3. Multi-tenant isolation boundary. */
export type WorkspaceType = 'company' | 'franchise' | 'department' | 'personal';
export type WorkspaceStatus = 'active' | 'suspended';

export interface Workspace {
  id: string; // = UIDE identity id (type WSP)
  serial: string;
  orgId: string;
  region: string;
  type: WorkspaceType;
  parentId?: string;
  status: WorkspaceStatus;
  createdAt: string;
}

export interface CreateWorkspaceInput {
  orgId: string;
  region: string;
  type?: WorkspaceType;
  parentId?: string;
}

/**
 * Request context carried through the gateway — Vol 5 §1/§5.
 * principalId = the acting UIDE entity; workspaceId = active tenant (X-EHB-Workspace).
 */
export interface EhbContext {
  principalId?: string;
  workspaceId?: string;
  traceId?: string;
}

/** Permission decision port — implemented by UGE in F3 (Vol 5 §2.10). */
export interface PermissionCheck {
  principalId?: string;
  action: string;
  scopeId?: string;
}
export interface PermissionResult {
  allow: boolean;
  reason?: string;
}
