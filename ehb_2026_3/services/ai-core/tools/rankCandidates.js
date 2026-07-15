/**
 * Tool — rankCandidates
 *
 * Sorts a candidates array by composite score = STL × 0.5 + AI × 0.2 + skill match × 0.3.
 * Inputs candidates from previous step (passed via ctx.lastResult).
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

async function run(input = {}, ctx = {}) {
  const candidates = input.candidates || ctx.lastResult?.candidates || [];
  const requiredSkills = input.requiredSkills || [];

  const scored = candidates.map((c) => {
    const skillMatch = requiredSkills.length > 0
      ? c.skills.filter((s) => requiredSkills.some((r) => r.toLowerCase() === s.toLowerCase())).length / requiredSkills.length
      : 0.5; // neutral if no requirements
    const score = (c.stl || 0) * 0.5 + (c.ai || 0) * 0.2 + skillMatch * 30;
    return { ...c, score: Math.round(score * 10) / 10, skillMatch };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    ranked: scored,
    topScore: scored[0]?.score || 0,
    requiredSkills,
  };
}

module.exports = { run };
