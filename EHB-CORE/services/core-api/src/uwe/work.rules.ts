import { WorkState, EmploymentStage, EmploymentType, EmploymentBranch } from '@ehb/contracts';

/** Work-item state machine — Vol 2 §6 (Work Item → … → Approval → Settlement). */
export const WORK_TRANSITIONS: Record<WorkState, WorkState[]> = {
  created: ['assigned', 'disputed'],
  assigned: ['accepted', 'disputed'],
  accepted: ['in_progress', 'disputed'],
  in_progress: ['review', 'disputed'],
  review: ['approved', 'in_progress', 'disputed'],
  approved: ['closed'],
  closed: [],
  disputed: ['in_progress', 'closed'],
};

export function canTransition(from: WorkState, to: WorkState): boolean {
  return WORK_TRANSITIONS[from].includes(to);
}

/** Branch by employment type — Vol 2 §6. Freelancer/gig/consultant = freelancer branch. */
export function branchFor(type: EmploymentType): EmploymentBranch {
  return type === 'full_time' || type === 'part_time' || type === 'contract'
    ? 'full_time_branch'
    : 'freelancer_branch';
}

/**
 * Employment stages that require a human approval (Vol 2 §9) before entering.
 * Freelancer branch never sees probation/promotion/etc.
 */
export const GATED_STAGES: Partial<Record<EmploymentStage, string>> = {
  offer: 'offer',
  onboarding: 'joining',
  confirmation: 'probation_confirm',
  promotion: 'promotion',
  leadership: 'leadership',
};

export const isGatedStage = (stage: EmploymentStage): boolean => stage in GATED_STAGES;
export const gateAction = (stage: EmploymentStage): string | undefined => GATED_STAGES[stage];
