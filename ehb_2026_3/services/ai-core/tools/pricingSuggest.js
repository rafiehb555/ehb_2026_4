/**
 * Tool — pricingSuggest
 *
 * Suggests pricing for a product or service based on category + market data.
 * Phase 1: heuristic table. Phase 2: actual market trend queries.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

const CATEGORY_BASELINES = {
  electronics: { low: 5000, mid: 25000, high: 150000 },
  clothing: { low: 800, mid: 3500, high: 12000 },
  food: { low: 200, mid: 800, high: 3000 },
  services: { low: 1500, mid: 5000, high: 25000 },
  consultation: { low: 2000, mid: 8000, high: 30000 },
  education: { low: 1000, mid: 5000, high: 25000 },
  healthcare: { low: 500, mid: 3000, high: 15000 },
  default: { low: 1000, mid: 5000, high: 20000 },
};

async function run(input = {}, ctx = {}) {
  const category = (input.category || 'default').toLowerCase();
  const baseline = CATEGORY_BASELINES[category] || CATEGORY_BASELINES.default;
  const targetMargin = input.targetMargin ?? 0.20; // 20% default
  const competitorAvg = input.competitorAvg ?? baseline.mid;

  const suggestedPrice = Math.round(competitorAvg * (1 + targetMargin));
  const confidence = baseline === CATEGORY_BASELINES.default ? 0.4 : 0.75;

  return {
    suggestedPrice,
    range: { low: baseline.low, recommended: suggestedPrice, high: baseline.high },
    currency: 'PKR',
    confidence,
    rationale: `Based on ${category} category baseline (PKR ${baseline.mid} mid-range) + ${(targetMargin * 100).toFixed(0)}% margin target.`,
    alternatives: {
      premium: Math.round(suggestedPrice * 1.4),
      penetration: Math.round(suggestedPrice * 0.8),
      bundle: Math.round(suggestedPrice * 2.5),
    },
  };
}

module.exports = { run };
