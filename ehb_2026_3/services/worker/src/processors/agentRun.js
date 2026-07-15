/**
 * agent-runs queue processor
 *
 * Job payload: { userId, plan: [{ tool, args }], runId, startedAt }
 *
 * Executes each step via tool registry, collects trace,
 * persists final result + cost to AiAgentRun collection.
 */

const TOOL_REGISTRY = {
  // Phase 4 backend will import the actual tool functions:
  //   import { searchCandidates, rankCandidates, ... } from '../../../ai-core/tools/index.js'
  // For now, demo executors:
  searchCandidates:   async (args) => ({ ok: true, found: 5,  args }),
  rankCandidates:     async (args) => ({ ok: true, ranked: 5, args }),
  shortlist:          async (args) => ({ ok: true, top: 3,    args }),
  extractSkills:      async (args) => ({ ok: true, skills: ['JavaScript', 'Python'], args }),
  buildCV:            async (args) => ({ ok: true, cvUrl: '/exports/cv-demo.pdf', args }),
  pricingSuggest:     async (args) => ({ ok: true, suggested: 1200, args }),
  verifyDocs:         async (args) => ({ ok: true, valid: true, args }),
  notifyCandidates:   async (args) => ({ ok: true, sent: 3,    args }),
};

export default async function processAgentRun(job) {
  const { userId, plan, runId } = job.data;
  const trace = [];
  let totalCost = 0;

  for (let i = 0; i < plan.length; i++) {
    const step = plan[i];
    const tool = TOOL_REGISTRY[step.tool];
    if (!tool) {
      trace.push({ step: i, tool: step.tool, status: 'unknown_tool' });
      continue;
    }
    try {
      const startedAt = Date.now();
      const result = await tool(step.args || {});
      const ms = Date.now() - startedAt;
      trace.push({ step: i, tool: step.tool, status: 'ok', ms, result });
      totalCost += 0.05; // demo cost per step
      await job.updateProgress(Math.round(((i + 1) / plan.length) * 100));
    } catch (err) {
      trace.push({ step: i, tool: step.tool, status: 'error', error: err?.message });
      // Phase 4 backend: 1 retry then escalate
    }
  }

  // Phase 4 backend: persist to AiAgentRun model
  return {
    runId,
    userId,
    completed: true,
    stepsExecuted: trace.filter((t) => t.status === 'ok').length,
    stepsFailed: trace.filter((t) => t.status === 'error').length,
    totalCostUsd: Math.round(totalCost * 100) / 100,
    trace,
  };
}
