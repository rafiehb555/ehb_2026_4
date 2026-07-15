import { RoleName } from '@ehb/contracts';

/**
 * UGE governance RULES — Vol 2 §9 (these are architectural rules, not config).
 * Permissions per role, the human-gated action list, and decide authority.
 */

/** Role → permission patterns. `*` = all; `domain.*` = all verbs in a domain. */
export const ROLE_PERMISSIONS: Record<RoleName, string[]> = {
  founder: ['*'],
  dmo: ['*'], // governance authority; still cannot bypass audit
  dept_officer: ['identity.*', 'case.*', 'work.read', 'gov.audit'],
  franchise: ['identity.read', 'work.*', 'analytics.read'],
  company_admin: ['identity.read', 'work.*', 'settlement.read', 'notify.*'],
  manager: ['work.*', 'identity.read', 'notify.send'],
  member: ['work.read', 'identity.read', 'passport.read.self'],
  guest: ['identity.read'],
  ai_agent: ['*.read', 'analytics.read', 'knowledge.retrieve', 'recommend.*'], // read/recommend only
};

/**
 * Mandatory human-approval gates — Vol 2 §9. These actions can NEVER be executed
 * by a raw permission check; they must go through requestApproval → human decide.
 * AI (ai_agent) can never perform or decide them.
 */
export const HUMAN_GATED_ACTIONS: ReadonlySet<string> = new Set([
  'company_reg',
  'dmo',
  'job_publish',
  'hiring',
  'offer',
  'joining',
  'probation_confirm',
  'promotion',
  'salary_revision',
  'termination',
  'transfer',
  'leadership',
  'executive',
  'legal',
  'financial',
  'policy_change',
  'cert_approval',
  'research_publication',
]);

/** Roles allowed to DECIDE an approval (never ai_agent / guest / member). */
export const DECIDER_ROLES: ReadonlySet<RoleName> = new Set<RoleName>([
  'founder',
  'dmo',
  'dept_officer',
  'franchise',
  'company_admin',
  'manager',
]);

/** Does any of the principal's roles grant this action? */
export function permits(roles: RoleName[], action: string): boolean {
  const perms = roles.flatMap((r) => ROLE_PERMISSIONS[r] ?? []);
  return perms.some((p) => matches(p, action));
}

function matches(pattern: string, action: string): boolean {
  if (pattern === '*') return true;
  if (pattern === action) return true;
  // domain.* → matches "domain.<anything>"
  if (pattern.endsWith('.*')) {
    const domain = pattern.slice(0, -2);
    return action === domain || action.startsWith(domain + '.');
  }
  // *.read → matches "<anything>.read"
  if (pattern.startsWith('*.')) {
    const verb = pattern.slice(2);
    return action.endsWith('.' + verb);
  }
  return false;
}

export const isHumanGated = (action: string): boolean =>
  HUMAN_GATED_ACTIONS.has(action);
export const canDecide = (roles: RoleName[]): boolean =>
  roles.some((r) => DECIDER_ROLES.has(r));
export const isAiOnly = (roles: RoleName[]): boolean =>
  roles.length > 0 && roles.every((r) => r === 'ai_agent');
