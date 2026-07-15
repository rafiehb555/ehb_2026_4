/**
 * Tool — extractSkills
 *
 * Extracts skills from a user's profile / resume text.
 * Uses keyword matching against a known skill taxonomy.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

const SKILL_TAXONOMY = [
  // Tech
  'react', 'node.js', 'typescript', 'javascript', 'python', 'java', 'go', 'rust',
  'mongodb', 'postgres', 'redis', 'aws', 'gcp', 'azure', 'docker', 'kubernetes',
  // Design
  'figma', 'photoshop', 'illustrator', 'ux', 'ui design', 'prototyping',
  // Marketing
  'seo', 'sem', 'content marketing', 'social media', 'email marketing',
  // Finance
  'accounting', 'tax', 'audit', 'investment', 'financial modeling',
  // Healthcare
  'medical', 'nursing', 'pharmacy', 'cardiology', 'pediatrics',
  // Legal
  'family law', 'contract law', 'criminal law', 'corporate law',
  // Education
  'teaching', 'tutoring', 'curriculum design',
];

async function run(input = {}, ctx = {}) {
  const text = String(input.q || input.text || ctx.userQuery || '').toLowerCase();
  const found = SKILL_TAXONOMY.filter((s) => text.includes(s));

  // Extract experience years (simple regex)
  const yearsMatch = text.match(/(\d+)\+?\s*(?:years?|yrs?)/i);
  const experienceYears = yearsMatch ? parseInt(yearsMatch[1], 10) : null;

  // Extract target role (simple heuristic)
  const targetRoleMatch = text.match(/(?:role|position|job):\s*([\w\s]+)/i);
  const targetRole = targetRoleMatch ? targetRoleMatch[1].trim() : null;

  return {
    skills: found,
    experienceYears,
    targetRole,
    rawText: text.slice(0, 500),
  };
}

module.exports = { run };
