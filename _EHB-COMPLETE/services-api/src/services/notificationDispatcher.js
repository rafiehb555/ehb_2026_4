/**
 * EHB AI · Outbound Notification Dispatcher
 *
 * Sends rendered templates over external channels:
 *   - sms       → Twilio (international) · Jazz API (Pakistan native)
 *   - whatsapp  → Meta Cloud API · Twilio WA fallback
 *   - email     → Postmark (transactional) · SendGrid backup
 *   - push      → FCM (Android+iOS via Expo)
 *
 * NOTE: For in-app notifications (Mongo-stored bell icon items) use
 * existing notificationService.js · this dispatcher is for OUTBOUND only.
 *
 * Template rendering happens client-side or pre-call · pass `rendered`
 * object from apps/web/lib/notifications/templates.ts renderAll() output.
 *
 * Pakistan-first cost optimization (per Production Blueprint §11):
 *   - SMS unicode = 4× cost · prefer Roman Urdu for SMS
 *   - WhatsApp = ~Rs 0.40/msg · cheaper than SMS for >1 segment
 *   - Push = free · always try first if app installed
 *
 * Per F.13 audit · all sends logged 7-year retention.
 *
 * 🚨 SAFETY:
 *   - Never log PII plaintext · hash for analytics
 *   - Rate limit per user (10/min) · prevent abuse
 *   - Quiet hours: 22:00 - 07:00 PKT · only urgent (CRB · DMO · OTP)
 *   - User preference: respect channel opt-outs
 */

import crypto from 'crypto';

// ─────────────────────────────────────────────────────────────────────────────
// Provider adapter registry · swap real impls when keys available
// ─────────────────────────────────────────────────────────────────────────────

const providers = {
  sms: createSmsProvider(),
  whatsapp: createWhatsAppProvider(),
  email: createEmailProvider(),
  push: createPushProvider(),
};

function createSmsProvider() {
  return {
    name: 'stub-sms',
    async send({ to, text, encoding, segments }) {
      // Production: detect country code · route Pakistan numbers to Jazz · others to Twilio
      // const isPakistan = /^\+92|^03/.test(to);
      // if (isPakistan && process.env.JAZZ_API_KEY) return jazzSend(to, text);
      // if (process.env.TWILIO_ACCOUNT_SID) return twilioSendSms(to, text);
      console.log(`[sms→${maskPhone(to)}] (${encoding} · ${segments}seg) ${text.substring(0, 80)}…`);
      return {
        ok: true,
        messageId: `stub-sms-${Date.now()}`,
        cost: estimateSmsCost(segments, encoding),
      };
    },
  };
}

function createWhatsAppProvider() {
  return {
    name: 'stub-wa',
    async send({ to, templateName, language, components, preview }) {
      // Production: Meta Cloud API
      // const res = await fetch(`https://graph.facebook.com/v18.0/${PHONE_ID}/messages`, ...)
      console.log(`[wa→${maskPhone(to)}] template=${templateName} lang=${language}`);
      console.log(`  preview: ${(preview || '').substring(0, 100)}…`);
      return { ok: true, messageId: `stub-wa-${Date.now()}`, cost: 0.4 };
    },
  };
}

function createEmailProvider() {
  return {
    name: 'stub-email',
    async send({ to, subject, text, html }) {
      // Production: Postmark / SendGrid
      console.log(`[email→${maskEmail(to)}] subj="${subject}"`);
      return { ok: true, messageId: `stub-email-${Date.now()}`, cost: 0 };
    },
  };
}

function createPushProvider() {
  return {
    name: 'stub-push',
    async send({ deviceToken, title, body, data }) {
      // Production: Expo Push API or FCM directly
      console.log(`[push→${(deviceToken || '').substring(0, 8)}…] ${title}`);
      return { ok: true, messageId: `stub-push-${Date.now()}`, cost: 0 };
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Send dispatcher · accepts pre-rendered templates from templates.ts
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Send a notification across one or more channels.
 *
 * @param {object} args
 * @param {string} args.userId
 * @param {string} args.templateId — for audit/analytics
 * @param {object} args.recipient — { phone, email, deviceToken }
 * @param {object} args.rendered — output of renderAll() from templates.ts
 * @param {string[]} [args.channels] — override · default = all rendered channels
 * @param {object} [args.preferences] — { allowSms, allowWa, allowEmail, allowPush, quietHours }
 * @param {boolean} [args.urgent] — bypass quiet hours
 * @returns {Promise<{sent:object[], skipped:string[], totalCost:number}>}
 */
export async function dispatch({
  userId,
  templateId,
  recipient,
  rendered,
  channels,
  preferences = {},
  urgent = false,
}) {
  const result = { sent: [], skipped: [], totalCost: 0, totalErrors: 0 };

  // Validation
  if (!rendered?.validation?.ok) {
    result.skipped.push(
      `validation-failed: ${(rendered?.validation?.missingVars || []).join(',')}`,
    );
    return result;
  }

  // Quiet hours check
  if (!urgent && isQuietHours(preferences.quietHours)) {
    result.skipped.push('quiet-hours');
    return result;
  }

  // Rate limit check (V1 in-memory · production = Redis sliding window)
  if (isRateLimited(userId)) {
    result.skipped.push('rate-limited');
    return result;
  }
  recordSend(userId);

  // Determine channels to attempt (preference + availability)
  const requestedChannels = channels || availableChannels(rendered);
  const allowedChannels = requestedChannels.filter((c) => isAllowed(c, preferences));

  // Send each channel in parallel for speed
  const sends = allowedChannels.map(async (ch) => {
    try {
      let res;
      switch (ch) {
        case 'sms':
          if (!recipient?.phone) return { skip: 'sms:no-phone' };
          res = await providers.sms.send({ to: recipient.phone, ...rendered.sms });
          break;
        case 'whatsapp':
          if (!recipient?.phone) return { skip: 'whatsapp:no-phone' };
          res = await providers.whatsapp.send({ to: recipient.phone, ...rendered.whatsapp });
          break;
        case 'email':
          if (!recipient?.email) return { skip: 'email:no-address' };
          res = await providers.email.send({ to: recipient.email, ...rendered.email });
          break;
        case 'push':
          if (!recipient?.deviceToken) return { skip: 'push:no-token' };
          res = await providers.push.send({ deviceToken: recipient.deviceToken, ...rendered.push });
          break;
        default:
          return { skip: `${ch}:unknown` };
      }
      return res?.ok ? { sent: { channel: ch, messageId: res.messageId, cost: res.cost || 0 } } : { skip: `${ch}:provider-failed` };
    } catch (err) {
      console.error(`[notification] ${ch} error:`, err.message);
      return { skip: `${ch}:exception` };
    }
  });

  const outcomes = await Promise.all(sends);
  for (const o of outcomes) {
    if (o.sent) {
      result.sent.push(o.sent);
      result.totalCost += o.sent.cost || 0;
    } else if (o.skip) {
      result.skipped.push(o.skip);
      result.totalErrors += o.skip.includes('failed') || o.skip.includes('exception') ? 1 : 0;
    }
  }

  // Audit log (production: insert into notifications collection · 7-year)
  await logSend({
    userId,
    templateId,
    channels: result.sent.map((s) => s.channel),
    skipped: result.skipped,
    cost: result.totalCost,
    timestamp: new Date(),
  });

  return result;
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function availableChannels(rendered) {
  const out = [];
  if (rendered.sms) out.push('sms');
  if (rendered.whatsapp) out.push('whatsapp');
  if (rendered.email) out.push('email');
  if (rendered.push) out.push('push');
  return out;
}

function isAllowed(channel, prefs) {
  switch (channel) {
    case 'sms':
      return prefs.allowSms !== false;
    case 'whatsapp':
      return prefs.allowWa !== false;
    case 'email':
      return prefs.allowEmail !== false;
    case 'push':
      return prefs.allowPush !== false;
  }
  return true;
}

function isQuietHours(qh) {
  if (!qh) return false;
  const now = new Date();
  const pktHour = (now.getUTCHours() + 5) % 24; // PKT = UTC+5
  if (qh.startHour > qh.endHour) {
    return pktHour >= qh.startHour || pktHour < qh.endHour;
  }
  return pktHour >= qh.startHour && pktHour < qh.endHour;
}

// ─── Rate limit (in-memory · production = Redis) ─────────────────────────────

const _userSendLog = new Map(); // userId → number[] of timestamps
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 min
const RATE_LIMIT_MAX = 10;

function isRateLimited(userId) {
  const now = Date.now();
  const log = _userSendLog.get(userId) || [];
  const recent = log.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  return recent.length >= RATE_LIMIT_MAX;
}

function recordSend(userId) {
  const now = Date.now();
  const log = _userSendLog.get(userId) || [];
  log.push(now);
  // keep only recent
  _userSendLog.set(
    userId,
    log.filter((t) => now - t < RATE_LIMIT_WINDOW_MS),
  );
}

// ─── Cost ─────────────────────────────────────────────────────────────────────

function estimateSmsCost(segments, encoding) {
  // Pakistan rates (approx): GSM-7 single Rs 0.50 · Unicode single Rs 2.00
  const perSegment = encoding === 'gsm-7' ? 0.5 : 2.0;
  return segments * perSegment;
}

// ─── PII masking ─────────────────────────────────────────────────────────────

function maskPhone(phone) {
  if (!phone) return '***';
  return phone.length > 4 ? phone.substring(0, 4) + '***' + phone.slice(-2) : '***';
}

function maskEmail(email) {
  if (!email) return '***';
  const [u, d] = email.split('@');
  return (u?.substring(0, 2) || '') + '***@' + (d || '');
}

async function logSend(entry) {
  const hash = crypto
    .createHash('sha256')
    .update(`${entry.userId}-${entry.templateId}-${entry.timestamp.toISOString()}`)
    .digest('hex')
    .substring(0, 12);
  console.log(
    `[notify-audit ${hash}] user=${entry.userId} tpl=${entry.templateId} sent=${entry.channels.join(',') || 'none'} skip=${entry.skipped.join(',') || 'none'} cost=Rs${entry.cost?.toFixed(2) || 0}`,
  );
  // Production: insert into Mongo NotificationAudit collection
  // await NotificationAudit.create({ ...entry, hash });
}

export default { dispatch };
