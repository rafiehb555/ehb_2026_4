import { Injectable } from '@nestjs/common';
import { PermissionCheck, PermissionResult } from '@ehb/contracts';

/**
 * Gateway step 2 (Vol 5 §5): RBAC check. This is a PORT — UGE (F3) provides the
 * real implementation (roles · policies · approval). Until then a permissive
 * adapter allows authenticated calls so the foundation is runnable.
 *
 * Contract note: sensitive/human-gated actions must return { allow:false,
 * reason:'NEEDS_HUMAN_APPROVAL' } once UGE is in place (Vol 2 §9).
 */
export const PERMISSION_PORT = 'PERMISSION_PORT';

export interface PermissionPort {
  check(input: PermissionCheck): Promise<PermissionResult>;
}

@Injectable()
export class PermissivePermissionAdapter implements PermissionPort {
  // eslint-disable-next-line @typescript-eslint/require-await
  async check(input: PermissionCheck): Promise<PermissionResult> {
    if (!input.principalId) {
      return { allow: false, reason: 'AUTH_REQUIRED' };
    }
    // F2 stub: allow authenticated principals. Replaced by UGE RBAC in F3.
    return { allow: true, reason: 'F2_STUB_PERMISSIVE' };
  }
}
