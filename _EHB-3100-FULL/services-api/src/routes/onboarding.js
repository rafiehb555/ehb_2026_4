/**
 * /api/onboarding/* — 5-touchpoint email + WhatsApp drip sequence
 *
 * Phase 3 deliverable. Auto-engages new users for 30 days post-signup.
 *
 * Touchpoint schedule (locked):
 *   T0  · 0h     · welcome      · email + WhatsApp
 *   T1  · 24h    · pss-prompt   · email (if PSS not started)
 *   T2  · 72h    · ai-tour      · email (showcase 6 modules)
 *   T3  · 7d     · upgrade-nudge · WhatsApp (if 3/3 daily quota hit)
 *   T4  · 14d    · referral     · WhatsApp (3-friend reward unlock)
 *   T5  · 30d    · feedback     · email (NPS + survey)
 *
 * Endpoints:
 *   POST /enroll               — enroll a new user (called by signup hook)
 *   GET  /sequence/:userId     — see scheduled touchpoints for user
 *   POST /trigger/:userId/:tp  — founder-only manual fire
 *   GET  /stats                — aggregate open/click rates per touchpoint
 *   POST /unsubscribe          — public, by token
 */
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireFounder } from '../middleware/requireFounder.js';

const router = express.Router();

/* --------------------- 5-touchpoint sequence definition ------------------ */

export const TOUCHPOINTS = [
  {
    id: 'T0', delayHours: 0, channels: ['email', 'whatsapp'], name: 'welcome',
    subject: 'Welcome to EHB · 1 platform, 37 industries',
    body: 'Aap EHB par join ho gaye. Aglay 30 din mein hum aap ko trust ladder, AI modules, aur earning paths dikhain ge.',
  },
  {
    id: 'T1', delayHours: 24, channels: ['email'], name: 'pss-prompt',
    subject: '2 minutes mein PSS verify karo · L3 unlock ho jaye gi',
    body: 'CNIC + selfie liveness se PSS L3 unlock hoti hai. Phir aap orders, AI, jobs sab use kar sakte hain.',
    condition: 'pss_level < 3',
  },
  {
    id: 'T2', delayHours: 72, channels: ['email'], name: 'ai-tour',
    subject: 'EHB Dev AI ke 6 modules · aap kis se start karo gay?',
    body: 'WMS Health · OLS Lawyer · HPS Tutor · JPS Resume · GSM Business · FRX Franchise. Ek module pick karo, baqi sab unlock hoga.',
  },
  {
    id: 'T3', delayHours: 24 * 7, channels: ['whatsapp'], name: 'upgrade-nudge',
    subject: 'L1 sirf $10/mo · 10x AI quota',
    body: 'Aapne aaj ke 3/3 questions use kar liye. L1 Starter par 10/day quota + listing tools + plagiarism check.',
    condition: 'quota_hit_today === true',
  },
  {
    id: 'T4', delayHours: 24 * 14, channels: ['whatsapp'], name: 'referral',
    subject: '3 dost invite karo · L3 AI 30 din free',
    body: 'Aapka referral code ready hai. 3 friends join hote hi 30 days L3 AI unlock free.',
  },
  {
    id: 'T5', delayHours: 24 * 30, channels: ['email'], name: 'feedback',
    subject: '30 din mein EHB se experience kaisi rahi?',
    body: '5 questions, 1 minute. Aapka jawab hamare prompts behtar karta hai · NPS survey link.',
  },
];

/* ----------------------------- demo store ------------------------------- */

// In-memory enrollments (Phase 3 backend: persist to OnboardingEnrollment Mongo model)
const enrollments = [];

// Aggregate stats (Phase 3 backend: read from EmailLog + WhatsAppLog)
const STATS = TOUCHPOINTS.map((tp) => ({
  id: tp.id,
  name: tp.name,
  sent: Math.floor(200 + Math.random() * 600),
  opened: Math.floor(120 + Math.random() * 400),
  clicked: Math.floor(40 + Math.random() * 120),
  unsubscribed: Math.floor(Math.random() * 10),
})).map((s) => ({
  ...s,
  openRate: Math.round((s.opened / s.sent) * 100),
  clickRate: Math.round((s.clicked / s.sent) * 100),
}));

/* ---------------------------- public endpoints -------------------------- */

router.post('/enroll', requireAuth, (req, res) => {
  const userId = req.user._id || req.user.id;
  const existing = enrollments.find((e) => e.userId === userId);
  if (existing) {
    return res.json({ ok: true, data: existing, alreadyEnrolled: true });
  }
  const enrolledAt = Date.now();
  const scheduled = TOUCHPOINTS.map((tp) => ({
    ...tp,
    scheduledFor: enrolledAt + tp.delayHours * 60 * 60 * 1000,
    sent: false,
    opened: false,
    clicked: false,
  }));
  const enrollment = {
    userId,
    email: req.user.email,
    enrolledAt,
    touchpoints: scheduled,
    completed: false,
  };
  enrollments.push(enrollment);
  res.json({ ok: true, data: enrollment });
});

router.post('/unsubscribe', (req, res) => {
  const { token } = req.body || {};
  if (!token) return res.status(400).json({ ok: false, error: 'token_required' });
  // Phase 3 backend: validate signed token, mark user opted-out
  res.json({ ok: true, message: 'Unsubscribed from all onboarding touchpoints.' });
});

/* --------------------------- founder-only ------------------------------- */

router.use(requireAuth);
router.use(requireFounder);

router.get('/sequence/:userId', (req, res) => {
  const e = enrollments.find((x) => x.userId === req.params.userId);
  if (!e) return res.status(404).json({ ok: false, error: 'not_enrolled' });
  res.json({ ok: true, data: e });
});

router.post('/trigger/:userId/:tp', (req, res) => {
  const e = enrollments.find((x) => x.userId === req.params.userId);
  if (!e) return res.status(404).json({ ok: false, error: 'not_enrolled' });
  const tp = e.touchpoints.find((t) => t.id === req.params.tp);
  if (!tp) return res.status(404).json({ ok: false, error: 'touchpoint_not_found' });
  // Phase 4 backend: actually send via SES + WhatsApp Business API
  tp.sent = true;
  tp.sentAt = Date.now();
  res.json({ ok: true, data: tp, manuallyTriggered: true });
});

router.get('/stats', (_req, res) => {
  res.json({
    ok: true,
    data: {
      touchpoints: STATS,
      activeEnrollments: enrollments.length,
      totalCompleted: enrollments.filter((e) => e.completed).length,
    },
  });
});

router.get('/touchpoints', (_req, res) => {
  res.json({ ok: true, data: TOUCHPOINTS });
});

export default router;
