/**
 * AI Core — Context Detection
 *
 * Given a user query + current page, detects:
 *  - Primary industry/module
 *  - Cross-industry hints (e.g., HR query → also legal)
 *  - Confidence score
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Context
 */

// Industry keyword map (extends matrix from existing intent classifier)
const INDUSTRY_KEYWORDS = {
  WMS: ['doctor', 'medical', 'health', 'clinic', 'hospital', 'symptom', 'disease', 'medicine', 'pharmacy', 'diagnosis', 'patient', 'lab', 'tabbib', 'dawai'],
  OLS: ['lawyer', 'legal', 'court', 'lawsuit', 'contract', 'tenant', 'eviction', 'family law', 'divorce', 'criminal', 'civil', 'wakil', 'qanoon'],
  HPS: ['course', 'tutor', 'teacher', 'learn', 'study', 'exam', 'student', 'classroom', 'quiz', 'lesson', 'taleem', 'parhna'],
  JPS: ['job', 'employment', 'career', 'cv', 'resume', 'hire', 'interview', 'salary', 'employer', 'naukri', 'kaam'],
  GSM: ['product', 'sell', 'shop', 'buy', 'order', 'cart', 'marketplace', 'business idea', 'pricing', 'inventory', 'dukan', 'maal'],
  FRANCHISE: ['franchise', 'territory', 'verify', 'inspector', 'sub franchise', 'master franchise', 'roi', 'commission'],
  FIN: ['bank', 'finance', 'investment', 'tax', 'audit', 'loan', 'insurance', 'wealth'],
  LDS: ['delivery', 'rider', 'ship', 'logistic', 'parcel', 'courier'],
  ITS: ['software', 'tech', 'website', 'app', 'developer', 'code'],
  AGTS: ['farm', 'agriculture', 'crop', 'livestock', 'tractor'],
};

// Cross-industry hint pairs (when query in A, suggest also B)
const CROSS_INDUSTRY = {
  JPS: ['OLS'],   // hiring/employment can need legal
  WMS: ['FIN', 'OLS'],   // medical can need insurance/legal
  GSM: ['FIN', 'OLS'],   // business can need finance/legal
  HPS: ['JPS'],   // education can lead to jobs
  FIN: ['OLS'],   // finance can need legal
  OLS: ['FIN'],   // legal can need finance (settlements)
};

// Page → industry hint
function pageToIndustry(page) {
  if (!page) return null;
  const p = page.toLowerCase();
  if (p.includes('/wms') || p.includes('/health') || p.includes('/medical')) return 'WMS';
  if (p.includes('/ols') || p.includes('/legal')) return 'OLS';
  if (p.includes('/hps') || p.includes('/courses')) return 'HPS';
  if (p.includes('/jps') || p.includes('/jobs')) return 'JPS';
  if (p.includes('/franchise')) return 'FRANCHISE';
  if (p.includes('/gosellr') || p.includes('/gsm') || p.includes('/products')) return 'GSM';
  if (p.includes('/fin') || p.includes('/wallet')) return 'FIN';
  if (p.includes('/lds') || p.includes('/delivery')) return 'LDS';
  return null;
}

/**
 * Detect industry from query text + page context.
 * Returns: { industry, confidence, crossIndustryHints, suggestedModule, sourceSignal }
 */
function detectContext({ text = '', currentPage = '/', userType, userStl }) {
  const lower = (text || '').toLowerCase();

  // 1. Score each industry by keyword hits
  const scores = Object.entries(INDUSTRY_KEYWORDS).map(([code, keywords]) => {
    let hits = 0;
    let firstMatch = null;
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        hits += 1;
        if (!firstMatch) firstMatch = kw;
      }
    }
    return { code, hits, firstMatch };
  }).filter((s) => s.hits > 0);

  scores.sort((a, b) => b.hits - a.hits);

  let industry = null;
  let confidence = 0;
  let sourceSignal = 'none';

  if (scores.length > 0 && scores[0].hits > 0) {
    industry = scores[0].code;
    confidence = Math.min(0.6 + scores[0].hits * 0.15, 0.95);
    sourceSignal = 'text-keyword';
  } else {
    // Fallback to page hint
    const pageInd = pageToIndustry(currentPage);
    if (pageInd) {
      industry = pageInd;
      confidence = 0.5;
      sourceSignal = 'page-context';
    }
  }

  // 2. Cross-industry hints
  const crossIndustryHints = industry && CROSS_INDUSTRY[industry] ? CROSS_INDUSTRY[industry] : [];

  return {
    industry,
    confidence: Number(confidence.toFixed(2)),
    crossIndustryHints,
    suggestedModule: industry,
    sourceSignal,
    candidates: scores.length,
  };
}

module.exports = { detectContext, INDUSTRY_KEYWORDS, CROSS_INDUSTRY, pageToIndustry };
