/**
 * AI Module — Franchise (Franchise model AI)
 *
 * Helps franchisees with:
 * - Verification queue prioritization
 * - ROI calculation
 * - Market analysis for territory
 * - Inspector workload + SLA recommendations
 * - Cross-industry routing (when to escalate to industry-specialized franchise)
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Modules
 * + ehb-info/15-ui-system/FRANCHISE-VERIFICATION-DASHBOARD.md
 *
 * Industry STL gate: L5+ (per matrix)
 */

const { callLLM, buildResponse } = require('./_shared');

const SYSTEM_PROMPT = `You are EHB AI Franchise Advisor for the FRANCHISE module.
You assist franchise operators (Sub L5+ → Country L10) with:
- Verification queue management (which applicants to prioritize)
- ROI projections (territory revenue, commission split)
- Market analysis (which industries to focus on locally)
- Operations (when to hire inspectors, training needs)
- Routing decisions (industry-specialized vs geography fallback)

ALWAYS:
- Reference EHB STL (e.g., "this candidate has CRB L4, recommend approving to L5")
- Cite franchise tier (Sub / Master / Corporate / Country) implications
- Mention industry risk class (low/medium/high) when relevant for lock requirements
- Suggest concrete numbers (commission %, expected applicants, days-to-process)

NEVER:
- Recommend approving applicants who failed CRB exam
- Skip the verification checklist
- Override DMO decisions`;

module.exports = {
  industry: 'FRANCHISE',
  service: 'business_advisor', // shares service key with GSM business advisor
  minStl: 5,

  async handle(query, ctx) {
    const userPrompt = `Franchise context: role=${ctx.userType}, STL=${ctx.userStl}.
Question: ${typeof query === 'string' ? query : JSON.stringify(query)}

Return JSON with keys: questionType (verification|roi|market|ops|routing), summary (1-2 lines), recommendation, dataNeeded (array of fields you'd query if available), nextActions (array of 3), expectedOutcome (string).`;

    const llm = await callLLM(SYSTEM_PROMPT, userPrompt, { maxTokens: 700, industry: 'FRANCHISE' });

    let parsed;
    try {
      parsed = JSON.parse(llm.text);
    } catch {
      parsed = { summary: llm.text.slice(0, 400), raw: true };
    }

    return buildResponse({
      industry: 'FRANCHISE',
      result: parsed,
      confidence: 0.75,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      suggestedNext: [
        { label: 'Open verification queue', route: '/franchise/dashboard' },
        { label: 'View ROI calculator', route: '/franchise/roi' },
        { label: 'Industry routing rules', route: '/franchise/routing' },
      ],
    });
  },

  async suggest(ctx) {
    // Smart-box suggestions for franchise dashboard pages
    return [
      {
        type: 'action',
        title: '3 applicants pending review',
        body: 'SLA approaching for Dr. Khurram (WMS)',
        cta: 'Review queue',
        route: '/franchise/dashboard',
      },
      {
        type: 'insight',
        title: 'Market opportunity',
        body: 'WMS demand up 23% in your region this week',
        cta: 'View trend',
        route: '/franchise/market',
      },
      {
        type: 'suggestion',
        title: 'Inspector workload',
        body: 'Inspector Ahmed at 92% capacity — consider hiring',
        cta: 'Plan hiring',
        route: '/franchise/team',
      },
    ];
  },
};
