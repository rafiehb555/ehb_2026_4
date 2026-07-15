import { EntityTypeCode, IdentityStatus, RelationshipKind } from '@ehb/contracts';

export class MintIdentityDto {
  type!: EntityTypeCode;
  region!: string;
  ref?: string;
}

export class LinkDto {
  toId!: string;
  kind!: RelationshipKind;
  scopeId?: string;
}

export class SetStatusDto {
  status!: IdentityStatus;
}
