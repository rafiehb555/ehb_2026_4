/** UWE — work + employment contracts. Vol 2 §6, Vol 3 §3.7, Vol 5 §2.4. */

export type WorkKind =
  | 'job'
  | 'project'
  | 'task'
  | 'order'
  | 'service'
  | 'consultancy'
  | 'gig';

export type WorkState =
  | 'created'
  | 'assigned'
  | 'accepted'
  | 'in_progress'
  | 'review'
  | 'approved'
  | 'closed'
  | 'disputed';

export type EmploymentType =
  | 'full_time'
  | 'part_time'
  | 'freelancer'
  | 'contract'
  | 'consultant'
  | 'gig';

export type EmploymentBranch = 'full_time_branch' | 'freelancer_branch';

export type EmploymentStage =
  | 'profile'
  | 'verification'
  | 'learning'
  | 'interview'
  | 'offer'
  | 'onboarding'
  | 'probation'
  | 'confirmation'
  | 'performance'
  | 'promotion'
  | 'leadership'
  | 'retirement'
  | 'alumni';

export type EmploymentStatus = 'active' | 'exited' | 'alumni';

export interface CreateWorkInput {
  kind: WorkKind;
  workspaceId: string;
  ownerId: string;
  workerId?: string;
}

export interface WorkItem {
  id: string;
  serial: string;
  kind: WorkKind;
  workspaceId: string;
  ownerId: string;
  workerId?: string;
  state: WorkState;
  createdAt: string;
}

export interface CreateEmploymentInput {
  workerId: string;
  employerId: string;
  workspaceId: string;
  type: EmploymentType;
}

export interface Employment {
  id: string;
  serial: string;
  workerId: string;
  employerId: string;
  workspaceId: string;
  type: EmploymentType;
  branch: EmploymentBranch;
  stage: EmploymentStage;
  status: EmploymentStatus;
  startedOn?: string;
  createdAt: string;
}
