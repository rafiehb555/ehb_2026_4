/** USE — settlement contracts. Vol 2 §7, Vol 3 §3.8, Vol 5 §2.5. */

export type SettlementType =
  | 'monthly'
  | 'hourly'
  | 'milestone'
  | 'per_project'
  | 'per_task'
  | 'retainer'
  | 'commission'
  | 'bonus'
  | 'reward'
  | 'revenue_share'
  | 'royalty'
  | 'grant'
  | 'scholarship'
  | 'refund'
  | 'penalty'
  | 'escrow_release';

export type SettlementState =
  | 'scheduled'
  | 'escrow_held'
  | 'released'
  | 'refunded'
  | 'held'
  | 'failed';

export interface CreateSettlementInput {
  subjectId: string;
  payerId: string;
  workRef?: string;
  type: SettlementType;
  amount: number; // minor units
  currency?: string;
  escrow?: boolean;
}

export interface Settlement {
  id: string;
  serial: string;
  subjectId: string;
  payerId: string;
  workRef?: string;
  type: SettlementType;
  amount: number;
  currency: string;
  state: SettlementState;
  gateRef?: string;
  createdAt: string;
}

export interface SplitPart {
  subjectId: string;
  amount: number;
  type?: SettlementType;
}

export interface WalletView {
  ownerId: string;
  currency: string;
  balance: number; // sum of released credits (minor units)
  transactions: Array<{ id: string; type: SettlementType; amount: number; state: SettlementState; at: string }>;
}
