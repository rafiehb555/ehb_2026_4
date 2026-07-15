/**
 * AI Core — Agent Engine
 *
 * Multi-step task orchestrator. Plans tasks → runs tools → returns results.
 *
 * Modes:
 *  - assistant: single-step LLM response (handled by modules)
 *  - agent: multi-step plan + tool execution (this file)
 *  - robot: agent + auto-execute (requires user confirmation)
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 *
 * AUTO-SAVE: Any change here MUST update AI-AGENT-MODE.md.
 */

const tools = require('./tools');

const MIN_AI_LEVEL_AGENT = 7;
const MIN_AI_LEVEL_ROBOT = 9;

const SAFE_TOOLS_FOR_ROBOT = new Set([
  'searchCandidates', 'rankCandidates', 'shortlist',
  'extractSkills', 'buildCV', 'pricingSuggest', 'verifyDocs',
]);

/**
 * Plan a task — given an intent, return an array of steps to execute.
 * Each step: { name, tool, input, requires? (deps from previous step) }
 */
function planTask(intent, text, ctx = {}) {
  const lower = String(text || '').toLowerCase();

  // Hiring intent
  if (intent === 'hire' || /hire|employee|worker|candidate|developer|engineer|find\s+(?:a\s+)?(?:dev|developer|designer)/.test(lower)) {
    return {
      intent: 'hire',
      steps: [
        { name: 'Search candidates', tool: 'searchCandidates', input: { q: text, limit: 20 } },
        { name: 'Rank by STL + skills', tool: 'rankCandidates', input: {}, requires: 'searchCandidates' },
        { name: 'Shortlist top 5', tool: 'shortlist', input: { top: 5 }, requires: 'rankCandidates' },
      ],
    };
  }

  // Resume / CV intent
  if (intent === 'resume' || /cv|resume|profile.*build|build.*cv/.test(lower)) {
    return {
      intent: 'resume',
      steps: [
        { name: 'Extract skills', tool: 'extractSkills', input: { q: text } },
        { name: 'Build CV', tool: 'buildCV', input: {}, requires: 'extractSkills' },
      ],
    };
  }

  // Pricing intent
  if (intent === 'pricing' || /price|pricing|how\s+much|kitne|kitna/.test(lower)) {
    const category = (text.match(/(electronics|clothing|food|services|consultation|education|healthcare)/i) || [])[1] || 'default';
    return {
      intent: 'pricing',
      steps: [
        { name: 'Suggest pricing', tool: 'pricingSuggest', input: { category: category.toLowerCase() } },
      ],
    };
  }

  // Verification intent
  if (intent === 'verify' || /verify|verification|check.*doc|cnic|license/.test(lower)) {
    return {
      intent: 'verify',
      steps: [
        { name: 'Verify documents', tool: 'verifyDocs', input: { docType: 'auto' } },
      ],
    };
  }

  // Unknown intent — return empty plan
  return { intent: 'unknown', steps: [] };
}

/**
 * Run an agent task — execute steps in order, passing previous result via ctx.lastResult.
 */
async function runAgent({ user, intent, text, mode = 'agent', ctx = {} }) {
  // Access control: agent requires L7+
  const userAiLevel = user?.aiLevel || user?.aiSubscription?.aiLevel || 0;
  if (userAiLevel < MIN_AI_LEVEL_AGENT) {
    return {
      ok: false,
      error: 'upgrade_required',
      reason: `Agent mode requires AI Level L${MIN_AI_LEVEL_AGENT} or higher. You are L${userAiLevel}.`,
      upgrade: '/ai-subscription',
    };
  }

  // Robot mode requires confirmation
  if (mode === 'robot') {
    if (userAiLevel < MIN_AI_LEVEL_ROBOT) {
      return {
        ok: false,
        error: 'upgrade_required',
        reason: `Robot mode requires AI Level L${MIN_AI_LEVEL_ROBOT} or higher. You are L${userAiLevel}.`,
        upgrade: '/ai-subscription',
      };
    }
    if (!user?.confirmed) {
      return {
        ok: false,
        error: 'confirmation_required',
        reason: 'Confirm before auto-execution. Robot mode runs actions without further input.',
        confirmUrl: '/ai-subscription/confirm-robot',
      };
    }
  }

  // 1. Plan
  const plan = planTask(intent, text, ctx);
  if (!plan.steps || plan.steps.length === 0) {
    return {
      ok: false,
      error: 'no_plan',
      reason: 'Could not derive a plan from this query. Try rephrasing.',
      intent: plan.intent,
    };
  }

  // 2. Execute
  const results = [];
  let lastResult = null;
  const stepCtx = { user, ctx: { ...ctx, userQuery: text }, lastResult };

  for (const step of plan.steps) {
    const tool = tools[step.tool];
    if (!tool || typeof tool.run !== 'function') {
      results.push({ step: step.name, error: `Tool "${step.tool}" not found` });
      continue;
    }
    if (mode === 'robot' && !SAFE_TOOLS_FOR_ROBOT.has(step.tool)) {
      results.push({ step: step.name, error: `Tool "${step.tool}" not whitelisted for robot mode` });
      continue;
    }

    try {
      const start = Date.now();
      const out = await tool.run(step.input || {}, { ...stepCtx, lastResult });
      results.push({
        step: step.name,
        tool: step.tool,
        output: out,
        durationMs: Date.now() - start,
      });
      lastResult = out;
      stepCtx.lastResult = lastResult;
    } catch (err) {
      results.push({ step: step.name, tool: step.tool, error: err.message });
      // Continue to next step on error (best-effort)
    }
  }

  // 3. Generate smart boxes from agent results
  const boxes = generateBoxesFromAgent(plan, results);

  return {
    ok: true,
    plan,
    results,
    boxes,
    mode,
    suggestions: getSuggestionsForIntent(plan.intent),
  };
}

/** Build smart-box content from agent execution. */
function generateBoxesFromAgent(plan, results) {
  const boxes = [];
  const lastStep = results[results.length - 1];

  if (plan.intent === 'hire' && lastStep?.output?.shortlist) {
    boxes.push({
      type: 'action',
      title: `Top ${lastStep.output.count} candidates ready`,
      body: lastStep.output.shortlist.map((c) => c.name).join(' · '),
      cta: 'Review & hire',
      route: '/jobs/candidates',
    });
    boxes.push({
      type: 'source',
      title: 'Data sources',
      body: 'JPS profiles + STL trust system',
      cta: null,
    });
    const stlRange = lastStep.output.shortlist.map((c) => c.stl);
    boxes.push({
      type: 'insight',
      title: `STL range: L${Math.min(...stlRange)}–L${Math.max(...stlRange)}`,
      body: 'All candidates verified above L5',
      cta: null,
    });
  }

  if (plan.intent === 'resume' && lastStep?.output?.cta) {
    boxes.push({
      type: 'action',
      title: 'CV ready',
      body: 'Download or apply to matched jobs',
      cta: 'View CV',
      route: lastStep.output.cta.downloadUrl,
    });
  }

  if (plan.intent === 'pricing' && lastStep?.output?.suggestedPrice) {
    boxes.push({
      type: 'insight',
      title: `Suggested: PKR ${lastStep.output.suggestedPrice}`,
      body: lastStep.output.rationale,
      cta: 'See alternatives',
      route: '/ai-marketplace/pricing',
    });
  }

  return boxes;
}

function getSuggestionsForIntent(intent) {
  const map = {
    hire: ['Refine search criteria', 'Schedule interviews', 'Auto-message top 3'],
    resume: ['Apply to matched jobs', 'Get CV review', 'Boost STL'],
    pricing: ['Compare competitors', 'Add to product listing', 'A/B test prices'],
    verify: ['Re-upload document', 'Schedule franchise visit', 'View verification status'],
  };
  return map[intent] || ['Refine query', 'Try different mode', 'Contact support'];
}

module.exports = {
  runAgent,
  planTask,
  generateBoxesFromAgent,
  MIN_AI_LEVEL_AGENT,
  MIN_AI_LEVEL_ROBOT,
};
