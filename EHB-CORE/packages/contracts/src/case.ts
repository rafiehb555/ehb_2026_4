/** UCRE — case/dispute contracts. Vol 2 §8, Vol 3 §3.9, Vol 5 §2.6. */

export type CaseKind =
  | 'payroll'
  | 'freelance'
  | 'order'
  | 'refund'
  | 'contract_violation'
  | 'attendance'
  | 'leave'
  | 'promotion_appeal'
  | 'cert_appeal'
  | 'research_appeal'
  | 'wallet'
  | 'escrow_release'
  | 'penalty_review';

export type CaseState = 'open' | 'under_review' | 'decided' | 'appealed' | 'closed';
export type CaseOutcome = 'upheld' | 'rejected' | 'partial' | 'refund' | 'hold' | 'release';
export type CollectedBy = 'ai' | 'human';

export interface OpenCaseInput {
  kind: CaseKind;
  openedBy: string;
  againstId?: string;
  workRef?: string;
}

export interface EvidenceInput {
  type: string;
  refId?: string;
  collectedBy?: CollectedBy;
}

export interface DecideCaseInput {
  outcome: CaseOutcome;
  officerId: string;
  settlementId?: string; // when the outcome moves money (refund/hold/release)
}

export interface CaseRecord {
  id: string;
  serial: string;
  kind: CaseKind;
  openedBy: string;
  againstId?: string;
  workRef?: string;
  officerId?: string;
  state: CaseState;
  outcome?: CaseOutcome;
  createdAt: string;
  decidedAt?: string;
}
