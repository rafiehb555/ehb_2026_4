/** AI Ocean — advisory intelligence contracts. Vol 0 §2, Vol 1 §6. */

/** The 10 agents (roles of one intelligence layer — NOT autonomous agents). */
export type AiAgent =
  | 'coach'
  | 'mentor'
  | 'hr'
  | 'recruiter'
  | 'knowledge'
  | 'career'
  | 'manager'
  | 'compliance'
  | 'research'
  | 'support';

export interface AiAnswer {
  agent: AiAgent;
  query: string;
  answer: string;
  sources: Array<{ id: string; title: string; snippet: string }>;
  advisory: true; // AI never decides (Vol 0 §2)
}

export interface AiRecommendation {
  agent: AiAgent;
  action: string;
  rationale: string;
  advisory: true;
  requiresHumanApproval: boolean; // true for governed actions
  approvalId?: string; // a pending UGE approval for a human to decide
  decidedBy: null; // AI can never populate this
}
