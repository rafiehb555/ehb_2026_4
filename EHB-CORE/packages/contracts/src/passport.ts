/** UPPE — professional passport contracts. Vol 2 §10, Vol 3 §3.5, Vol 5 §2.2. */

/** 25 locked sections (LOCK). */
export const PASSPORT_SECTIONS = [
  'identity',
  'pss_status',
  'skills',
  'certifications',
  'learning',
  'employment',
  'freelance_projects',
  'contracts',
  'courses_exams',
  'projects',
  'awards',
  'leadership',
  'research',
  'mentorship',
  'reputation',
  'stl',
  'trust_indicators',
  'wallet_summary_view',
  'dispute_summary_view',
  'compliance',
  'career_goals',
  'ai_readiness',
  'public_portfolio',
  'private_notes',
  'alumni_legacy',
] as const;

export type PassportSection = (typeof PASSPORT_SECTIONS)[number];

/** View scoping — Vol 2 §10: Public = limited · Employer = scoped · Private = owner. */
export type PassportView = 'public' | 'employer' | 'private';

export interface AppendRecordInput {
  section: PassportSection;
  record: Record<string, unknown>;
}

export type PassportSections = Partial<Record<PassportSection, Record<string, unknown>[]>>;

export interface Passport {
  ownerId: string;
  serial?: string;
  sections: PassportSections;
  updatedAt: string;
}
