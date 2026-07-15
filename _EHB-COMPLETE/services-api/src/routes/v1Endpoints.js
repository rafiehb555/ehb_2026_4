/**
 * V1 Endpoints · Education AI MVP API stubs
 *
 * Per Production Blueprint §18 (V1 NEW APIs) +
 *     File 3 §9 (API Integration Plan) +
 *     User Stories File 2 §3 (flows that need backend)
 *
 * Endpoint groups (7):
 *   1. /api/learn/ai             — POST · streaming AI tutor
 *   2. /api/notes                — CRUD · user notes (incl AI-generated)
 *   3. /api/bookmarks            — CRUD · saved items
 *   4. /api/progress             — GET / PATCH · per chapter
 *   5. /api/recommendations      — GET · AI-suggested next steps
 *   6. /api/auth/otp-*           — phone OTP flow
 *   7. /api/stl/improvement-path — AI Coach · suggest steps
 *
 * Stability rules (per learnRoutes.js convention):
 * - Always return 200/202 even on Mongo failure (UI never breaks)
 * - Mongo failures logged · not propagated
 * - Auth required on all writes (use existing requireAuth middleware)
 *
 * 🚨 SAFETY (per F.21 §4.5):
 * - Sensitive subjects (medical/legal/billing/abuse/self-harm) → IMMEDIATE human queue
 * - Never auto-respond to flagged queries
 * - Hallucination check (per F.7) before sending response
 *
 * Mount in services/api/src/index.js:
 *   import v1Endpoints from './routes/v1Endpoints.js';
 *   app.use('/api', v1Endpoints);
 */

import { Router } from 'express';
import Progress from '../models/Progress.js';
import UserNote from '../models/UserNote.js';
import Bookmark from '../models/Bookmark.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';

const router = Router();

// ─────────────────────────────────────────────────────────────────────────────
// SHARED · sensitive subject detector (per F.21 §4.5)
// ─────────────────────────────────────────────────────────────────────────────

const SENSITIVE_PATTERNS = [
  /chest pain|heart attack|breathing trouble|self.?harm|suicide|kill myself/i,
  /sue|lawsuit|sue (someone|him|her)|legal advice/i,
  /refund|chargeback|billing dispute|missing money/i,
  /abuse|abused|raped|molest|harass/i,
];

function isSensitiveSubject(text) {
  if (!text) return false;
  return SENSITIVE_PATTERNS.some((p) => p.test(text));
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. /api/learn/ai · streaming AI tutor (POST)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Per Production Blueprint §6.4 (AGT_TUTOR rubric) +
 *     learning-data.ts AGT_TUTOR_SYSTEM_PROMPT
 *
 * Body: { mode, query, subjectId, chapterId, weakAreas, languagePref }
 *
 * Two response modes:
 *   - SSE stream: when `?stream=1` query OR `Accept: text/event-stream` header
 *     events emitted in order:
 *       event: meta   { service, stl, source, model, type }
 *       event: token  { text }   ← multiple
 *       event: chips  { chips }
 *       event: done   { cost, totalTokens, durationMs }
 *   - JSON (default): legacy V1 path · backward-compatible
 *
 * Sensitive subject check FIRST · if matched · returns human-route response
 *   (always JSON · never streamed).
 */
router.post('/learn/ai', optionalAuth, async (req, res) => {
  const { mode, query, subjectId, languagePref } = req.body || {};

  // SAFETY: sensitive subject auto-route (always JSON · never streamed)
  if (isSensitiveSubject(query)) {
    return res.status(200).json({
      type: 'human-route',
      message:
        'Yeh sensitive topic hai · main aap ko ek insan se baat karwana zyada acha samjhta hu.',
      routes: [
        { label: 'Talk to a human', href: '/support' },
        { label: 'Crisis hotline', href: '/concepts#crisis' },
      ],
      blockedReason: 'sensitive-subject',
    });
  }

  // Detect SSE preference
  const wantStream =
    req.query.stream === '1' ||
    req.query.stream === 'true' ||
    (req.headers.accept || '').includes('text/event-stream');

  const response = generateDemoResponse(mode, languagePref);
  const meta = {
    service: 'AGT_TUTOR',
    stl: 7, // KB STL
    source: subjectId || 'general-kb',
    model: 'gpt-4o-mini',
    type: mode || 'explain',
  };

  // ── SSE PATH ──────────────────────────────────────────────────────────────
  if (wantStream) {
    return streamAiResponse(req, res, { meta, text: response.text, chips: response.chips });
  }

  // ── LEGACY JSON PATH ──────────────────────────────────────────────────────
  try {
    res.status(200).json({
      type: 'response',
      text: response.text,
      tags: {
        ...meta,
        cost: 0.0002,
      },
      suggestionChips: response.chips,
    });
  } catch (err) {
    console.error('[learn/ai] error:', err.message);
    return res.status(200).json({
      type: 'fallback',
      message: 'Abhi AI thoda busy hai · 30 second baad try karein.',
    });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// SSE helper · token-by-token streaming for AI Tutor
// Production: replace splitToTokens + delay loop with real OpenAI stream:
//   const stream = await openai.chat.completions.create({ stream: true, ... });
//   for await (const chunk of stream) sendEvent('token', { text: chunk.choices[0].delta.content });
// ─────────────────────────────────────────────────────────────────────────────

function splitToTokens(text) {
  // Word-level split that preserves whitespace · gives natural typing feel
  return text.match(/\S+\s*|\s+/g) || [text];
}

async function streamAiResponse(req, res, { meta, text, chips }) {
  const startedAt = Date.now();

  // SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no', // disable proxy buffering (nginx)
  });
  // Flush headers immediately so client opens stream
  if (typeof res.flushHeaders === 'function') res.flushHeaders();

  let closed = false;
  const sendEvent = (event, data) => {
    if (closed || res.writableEnded) return false;
    try {
      res.write(`event: ${event}\n`);
      res.write(`data: ${JSON.stringify(data)}\n\n`);
      return true;
    } catch (err) {
      closed = true;
      return false;
    }
  };

  // Client disconnect handling
  req.on('close', () => {
    closed = true;
  });

  try {
    // 1. Meta first · so UI can render tags before tokens arrive
    sendEvent('meta', meta);

    // 2. Token-by-token (~25ms per word · ~40wpm typing feel)
    const tokens = splitToTokens(text);
    let totalTokens = 0;
    for (const tok of tokens) {
      if (closed) break;
      sendEvent('token', { text: tok });
      totalTokens += 1;
      // small delay · feels alive without being slow
      await new Promise((r) => setTimeout(r, 25));
    }

    // 3. Suggestion chips (after full text)
    if (!closed && Array.isArray(chips) && chips.length > 0) {
      sendEvent('chips', { chips });
    }

    // 4. Done envelope · cost + duration for telemetry
    if (!closed) {
      sendEvent('done', {
        cost: 0.0002, // demo · production = sum from OpenAI usage
        totalTokens,
        durationMs: Date.now() - startedAt,
      });
    }
  } catch (err) {
    console.error('[learn/ai SSE] error:', err.message);
    sendEvent('error', { message: 'stream-failed', fallback: true });
  } finally {
    if (!res.writableEnded) res.end();
  }
}

function generateDemoResponse(mode, lang) {
  // Production: replace with actual LLM call
  const responses = {
    explain: {
      text: 'Fractions wo numbers hain jo poora cheez ke chhote hisson ko represent karte hain.',
      chips: ['Aur examples', 'Quiz mujhe', 'Yeh hard hai'],
    },
    eli5: {
      text: 'Beta · imagine ammi roti banati hain. Ek poori roti ko aadha kiya · to har piece ½ kehlata hai. Roti hi sab kuch samjhati hai 😊',
      chips: ['Roti example aur', 'Quiz lo', 'Continue'],
    },
    summary: {
      text: '• Fraction = poora cheez ke chhote hisse\n• ½ aadha · ¼ paauwa · ¾ paun · 1 poora\n• Roz ki cheezein (roti · pizza) sab fractions me ho sakti hain',
      chips: ['Detail explain', 'Quiz mujhe', 'Save to notes'],
    },
    quiz: {
      text: 'Q1: Aap ne 1 pizza ko 4 doston me share kiya. Har dost ko kitna mila?\nA) ½  B) ¼  C) ¾  D) 1',
      chips: ['Skip', 'Easier Q', 'Hint do'],
    },
    crash: {
      text: '⚡ 2-Min Crash · Fractions:\n1. Fraction = poora cheez ke chhote hisse\n2. ½ = aadha · ¼ = paauwa · ¾ = paun\n3. Real-life: roti · pizza · ghariyaan\n4. Add same denominator: ¼+¼=½',
      chips: ['Quiz mujhe', 'Detailed', 'Save'],
    },
  };
  return responses[mode] || responses.explain;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. /api/notes · CRUD
// ─────────────────────────────────────────────────────────────────────────────

router.get('/notes', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId || req.query.userId;
    const { subjectId, chapterId, limit = 50 } = req.query;
    const filter = { userId };
    if (subjectId) filter.subjectId = subjectId;
    if (chapterId) filter.chapterId = chapterId;
    const notes = await UserNote.find(filter)
      .sort({ pinned: -1, createdAt: -1 })
      .limit(parseInt(limit))
      .lean();
    res.json({ ok: true, notes });
  } catch (err) {
    console.error('[notes/get] error:', err.message);
    res.json({ ok: true, notes: [], _fallback: true });
  }
});

router.post('/notes', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { text, chapterId, subjectId, source = 'user', aiMode } = req.body || {};
    if (!text || text.length > 2000) {
      return res.status(400).json({ ok: false, error: 'invalid-text' });
    }
    const note = await UserNote.create({ userId, text, chapterId, subjectId, source, aiMode });
    res.status(201).json({ ok: true, note });
  } catch (err) {
    console.error('[notes/post] error:', err.message);
    res.json({ ok: false, error: 'create-failed' });
  }
});

router.patch('/notes/:id', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { text, pinned } = req.body || {};
    const updates = {};
    if (typeof text === 'string') updates.text = text;
    if (typeof pinned === 'boolean') updates.pinned = pinned;
    const note = await UserNote.findOneAndUpdate(
      { _id: req.params.id, userId },
      updates,
      { new: true }
    );
    if (!note) return res.status(404).json({ ok: false, error: 'not-found' });
    res.json({ ok: true, note });
  } catch (err) {
    console.error('[notes/patch] error:', err.message);
    res.json({ ok: false, error: 'update-failed' });
  }
});

router.delete('/notes/:id', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    await UserNote.findOneAndDelete({ _id: req.params.id, userId });
    res.json({ ok: true });
  } catch (err) {
    console.error('[notes/delete] error:', err.message);
    res.json({ ok: false });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// 3. /api/bookmarks · CRUD
// ─────────────────────────────────────────────────────────────────────────────

router.get('/bookmarks', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { type, subjectId, limit = 50 } = req.query;
    const filter = { userId };
    if (type) filter.type = type;
    if (subjectId) filter.subjectId = subjectId;
    const bookmarks = await Bookmark.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .lean();
    res.json({ ok: true, bookmarks });
  } catch (err) {
    console.error('[bookmarks/get] error:', err.message);
    res.json({ ok: true, bookmarks: [], _fallback: true });
  }
});

router.post('/bookmarks', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { type, refId, label, chapterId, subjectId, pageNumber, note } = req.body || {};
    if (!refId) return res.status(400).json({ ok: false, error: 'missing-refId' });
    const bookmark = await Bookmark.findOneAndUpdate(
      { userId, type, refId },
      { userId, type, refId, label, chapterId, subjectId, pageNumber, note },
      { upsert: true, new: true }
    );
    res.status(201).json({ ok: true, bookmark });
  } catch (err) {
    console.error('[bookmarks/post] error:', err.message);
    res.json({ ok: false });
  }
});

router.delete('/bookmarks/:id', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    await Bookmark.findOneAndDelete({ _id: req.params.id, userId });
    res.json({ ok: true });
  } catch (err) {
    res.json({ ok: false });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// 4. /api/progress · GET / PATCH per chapter
// ─────────────────────────────────────────────────────────────────────────────

router.get('/progress', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { subjectId, chapterId } = req.query;
    const filter = { userId };
    if (subjectId) filter.subjectId = subjectId;
    if (chapterId) filter.chapterId = chapterId;

    const records = await Progress.find(filter).lean();
    // Compute aggregate
    const totalChapters = records.length;
    const completed = records.filter((r) => r.completedPct >= 100).length;
    const overallPct = totalChapters
      ? Math.round((completed / totalChapters) * 100)
      : 0;
    const weakTopics = [...new Set(records.flatMap((r) => r.weakTopics || []))];

    res.json({
      ok: true,
      records,
      summary: {
        totalChapters,
        completed,
        overallPct,
        weakTopics,
      },
    });
  } catch (err) {
    console.error('[progress/get] error:', err.message);
    res.json({ ok: true, records: [], summary: {}, _fallback: true });
  }
});

router.patch('/progress', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const {
      subjectId,
      chapterId,
      completedPct,
      timeSpentSeconds,
      weakTopics,
      quizScore,
    } = req.body || {};

    if (!subjectId || !chapterId) {
      return res.status(400).json({ ok: false, error: 'missing-ids' });
    }

    const updates = { lastActiveAt: new Date(), $inc: { sessionsCount: 1 } };
    const $set = {};
    if (typeof completedPct === 'number') $set.completedPct = completedPct;
    if (typeof timeSpentSeconds === 'number') {
      updates.$inc.timeSpentSeconds = timeSpentSeconds;
    }
    if (Array.isArray(weakTopics)) $set.weakTopics = weakTopics;
    if (Object.keys($set).length > 0) updates.$set = $set;
    if (quizScore) {
      updates.$push = { quizScores: quizScore };
    }

    const progress = await Progress.findOneAndUpdate(
      { userId, subjectId, chapterId },
      updates,
      { upsert: true, new: true }
    );

    res.json({ ok: true, progress });
  } catch (err) {
    console.error('[progress/patch] error:', err.message);
    res.json({ ok: false });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// 5. /api/recommendations · AI-suggested next steps
// ─────────────────────────────────────────────────────────────────────────────

router.get('/recommendations', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { context = 'dashboard', limit = 3 } = req.query;

    // Production: call services/ai-core · use AI memory + progress + weak topics
    // V1 stub: return demo recommendations based on existing progress
    const userProgress = await Progress.find({ userId })
      .sort({ lastActiveAt: -1 })
      .limit(5)
      .lean();

    const recommendations = generateDemoRecommendations(userProgress, context);
    res.json({
      ok: true,
      recommendations: recommendations.slice(0, parseInt(limit)),
      context,
    });
  } catch (err) {
    console.error('[recommendations/get] error:', err.message);
    res.json({
      ok: true,
      recommendations: [
        { id: 'r1', emoji: '📘', label: 'Math Ch 5 · Decimals', meta: '5 min', href: '/education/learn/math-class5' },
        { id: 'r2', emoji: '❓', label: 'Practice quiz', meta: '10 q', href: '/education/learn/math-class5?mode=quiz' },
        { id: 'r3', emoji: '📜', label: 'Urdu poetry · 10 min', meta: 'fun', href: '/education/learn/urdu-class5' },
      ],
      _fallback: true,
    });
  }
});

function generateDemoRecommendations(progress, context) {
  // Placeholder · production = AGT_RECO ML-driven
  const recs = [
    { id: 'r1', emoji: '📘', label: 'Continue last chapter', meta: '5 min', href: '/education/learn/math-class5' },
    { id: 'r2', emoji: '❓', label: 'Practice quiz · weak areas', meta: '10 q', href: '/education/learn/math-class5?mode=quiz' },
    { id: 'r3', emoji: '🎯', label: 'Review weak topic: Fractions', meta: '8 min', href: '/education/learn/math-class5?focus=fractions' },
    { id: 'r4', emoji: '⚡', label: 'Crash mode · 2 min refresh', meta: 'fast', href: '/education/learn/math-class5?mode=crash' },
    { id: 'r5', emoji: '📜', label: 'Urdu reward · poetry', meta: 'fun', href: '/education/learn/urdu-class5' },
  ];
  return recs;
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. /api/auth/otp-* · phone OTP flow
// ─────────────────────────────────────────────────────────────────────────────

// In-memory OTP store · production: Redis with TTL
const _otpStore = new Map(); // phone → { otp, expiresAt }

router.post('/auth/otp-send', async (req, res) => {
  try {
    const { phone } = req.body || {};
    if (!phone || !/^\+?\d{10,15}$/.test(phone.replace(/[-\s]/g, ''))) {
      return res.status(400).json({ ok: false, error: 'invalid-phone' });
    }
    // V1 demo: fixed OTP "1234" · production = generate random 4-digit + send via SMS
    const otp = '1234';
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 min
    _otpStore.set(phone, { otp, expiresAt });

    // Production: integrate with Pakistani SMS provider (JazzCash · Easypaisa · Twilio)
    console.log(`[otp-send] ${phone}: ${otp} (demo)`);

    res.json({
      ok: true,
      sent: true,
      // For demo only · production: NEVER return OTP
      _demoOtp: otp,
      expiresIn: 300, // seconds
    });
  } catch (err) {
    console.error('[otp-send] error:', err.message);
    res.json({ ok: false });
  }
});

router.post('/auth/otp-verify', async (req, res) => {
  try {
    const { phone, otp } = req.body || {};
    if (!phone || !otp) {
      return res.status(400).json({ ok: false, error: 'missing-fields' });
    }
    const stored = _otpStore.get(phone);
    if (!stored) {
      return res.status(404).json({ ok: false, error: 'no-otp-pending' });
    }
    if (stored.expiresAt < Date.now()) {
      _otpStore.delete(phone);
      return res.status(410).json({ ok: false, error: 'expired' });
    }
    if (stored.otp !== otp) {
      return res.status(401).json({ ok: false, error: 'invalid-otp' });
    }
    _otpStore.delete(phone);

    // Production: create or login user · issue JWT
    res.json({
      ok: true,
      verified: true,
      // Production: token: jwt.sign({ phone, userId }, JWT_SECRET, { expiresIn: '7d' })
      _stub: 'production-issues-jwt-here',
    });
  } catch (err) {
    console.error('[otp-verify] error:', err.message);
    res.json({ ok: false });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// 7. /api/stl/improvement-path · AI Coach
// ─────────────────────────────────────────────────────────────────────────────

router.get('/stl/improvement-path', requireAuth, async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { targetLevel = 7 } = req.query;

    // Production: fetch user's actual PSS · CRB · DMO · compute path via stlService.js
    // V1 stub: hardcoded sample path
    const currentStl = { pss: 4, crb: 2, dmo: 8 };
    const target = parseInt(targetLevel);

    const steps = computeImprovementSteps(currentStl, target);

    res.json({
      ok: true,
      currentStl,
      targetLevel: target,
      steps,
      summary: `Aap ka STL L${Math.min(currentStl.pss, currentStl.crb, currentStl.dmo)} hai. Yeh ${steps.length} steps follow karein · ${steps.reduce((a, s) => a + s.estimatedDays, 0)} din me L${target} tak.`,
      authority: 'A1', // recommend only · per F.13/F.21
      disclaimer:
        'Yeh suggestions hain · final decision aap ka hai. AI sirf mashwara deta hai.',
    });
  } catch (err) {
    console.error('[stl/improvement-path] error:', err.message);
    res.json({ ok: false });
  }
});

function computeImprovementSteps(current, target) {
  // Mirrors apps/web/lib/stl/min-chain.ts suggestImprovementPath()
  const steps = [];
  const { pss = 0, crb = 0, dmo = 0 } = current;

  if (pss < 4 && target >= 4) {
    steps.push({
      action: 'Verify CNIC + selfie + address',
      impact: `+${4 - pss} PSS · +${(4 - pss) * 0.4} STL`,
      estimatedDays: 1,
      cta: { label: 'Complete KYC', href: '/kyc' },
    });
  }
  if (pss < 6 && target >= 6) {
    steps.push({
      action: 'Complete video KYC + business proof',
      impact: `+${6 - pss} PSS · +${(6 - pss) * 0.4} STL`,
      estimatedDays: 3,
      cta: { label: 'Video KYC', href: '/kyc?level=6' },
    });
  }
  if (crb < 3 && target >= 3) {
    steps.push({
      action: 'Take any CRB exam',
      impact: '+1-3 CRB · +0.4-1.2 STL',
      estimatedDays: 1,
      cta: { label: 'Take exam', href: '/crb/exams' },
    });
  }
  if (crb < 6 && target >= 6) {
    steps.push({
      action: 'Complete subject-specific CRB cert',
      impact: '+2-3 CRB · +0.8-1.2 STL',
      estimatedDays: 7,
      cta: { label: 'Subject exam', href: '/crb/exams?level=6' },
    });
  }
  if (dmo < 7 && target >= 4) {
    steps.push({
      action: 'Resolve open complaints + maintain clean record',
      impact: '+1-2 DMO · +0.4-0.8 STL',
      estimatedDays: 30,
      cta: { label: 'Open complaints', href: '/complaints/my' },
    });
  }

  return steps;
}

// ─────────────────────────────────────────────────────────────────────────────
// HEALTH check
// ─────────────────────────────────────────────────────────────────────────────

router.get('/v1/health', (req, res) => {
  res.json({
    ok: true,
    endpoints: [
      'POST /api/learn/ai',
      'GET/POST/PATCH/DELETE /api/notes',
      'GET/POST/DELETE /api/bookmarks',
      'GET/PATCH /api/progress',
      'GET /api/recommendations',
      'POST /api/auth/otp-send',
      'POST /api/auth/otp-verify',
      'GET /api/stl/improvement-path',
    ],
    safetyChecks: [
      'sensitive-subject auto-route (medical/legal/billing/abuse/self-harm)',
      'auth required on all writes',
      '200 fallback on Mongo failure (UI never breaks)',
      'A1 only for AI Coach (recommend · never auto-act)',
    ],
    version: 'V1',
    timestamp: new Date().toISOString(),
  });
});

export default router;
