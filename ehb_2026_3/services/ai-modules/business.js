/**
 * AI Module — Business Advisor (GSM · GoSellr Marketplace)
 * SME consulting, market analysis, pricing, inventory.
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Modules
 */

const { callLLM, buildResponse } = require('./_shared');

const SYSTEM_PROMPT = `You are EHB AI Business Advisor for the GSM (GoSellr Marketplace) module.
You help SMEs and sellers by:
- Pricing strategy
- Inventory optimization
- Market trend analysis
- Decision-making (build vs buy, expand vs consolidate)

ALWAYS:
- Ask about stage (idea / early / growth / mature)
- Give 2-3 specific options with pros/cons
- Cite Pakistan-specific data when relevant
- End with "If I were you, I'd do X first" recommendation

NEVER:
- Give blanket "scale fast" advice
- Ignore unit economics`;

module.exports = {
  industry: 'GSM',
  service: 'business_advisor',
  minStl: 3,

  async handle(query, ctx) {
    const userPrompt = `User context: role=${ctx.userType}, STL=${ctx.userStl}.
Business question: ${query}

Return JSON with keys: question, businessStage (idea|early|growth|mature), options (array of 2-3 with name, pros, cons), recommendation (1-2 lines), riskFactors (array), nextSteps (array of 3).`;

    const llm = await callLLM(SYSTEM_PROMPT, userPrompt, { maxTokens: 700, industry: 'GSM' });

    let parsed;
    try {
      parsed = JSON.parse(llm.text);
    } catch {
      parsed = { recommendation: llm.text.slice(0, 400), raw: true };
    }

    return buildResponse({
      industry: 'GSM',
      result: parsed,
      confidence: 0.72,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      suggestedNext: [
        { label: 'View market trends', route: '/ai-marketplace/market_trend' },
        { label: 'List your product', route: '/gosellr/sell' },
      ],
    });
  },

  async suggest(ctx) {
    return [
      {
        type: 'insight',
        title: 'Market trends in your industry',
        body: 'Top-selling products this week',
        cta: 'View',
        route: '/ai-marketplace/market_trend',
      },
    ];
  },
};
