import { PassportSection, PassportView, PassportSections } from '@ehb/contracts';
import { CanonicalEvent } from '@ehb/contracts';

/** Sections visible in the PUBLIC view (limited) — Vol 2 §10. */
export const PUBLIC_SECTIONS: PassportSection[] = [
  'identity',
  'skills',
  'certifications',
  'reputation',
  'stl',
  'trust_indicators',
  'awards',
  'leadership',
  'research',
  'public_portfolio',
];

/** EMPLOYER view = public + scoped extras (still NOT private notes / other employers' data). */
export const EMPLOYER_SECTIONS: PassportSection[] = [
  ...PUBLIC_SECTIONS,
  'learning',
  'courses_exams',
  'employment',
  'contracts',
  'compliance',
  'ai_readiness',
];

/** Sections a given view may see. Private = all. */
export function visibleSections(view: PassportView): PassportSection[] | 'all' {
  if (view === 'public') return PUBLIC_SECTIONS;
  if (view === 'employer') return EMPLOYER_SECTIONS;
  return 'all';
}

/** Filter a passport's sections down to a view. */
export function scopeSections(sections: PassportSections, view: PassportView): PassportSections {
  const allow = visibleSections(view);
  if (allow === 'all') return sections;
  const out: PassportSections = {};
  for (const s of allow) if (sections[s]) out[s] = sections[s];
  return out;
}

/** Which passport section a fact event appends to (Vol 1 §8 chains). */
export const EVENT_TO_SECTION: Partial<Record<CanonicalEvent, PassportSection>> = {
  'work.completed': 'projects',
  'settlement.released': 'wallet_summary_view',
  'reputation.updated': 'reputation',
  'case.decided': 'dispute_summary_view',
};
