/**
 * Tool — shortlist
 *
 * Picks top-N from ranked candidates. Adds "ready to hire" metadata.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

async function run(input = {}, ctx = {}) {
  const top = input.top || 5;
  const ranked = input.ranked || ctx.lastResult?.ranked || [];

  const shortlisted = ranked.slice(0, top).map((c) => ({
    ...c,
    actionable: true,
    hireUrl: `/jobs/hire/${c.id}`,
    profileUrl: `/users/${c.id}`,
  }));

  return {
    shortlist: shortlisted,
    count: shortlisted.length,
    actions: ['hire', 'message', 'view_profile'],
  };
}

module.exports = { run };
