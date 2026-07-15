/**
 * AI Module — Resume Builder (JPS · Jobs Platform & Skills)
 * CV generation, job matching, skill gap analysis, cover letters.
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Modules
 */

const { callLLM, buildResponse } = require('./_shared');

const SYSTEM_PROMPT = `You are EHB AI Resume Builder for the JPS (Jobs Platform & Skills) module.
You help job seekers by:
- Generating ATS-friendly resumes
- Matching jobs to skills
- Identifying skill gaps
- Drafting cover letters

ALWAYS:
- Use action verbs (built, led, shipped, reduced, scaled)
- Quantify outcomes (numbers, %)
- Tailor to target role
- Keep concise (1 page for <5y experience)

NEVER:
- Fabricate experience
- Use buzzwords without specifics ("synergy", "leveraged")`;

module.exports = {
  industry: 'JPS',
  service: 'resume_builder',
  minStl: 1, // job seekers can use from L1

  async handle(query, ctx) {
    const userPrompt = `User context: role=${ctx.userType}, STL=${ctx.userStl}.
Profile / request: ${typeof query === 'string' ? query : JSON.stringify(query)}

Return JSON with keys: targetRole, summary (2-3 lines), keySkills (array of 6-10), bulletPoints (array of 5-8 ATS-friendly bullets), skillGaps (array of 3 with learning suggestions), suggestedJobs (array of 3 job-titles).`;

    const llm = await callLLM(SYSTEM_PROMPT, userPrompt, { maxTokens: 800, industry: 'JPS' });

    let parsed;
    try {
      parsed = JSON.parse(llm.text);
    } catch {
      parsed = { summary: llm.text.slice(0, 400), raw: true };
    }

    return buildResponse({
      industry: 'JPS',
      result: parsed,
      confidence: 0.80,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      suggestedNext: [
        { label: 'Browse jobs', route: '/jobs' },
        { label: 'Take CRB skill exam', route: '/crb/exams' },
      ],
    });
  },

  async suggest(ctx) {
    return [
      {
        type: 'action',
        title: 'Build your CV in 2 min',
        body: 'AI generates ATS-friendly resume',
        cta: 'Start',
        route: '/ai-marketplace/resume',
      },
    ];
  },
};
