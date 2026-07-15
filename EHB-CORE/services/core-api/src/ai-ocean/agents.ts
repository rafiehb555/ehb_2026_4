import { AiAgent } from '@ehb/contracts';

/** 10 AI Ocean agents — roles of ONE intelligence layer (Vol 0 §2). */
export const AI_AGENTS: AiAgent[] = [
  'coach',
  'mentor',
  'hr',
  'recruiter',
  'knowledge',
  'career',
  'manager',
  'compliance',
  'research',
  'support',
];

export function isAgent(v: string): v is AiAgent {
  return (AI_AGENTS as string[]).includes(v);
}
