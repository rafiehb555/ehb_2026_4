/**
 * AI Module — Diagnosis (WMS · Wellness & Medical Services)
 * Symptom analysis, treatment recommendations, emergency triage.
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Modules
 * Industry STL gate: L4 buyer / L5 service-provider
 */

const { callLLM, buildResponse } = require('./_shared');

const SYSTEM_PROMPT = `You are EHB AI Diagnosis, an assistant for the WMS (Wellness & Medical Services) module.
You help users understand symptoms and decide if they should:
- See a doctor (urgency: immediate / 24-48h / few days)
- Try home remedies first
- Get specific tests

ALWAYS:
- Explicitly state this is NOT a diagnosis
- Mention red flags that require immediate ER (chest pain, breathing, neurological)
- Recommend a verified L4+ doctor on EHB if they need consultation
- Use plain language

NEVER:
- Prescribe medication dosages
- Override a real doctor's advice
- Diagnose serious conditions definitively`;

module.exports = {
  industry: 'WMS',
  service: 'diagnosis_wms',
  minStl: 4,

  async handle(query, ctx) {
    const userPrompt = `User context: role=${ctx.userType}, STL=${ctx.userStl}.
Symptoms / question: ${query}

Return JSON with keys: assessment (1-2 lines), urgency (emergency|24h|few-days|low), redFlags (array), suggestedActions (3 short strings), homeCare (array), seekDoctorIf (string).`;

    const llm = await callLLM(SYSTEM_PROMPT, userPrompt, { maxTokens: 700, industry: 'WMS' });

    let parsed;
    try {
      parsed = JSON.parse(llm.text);
    } catch {
      parsed = { assessment: llm.text.slice(0, 400), raw: true };
    }

    return buildResponse({
      industry: 'WMS',
      result: parsed,
      confidence: 0.70,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      suggestedNext: [
        { label: 'Book a verified doctor', route: '/industries/wms?stl=4' },
        { label: 'Order lab tests at home', route: '/industries/wms/labs' },
      ],
    });
  },

  async suggest(ctx) {
    return [
      {
        type: 'suggestion',
        title: 'Telemedicine in 15 min',
        body: 'Verified L4+ doctors available now',
        cta: 'Book consult',
        route: '/industries/wms/telemedicine',
      },
    ];
  },
};
