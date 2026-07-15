# 📨 EHB AI · Notification Template Library V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Authority:** Dev-team contract per Production Blueprint §11
> **Scope:** Transactional notifications · SMS · WhatsApp · Email · Push

---

## 1. Why a centralized template library?

Without this · every dev hand-writes copy · 4 problems emerge:
1. **Cost waste:** Urdu-script SMS = 4× Roman Urdu (unicode encoding)
2. **Compliance risk:** PDP Bill requires consent footers · easy to forget
3. **Consistency drift:** "Mubarak" in one place · "congrats" in another
4. **WhatsApp template approval:** Meta requires pre-registered templates · ad-hoc copy gets blocked

**Solution:** all 12 V1 notifications defined once in `apps/web/lib/notifications/templates.ts` · server uses same registry.

---

## 2. Files locked

| File | Purpose |
|------|---------|
| `apps/web/lib/notifications/templates.ts` | Template registry · renderers · validators |
| `services/api/src/services/notificationDispatcher.js` | Outbound channel dispatch (SMS/WA/Email/Push) |
| `services/api/src/services/notificationService.js` | (existing) In-app bell-icon notifications |
| `_master-3/10-NOTIFICATION-TEMPLATES.md` | This document |

---

## 3. The 12 V1 templates

| ID | Channels | Trigger | Locales |
|----|----------|---------|---------|
| `otp.signup` | SMS | Phone verify | UR/EN/Roman |
| `welcome.new-user` | SMS+WA | After signup | UR/EN/Roman |
| `class.reminder` | Push+SMS | Scheduled study | UR/EN/Roman |
| `progress.weekly-digest` | WA+Email | Sunday 8pm | UR/EN/Roman |
| `tutor.onboarding-complete` | SMS+Email | PSS+CRB pass | UR/EN/Roman |
| `tutor.first-earning` | WA+SMS | First payment | UR/EN/Roman |
| `payout.confirmed` | SMS+Email | Withdrawal | UR/EN/Roman |
| `refill.cert-expiring` | SMS+Email+Push | 30/14/3 days before | UR/EN/Roman |
| `complaint.received` | SMS+Email | DMO ack | UR/EN/Roman |
| `account.suspended` | SMS+Email | DMO action | UR/EN/Roman |
| `stl.upgrade-unlocked` | Push+WA | New STL level | UR/EN/Roman |
| `quiz.streak-broken` | Push | Streak ends | UR/EN/Roman |

---

## 4. Locale strategy (Pakistan-first)

| Locale | When to use | Rendering note |
|--------|-------------|----------------|
| `roman-ur` (default) | All SMS · low-tech users | GSM-7 encoding · 160 char/segment |
| `en` | English-confident users · email | GSM-7 encoding · 160 char/segment |
| `ur` (Urdu script) | Premium UI · Urdu-only users | Unicode · 70 char/segment · 4× cost |

**Default = Roman Urdu** because:
1. Works on every Pakistani phone (no font issue)
2. 4× cheaper SMS than Urdu script
3. Most adults read it natively
4. Younger users prefer it

User can change preference in `/profile` settings · respect everywhere.

---

## 5. Cost characteristics

### SMS (per Pakistan rates)

| Encoding | Per segment | Multi-segment cost |
|----------|-------------|--------------------|
| GSM-7 (Roman/English) | Rs 0.50 | 2 seg = Rs 1.00 |
| Unicode (Urdu script) | Rs 2.00 | 2 seg = Rs 4.00 |

**Lesson:** every SMS template MUST stay under 1 GSM-7 segment if Roman Urdu is default. Validator warns at 2+ segments.

### WhatsApp Business (Meta Cloud API)

- Marketing template: ~Rs 1.20/msg
- Utility template: ~Rs 0.40/msg ← we use this for all transactional
- Authentication template: ~Rs 0.20/msg ← OTP if we shift OTP to WA

### Email

- Postmark: $1.50 / 1000 emails ≈ Rs 0.40/email
- Free for first 100/month

### Push (FCM/APNS)

- Free unlimited

**Cost order (cheapest→expensive):** Push (free) < Email (Rs 0.40) < WhatsApp utility (Rs 0.40) < SMS GSM-7 (Rs 0.50) < WhatsApp marketing (Rs 1.20) < SMS unicode (Rs 2.00)

**Routing rule (per F.7 cost gate):**
1. If user has app installed AND has device token → try **push** first
2. If push fails OR no app → try **WhatsApp utility template**
3. If WA fails → fallback to **SMS Roman Urdu**
4. Email = always sent in parallel for important records (payout, suspension)

---

## 6. Usage examples

### 6.1 Send OTP (server-side · in route handler)

```js
// 1. Render template (TS imports work via tsx/ts-node OR pre-built JS)
import { renderAll } from '../../web/lib/notifications/templates';
import { dispatch } from './services/notificationDispatcher.js';

const rendered = renderAll('otp.signup', { otp: '4823' }, 'roman-ur');

// 2. Dispatch via channels
const res = await dispatch({
  userId: 'u_abc',
  templateId: 'otp.signup',
  recipient: { phone: '+923001234567' },
  rendered,
  urgent: true, // bypass quiet hours
});

// res = { sent: [{channel:'sms', messageId, cost:0.5}], skipped: [], totalCost: 0.5 }
```

### 6.2 Send weekly progress digest (cron Sunday 8pm)

```js
const users = await User.find({ enabledWeeklyDigest: true });
for (const u of users) {
  const rendered = renderAll('progress.weekly-digest', {
    name: u.firstName,
    minutesStudied: u.weekStats.minutes,
    quizzesPassed: u.weekStats.quizzes,
    weakArea: u.weekStats.topWeakArea,
    streak: u.streakDays,
  }, u.localePref || 'roman-ur');

  await dispatch({
    userId: u._id,
    templateId: 'progress.weekly-digest',
    recipient: { phone: u.phone, email: u.email },
    rendered,
    preferences: u.notificationPrefs,
  });
}
```

### 6.3 Validate template before deploying

```ts
import { validateTemplate, listTemplates } from '@/lib/notifications/templates';

// Check before triggering
const v = validateTemplate('class.reminder', { subject: 'Math', time: '6pm' });
if (!v.ok) {
  console.error('Missing vars:', v.missingVars);
  console.warn('Warnings:', v.warnings);
}

// List all templates (admin UI)
const all = listTemplates();
// → [{ id, description, channels, variables }, ...]
```

---

## 7. Validator behavior

`validateTemplate(id, vars)` returns `{ ok, missingVars, warnings }`:

- **`ok: false`** → required variables missing · do NOT dispatch
- **`warnings`** → SMS exceeds 2 segments · cost waste · consider shortening
- **`ok: true · warnings: []`** → safe to send

Test in CI:

```js
import { TEMPLATES, validateTemplate } from '@/lib/notifications/templates';

describe('templates', () => {
  for (const id of Object.keys(TEMPLATES)) {
    test(`${id} renders with sample vars`, () => {
      const sampleVars = TEMPLATES[id].variables.reduce((a, k) => ({ ...a, [k]: 'sample' }), {});
      const v = validateTemplate(id, sampleVars);
      expect(v.ok).toBe(true);
      expect(v.warnings).toEqual([]); // strict: no SMS overflow
    });
  }
});
```

---

## 8. Quiet hours · user preferences

Default user notification preferences:

```ts
{
  allowSms: true,
  allowWa: true,
  allowEmail: true,
  allowPush: true,
  quietHours: { startHour: 22, endHour: 7, timezone: 'Asia/Karachi' },
  localePref: 'roman-ur',
}
```

Quiet hours = no notifications between 22:00 - 07:00 PKT **EXCEPT** urgent:
- OTP (auth)
- DMO action (suspension · complaint final ruling)
- CRB cert expiring TODAY (last-day reminder)

Pass `urgent: true` to `dispatch()` to bypass.

---

## 9. Provider migration (V1 → production)

### V1 (current)

All providers are **stubs** that `console.log` instead of sending. Useful for:
- Local dev (no API keys needed)
- E2E test (assert log output)
- Demo/screenshot

### Production swap (per Sprint S2)

#### SMS · Pakistan native first
1. **Jazz Business API** (cheapest for +92 numbers · ~Rs 0.50/msg)
   - Sign up: jazz.com.pk/business → Business SMS
   - Env: `JAZZ_API_KEY`, `JAZZ_SENDER_ID`
2. **Twilio** (international fallback · also handles +92 with markup)
   - Env: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`

Replace `createSmsProvider()` body:

```js
import twilio from 'twilio';
const tw = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

return {
  name: 'twilio-sms',
  async send({ to, text, encoding, segments }) {
    const msg = await tw.messages.create({
      from: process.env.TWILIO_FROM_NUMBER,
      to,
      body: text,
    });
    return { ok: true, messageId: msg.sid, cost: estimateSmsCost(segments, encoding) };
  },
};
```

#### WhatsApp · Meta Cloud API
1. Register at developers.facebook.com → WhatsApp Business
2. Verify business · get `PHONE_NUMBER_ID` · `BUSINESS_ACCOUNT_ID`
3. Create + submit each template (e.g., `ehb_welcome_v1`) for approval (~24h)
4. Once approved · use as `templateName` in render output

```js
return {
  name: 'meta-wa',
  async send({ to, templateName, language, components }) {
    const res = await fetch(`https://graph.facebook.com/v18.0/${process.env.WA_PHONE_ID}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.WA_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to,
        type: 'template',
        template: { name: templateName, language: { code: language }, components },
      }),
    });
    const data = await res.json();
    return { ok: !!data.messages?.[0]?.id, messageId: data.messages?.[0]?.id, cost: 0.4 };
  },
};
```

#### Email · Postmark
```js
import postmark from 'postmark';
const pm = new postmark.ServerClient(process.env.POSTMARK_TOKEN);

return {
  name: 'postmark',
  async send({ to, subject, text, html }) {
    const r = await pm.sendEmail({
      From: 'noreply@ehb.ai',
      To: to,
      Subject: subject,
      TextBody: text,
      HtmlBody: html,
      MessageStream: 'outbound',
    });
    return { ok: r.ErrorCode === 0, messageId: r.MessageID, cost: 0.4 / 1000 };
  },
};
```

#### Push · Expo
```js
import { Expo } from 'expo-server-sdk';
const expo = new Expo();

return {
  name: 'expo-push',
  async send({ deviceToken, title, body, data }) {
    if (!Expo.isExpoPushToken(deviceToken)) return { ok: false };
    const tickets = await expo.sendPushNotificationsAsync([
      { to: deviceToken, title, body, data, sound: 'default' },
    ]);
    return { ok: tickets[0]?.status === 'ok', messageId: tickets[0]?.id, cost: 0 };
  },
};
```

---

## 10. WhatsApp template approval checklist

Before going live · register each template with Meta:

- [ ] `ehb_welcome_v1` (welcome.new-user · UR + EN)
- [ ] `ehb_weekly_progress_v1` (progress.weekly-digest · UR + EN)
- [ ] `ehb_tutor_first_earning_v1` (tutor.first-earning · UR + EN)
- [ ] `ehb_stl_upgrade_v1` (stl.upgrade-unlocked · UR + EN)

Each needs:
1. Template name (snake_case · matches `templateName` in registry)
2. Language code (`en` · `ur`)
3. Body with `{{1}}, {{2}}, ...` placeholders
4. Category (UTILITY · MARKETING · AUTHENTICATION)
5. Sample values for each placeholder

Approval takes 24-72h · plan ahead.

---

## 11. PDP Bill compliance

### 11.1 Consent

User must explicitly opt-in to non-essential channels at signup:

```
[ ] Send me class reminders & study tips via WhatsApp & SMS
[ ] Send me email digests
```

OTP and account-action notifications (suspension · payout) are **transactional** · no opt-in needed (legitimate interest).

### 11.2 Opt-out

Every marketing/non-urgent message must include opt-out:
- SMS: "Reply STOP to unsubscribe" (append automatically · adds 27 chars)
- WhatsApp: "Reply STOP" footer in template body
- Email: visible unsubscribe link in footer

### 11.3 Data minimization

- Phone/email never logged plaintext (use `maskPhone` / `maskEmail`)
- Audit log only stores hash of (userId + templateId + timestamp)
- 7-year retention for audit · purge raw payloads after 30 days

---

## 12. Testing checklist

- [ ] **Unit:** Each template renders with sample vars · no missing slots
- [ ] **Unit:** SMS segment count ≤2 for all locales · all templates
- [ ] **Unit:** GSM-7 detection correctly identifies Latin-only text
- [ ] **Unit:** Roman Urdu test strings classify as GSM-7 (Rs 0.50 cost)
- [ ] **Unit:** Urdu script test strings classify as Unicode (Rs 2.00 cost)
- [ ] **Integration:** Dispatch to all 4 channels in parallel · no leak
- [ ] **Integration:** Quiet hours blocks non-urgent · allows urgent
- [ ] **Integration:** Rate limit kicks in at 11th send/min
- [ ] **Integration:** User preference opt-out skips that channel
- [ ] **E2E:** Sign up flow → OTP arrives via SMS in <10s
- [ ] **E2E:** Tutor passes CRB → email + SMS arrive
- [ ] **E2E:** WhatsApp template fails → fallback to SMS works
- [ ] **Cost test:** Welcome message in Urdu = correctly flagged as 2 SMS segments

---

## 13. Future work (not V1)

- **A/B testing:** template-level variants · measure click-through
- **Personalization layer:** AI-generated subject lines per user persona
- **Smart routing ML:** model predicts best channel per user
- **Transactional voice (TTS):** OTP via voice call for elderly users
- **Multi-AI variant:** AGT_REWORD agent customizes copy per user mood
- **Geofencing:** local language fallback (Sindhi · Pashto · Punjabi)
- **In-thread replies:** WhatsApp button responses → bot triage

---

*EHB AI · Notification Template Library v1.0 · 2026-05-09 · author: Claude*
