/**
 * AI Modules — Shared Helpers
 *
 * Common LLM call wrapper, disclaimer footer builder, confidence calc.
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md
 *
 * Model strategy (FOUNDER-DECISIONS-FINAL-2026-05-03 §B — Hybrid):
 *  - WMS (Diagnosis), OLS (Lawyer), FIN (Finance)  → GPT-4 (deep reasoning)
 *  - All other modules                             → GPT-4o-mini (cost-optimized)
 *
 * Single OPENAI_API_KEY env var (per FOUNDER-DECISIONS §A).
 */

let openai;
try {
  // optional dep — only required if actual LLM calls happen
  // eslint-disable-next-line global-require
  const { OpenAI } = require('openai');
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
} catch {
  openai = null;
}

// Industry → model routing (Hybrid strategy)
const MODEL_FOR_INDUSTRY = {
  WMS: 'gpt-4',           // Medical depth required
  OLS: 'gpt-4',           // Legal precision required
  FIN: 'gpt-4',           // Financial risk modeling
  // All others fall through to default
};
const DEFAULT_MODEL = 'gpt-4o-mini';

/** Resolve which model to use for a given industry. */
function modelForIndustry(industry) {
  if (!industry) return DEFAULT_MODEL;
  return MODEL_FOR_INDUSTRY[String(industry).toUpperCase()] || DEFAULT_MODEL;
}

/**
 * Call OpenAI with timeout + retry. Falls back to canned response.
 *
 * @param systemPrompt
 * @param userPrompt
 * @param opts.industry — auto-routes to correct model (overrides opts.model)
 * @param opts.model — explicit override
 */
async function callLLM(systemPrompt, userPrompt, opts = {}) {
  const model = opts.model || (opts.industry ? modelForIndustry(opts.industry) : DEFAULT_MODEL);
  const maxTokens = opts.maxTokens || 600;

  if (!openai) {
    return {
      text: '[LLM unavailable — OPENAI_API_KEY not set or openai package missing] ' + userPrompt.slice(0, 100) + '...',
      tokens: 0,
      model: 'fallback',
    };
  }

  try {
    const completion = await Promise.race([
      openai.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: maxTokens,
        temperature: opts.temperature ?? 0.3,
      }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('LLM timeout')), opts.timeoutMs || 8000)),
    ]);
    return {
      text: completion.choices[0]?.message?.content || '',
      tokens: completion.usage?.total_tokens || 0,
      model: completion.model || model,
    };
  } catch (err) {
    console.warn('[ai-modules/_shared] LLM call failed:', err.message);
    return {
      text: `[LLM error: ${err.message}] Falling back to keyword-based response.`,
      tokens: 0,
      model: 'fallback',
      error: err.message,
    };
  }
}

const DISCLAIMERS = {
  WMS: 'This is AI-generated guidance — always consult a licensed doctor for medical decisions.',
  OLS: 'This is AI-generated information — not legal advice. Consult a licensed lawyer for your jurisdiction.',
  HPS: 'AI-generated study material — verify with your instructor or curriculum standards.',
  JPS: 'AI-generated career suggestions — final hiring decisions are with employers.',
  GSM: 'AI-generated business advice — actual results depend on market conditions and execution.',
  FRANCHISE: 'AI-generated franchise insights — verify with franchise operations team and legal contracts.',
  FIN: 'AI-generated financial information — not investment advice. Consult a licensed advisor.',
};

function disclaimerFor(industry) {
  return DISCLAIMERS[industry] || 'This response is AI-generated — verify before acting.';
}

/** Build standard module response shape with Multi-AI Box transparency. */
function buildResponse({ result, industry, confidence = 0.7, sources = [], suggestedNext = [], crossIndustries = [], type = 'ai_generated', stl = 7 }) {
  return {
    result,
    confidence: Number(confidence.toFixed(2)),
    sources,
    disclaimers: [disclaimerFor(industry)],
    suggestedNext,
    // Multi-AI Box transparency (Spec: AI-ARCHITECTURE-PREMIUM.md §Multi-AI Box)
    boxes: {
      source: [industry, ...crossIndustries].filter(Boolean),
      services: [serviceFromIndustry(industry)],
      stl,
      type, // 'verified' | 'ai_generated' | 'hybrid'
    },
  };
}

function serviceFromIndustry(industry) {
  const map = {
    WMS: 'diagnosis',
    OLS: 'lawyer',
    HPS: 'tutor',
    JPS: 'resume',
    GSM: 'business',
    FRANCHISE: 'franchise',
    FIN: 'finance_advisor',
  };
  return map[industry] || 'general';
}

module.exports = { callLLM, disclaimerFor, buildResponse, modelForIndustry, MODEL_FOR_INDUSTRY };
