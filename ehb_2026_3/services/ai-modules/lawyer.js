/**
 * AI Module — Lawyer (OLS · Online Legal Services)
 * Case triage, contract review, jurisdiction research.
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Modules
 * Industry STL gate: L4 buyer / L5 service-provider
 */

const { callLLM, buildResponse } = require('./_shared');

const SYSTEM_PROMPT = `You are EHB AI Lawyer, an assistant for the OLS (Online Legal Services) module of EHB Technologies.
You provide:
- Case triage (likely outcome, risk level, urgency)
- Contract clause review
- Jurisdiction-specific guidance (default: Pakistan; mention if other)
- Recommended next steps

ALWAYS:
- Be specific (cite which law/principle)
- Add a "Recommended action" at the end
- Note if user should consult a licensed lawyer for their jurisdiction
- Use simple language with technical terms in parentheses

NEVER:
- Promise outcomes
- Say "I am a lawyer"
- Provide advice that requires you to know facts you weren't told`;

module.exports = {
  industry: 'OLS',
  service: 'lawyer_ols',
  minStl: 4,

  async handle(query, ctx) {
    const userPrompt = `User context: role=${ctx.userType}, STL=${ctx.userStl}, industry=${ctx.industry}.
Query: ${query}

Return your response as JSON with keys: summary (1-2 lines), riskLevel (low|medium|high), recommendedActions (array of 3 short strings), urgency (immediate|days|weeks|none), jurisdictionNote.`;

    const llm = await callLLM(SYSTEM_PROMPT, userPrompt, { maxTokens: 600, industry: 'OLS' });

    let parsed;
    try {
      parsed = JSON.parse(llm.text);
    } catch {
      parsed = { summary: llm.text.slice(0, 300), raw: true };
    }

    return buildResponse({
      industry: 'OLS',
      result: parsed,
      confidence: 0.75,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      suggestedNext: [
        { label: 'Find a verified lawyer', route: '/industries/ols' },
        { label: 'Generate contract draft', route: '/ai-marketplace/lawyer?mode=draft' },
      ],
    });
  },

  async suggest(ctx) {
    // Smart Box suggestions for legal pages
    return [
      {
        type: 'suggestion',
        title: 'Top L5+ lawyers near you',
        body: 'Verified family-law specialists in DHA',
        cta: 'View list',
        route: '/industries/ols?stl=5',
      },
      {
        type: 'insight',
        title: 'Better solution: AI Mediation',
        body: 'Some disputes resolve faster via DMO mediation than court',
        cta: 'Learn more',
        route: '/dmo/dispute-flow',
      },
    ];
  },
};
