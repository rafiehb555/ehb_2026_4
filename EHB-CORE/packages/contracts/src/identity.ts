import { EntityTypeCode, IdentityStatus, RelationshipKind } from './entity-codes';

/** Verification attaches to identity (PSS person / KYB company) — Vol 2 §2, Vol 3 §3.1. */
export interface Verification {
  pssLevel?: number; // 0..5 (source cap L5)
  kyb?: boolean;
  verifiedAt?: string; // ISO ts
}

/** Identity record — Vol 3 §3.1. Owned by UIDE. */
export interface Identity {
  id: string; // UUIDv7 (internal PK)
  serial: string; // EHB-{TYPE}-{REGION}-{SEQ} (immutable, unique)
  type: EntityTypeCode;
  region: string; // ISO country
  status: IdentityStatus;
  verification?: Verification;
  createdAt: string; // ISO ts
}

/** Relationship edge — Vol 3 §3.2. */
export interface RelationshipEdge {
  id: string; // UUIDv7
  fromId: string;
  toId: string;
  kind: RelationshipKind;
  scopeId?: string; // workspace when the relation is workspace-bound
  active: boolean;
  createdAt: string;
}

// ---- UIDE API contracts (Vol 5 §2.1) ----
export interface MintIdentityInput {
  type: EntityTypeCode;
  region: string;
  ref?: string;
}
export interface MintIdentityOutput {
  id: string;
  serial: string;
}
export interface LinkInput {
  toId: string;
  kind: RelationshipKind;
  scopeId?: string;
}
export interface SetStatusInput {
  status: IdentityStatus;
}
