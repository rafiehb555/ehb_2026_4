/**
 * EHB entity type codes — Vol 3 §1 (LOCK).
 * Every entity in EHB carries one of these codes inside its display serial:
 *   EHB-{TYPE}-{REGION}-{SEQ}   e.g. EHB-USR-PK-000123456
 */
export const ENTITY_TYPES = {
  USR: 'user',
  ORG: 'company', // tenant
  WSP: 'workspace',
  PRD: 'product',
  SVC: 'service',
  AIA: 'ai_agent',
  WLT: 'wallet',
  CTR: 'contract',
  CRT: 'certificate',
  PRJ: 'project',
  CRS: 'course',
  EXM: 'exam',
  CASE: 'case', // complaint / dispute
  FRN: 'franchise',
  DPT: 'department',
  WRK: 'work_item',
  STL: 'settlement',
  PAS: 'passport',
  ROL: 'role',
  POL: 'policy',
} as const;

export type EntityTypeCode = keyof typeof ENTITY_TYPES;

export const ENTITY_TYPE_CODES = Object.keys(ENTITY_TYPES) as EntityTypeCode[];

export function isEntityTypeCode(v: string): v is EntityTypeCode {
  return (ENTITY_TYPE_CODES as string[]).includes(v);
}

/** Identity lifecycle status — Vol 3 §3.1. The UUID/serial never change; only status does. */
export type IdentityStatus = 'active' | 'suspended' | 'archived';

/** Relationship kinds — Vol 3 §3.2 (the UIDE graph). */
export type RelationshipKind =
  | 'owns'
  | 'employs'
  | 'issues'
  | 'serves'
  | 'member_of'
  | 'manages'
  | 'parent_of';
