import { SettlementType, EmploymentType, WorkKind } from '@ehb/contracts';

/** Payment matrix — Vol 2 §7 (LOCK). Employment type → allowed settlement type(s). */
export const PAYMENT_MATRIX: Record<EmploymentType, SettlementType[]> = {
  full_time: ['monthly'],
  part_time: ['hourly'],
  contract: ['monthly', 'milestone'],
  freelancer: ['per_project'],
  consultant: ['retainer', 'milestone'],
  gig: ['per_task'],
};

export function isValidPayment(type: EmploymentType, settlement: SettlementType): boolean {
  return PAYMENT_MATRIX[type].includes(settlement);
}

/** Default settlement type for an auto-created settlement from a completed work item. */
export function settlementForWorkKind(kind: WorkKind): SettlementType {
  switch (kind) {
    case 'project':
    case 'order':
      return 'per_project';
    case 'task':
    case 'service':
    case 'gig':
      return 'per_task';
    case 'consultancy':
      return 'retainer';
    case 'job':
    default:
      return 'milestone';
  }
}

/** Money movement (release/refund) is a human-gated financial action — Vol 2 §9. */
export const SETTLEMENT_GATE_ACTION = 'financial';
