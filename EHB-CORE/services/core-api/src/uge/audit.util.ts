import { createHash } from 'crypto';

/** Canonical audit payload hashed into the chain. */
export interface AuditPayload {
  actorId?: string;
  action: string;
  targetId?: string;
  workspaceId?: string;
  at: string; // ISO ts
}

/** hash = sha256(hashPrev + canonical(payload)) — immutable, tamper-evident chain. */
export function computeAuditHash(hashPrev: string | null, payload: AuditPayload): string {
  const canonical = [
    payload.actorId ?? '',
    payload.action,
    payload.targetId ?? '',
    payload.workspaceId ?? '',
    payload.at,
  ].join('|');
  return createHash('sha256')
    .update((hashPrev ?? '') + '|' + canonical)
    .digest('hex');
}

/** Verify an ordered chain of audit records (each has hashPrev + hash + payload). */
export function verifyChain(
  records: Array<{ hashPrev: string | null; hash: string; payload: AuditPayload }>,
): boolean {
  let prev: string | null = null;
  for (const r of records) {
    if (r.hashPrev !== prev) return false;
    if (computeAuditHash(prev, r.payload) !== r.hash) return false;
    prev = r.hash;
  }
  return true;
}
