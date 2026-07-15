# 📡 EHB AI · Server-Sent Events (SSE) Streaming Protocol

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Authority:** Dev-team contract per Production Blueprint §6.4 + File 3 §9
> **Scope:** `POST /api/learn/ai` · streaming AI Tutor responses

---

## 1. Why SSE (not WebSocket)

| Reason | SSE | WebSocket |
|--------|-----|-----------|
| One-way server→client | ✅ Perfect fit | Overkill |
| HTTP/2 multiplexing | ✅ Native | Custom |
| Auto-reconnect | ✅ Built-in | Manual |
| Auth (cookies/JWT) | ✅ Standard | Extra dance |
| Browser support | ✅ Universal | ✅ Universal |
| Proxy/CDN compatible | ✅ Yes | Sometimes broken |
| OpenAI streaming maps to | ✅ Direct passthrough | Translation layer |

**Decision:** SSE for tutor streaming. WebSocket reserved for later real-time
features (live tutor calls · multiplayer quiz · franchise dashboard).

---

## 2. Endpoint contract

### Request

```http
POST /api/learn/ai?stream=1 HTTP/1.1
Content-Type: application/json
Accept: text/event-stream

{
  "mode": "eli5",
  "query": "Explain fractions",
  "subjectId": "math-class5",
  "chapterId": "ch5",
  "weakAreas": ["division", "decimals"],
  "languagePref": "roman-ur"
}
```

**Stream activation** (server picks SSE if EITHER):
- `?stream=1` query param
- `Accept: text/event-stream` header

Otherwise legacy JSON path returns single `{ type, text, tags, suggestionChips }`.

### Response (SSE)

```
HTTP/1.1 200 OK
Content-Type: text/event-stream; charset=utf-8
Cache-Control: no-cache, no-transform
Connection: keep-alive
X-Accel-Buffering: no
```

---

## 3. Event protocol (in order)

### 3.1 `event: meta` — once at start

```
event: meta
data: {"service":"AGT_TUTOR","stl":7,"source":"math-class5","model":"gpt-4o-mini","type":"eli5"}
```

UI uses this to populate the Multi-AI Box transparency footer **before** tokens arrive.

### 3.2 `event: token` — many

```
event: token
data: {"text":"Beta · "}

event: token
data: {"text":"imagine "}

event: token
data: {"text":"ammi "}
```

UI appends `text` to the response area as each event arrives. One token can be
a word, partial word, or whitespace — depends on tokenizer.

### 3.3 `event: chips` — once after final token

```
event: chips
data: {"chips":["Roti example aur","Quiz lo","Continue"]}
```

UI replaces the suggestion chips below the response.

### 3.4 `event: done` — once at end

```
event: done
data: {"cost":0.0002,"totalTokens":47,"durationMs":1250}
```

UI hides the streaming cursor, enables 👍/👎 buttons, logs telemetry.

### 3.5 `event: error` — optional, only on failure

```
event: error
data: {"message":"upstream-timeout","fallback":true}
```

If `fallback: true`, UI shows canned response. If false, show error toast.

---

## 4. Sensitive subject auto-route (per F.21 §4.5)

If query matches `SENSITIVE_PATTERNS` (medical · legal · billing · abuse · self-harm),
server **does NOT stream**. Instead returns single JSON response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "type": "human-route",
  "message": "Yeh sensitive topic hai · main aap ko ek insan se baat karwana zyada acha samjhta hu.",
  "routes": [
    {"label":"Talk to a human","href":"/support"},
    {"label":"Crisis hotline","href":"/concepts#crisis"}
  ],
  "blockedReason": "sensitive-subject"
}
```

Client SSE consumer must detect `Content-Type: application/json` and parse as
JSON instead of opening event stream.

---

## 5. Client implementation

**EventSource won't work** — it's GET-only and doesn't accept request body.
Use `fetch` + `ReadableStream`. Reference implementation:

`apps/web/lib/education/ai-stream.ts` — exposes `streamAiTutor(options)`
with handlers: `onMeta · onToken · onChips · onDone · onError · onHumanRoute`.

### Usage

```ts
import { streamAiTutor } from '@/lib/education/ai-stream';

const ctrl = new AbortController();

await streamAiTutor({
  body: { mode: 'eli5', query, subjectId, languagePref: 'roman-ur' },
  signal: ctrl.signal,
  onMeta: (m) => setMeta(m),
  onToken: (t) => setText((prev) => prev + t),
  onChips: (c) => setChips(c),
  onDone: () => setStreaming(false),
  onError: () => fallbackToCannedResponse(),
  onHumanRoute: (msg) => routeToHuman(msg),
});

// Cancel on unmount or new request:
ctrl.abort();
```

---

## 6. Server implementation (production transition)

Current V1 stub uses canned `splitToTokens` + 25ms delay loop.
Replace in `services/api/src/routes/v1Endpoints.js` `streamAiResponse()`:

```js
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Inside streamAiResponse:
const stream = await openai.chat.completions.create({
  model: meta.model,
  messages: [
    { role: 'system', content: AGT_TUTOR_SYSTEM_PROMPT },
    { role: 'user', content: userQuery },
  ],
  stream: true,
  max_tokens: 800,
});

let totalTokens = 0;
for await (const chunk of stream) {
  if (closed) break;
  const delta = chunk.choices[0]?.delta?.content;
  if (delta) {
    sendEvent('token', { text: delta });
    totalTokens += 1;
  }
}

// usage from final chunk:
const usage = chunk.usage; // OpenAI returns this on last chunk
sendEvent('done', {
  cost: computeCost(usage, meta.model),
  totalTokens: usage?.total_tokens || totalTokens,
  durationMs: Date.now() - startedAt,
});
```

`computeCost()` uses 80/15/5 routing per Production Blueprint §6.5:
- gpt-4o-mini: $0.150/1M input · $0.600/1M output
- gpt-4o: $2.500/1M input · $10.000/1M output
- gpt-4: $30.00/1M input · $60.00/1M output

---

## 7. Operational guardrails

### 7.1 Timeouts

- **Server max stream duration:** 60 seconds. After that, send `event: error` and close.
- **Client read timeout:** 90 seconds (allow 30s slack for slow networks).
- **Reconnect on EventSource-level failure:** disabled for V1 (use `fetch`-based consumer · just abort + restart).

### 7.2 Rate limiting

- Per user: 30 requests/minute (per F.7 §3 · prevent spam)
- Per IP (anonymous): 10 requests/minute
- 429 response with `Retry-After: 60` header on limit hit

### 7.3 Backpressure

If client is slow to consume, Node will buffer. Hard cap: 1 MB buffer · then close stream with error.

### 7.4 Disconnect handling

- Server listens to `req.on('close')` · sets `closed = true` · stops sending
- Client `abortRef.current?.abort()` on unmount/new request
- No "ghost streams" left running after navigation

### 7.5 Hallucination check (per F.7)

V1: post-response heuristic on full text. Production:
- Run AGT_INTEGRITY parallel call after `done` event
- If confidence < 0.7 → emit `event: warning data: {flag: "low-confidence"}`
- UI shows "AI ne low confidence di · senior tutor se confirm karein" badge

---

## 8. Telemetry events (per F.13 audit · 7-year retention)

Every stream completion logs to `ai_stream_events` collection:

```json
{
  "userId": "u_abc",
  "subjectId": "math-class5",
  "mode": "eli5",
  "model": "gpt-4o-mini",
  "totalTokens": 47,
  "durationMs": 1250,
  "cost": 0.0002,
  "feedbackType": null,        // filled later by /api/learn/feedback
  "sensitiveBlocked": false,
  "humanRouted": false,
  "userAgent": "...",
  "ip": "...",                  // hashed for privacy
  "createdAt": ISODate
}
```

Aggregations (per F.7 KPI dashboard):
- Avg cost per session
- Avg tokens per response by mode
- 👍/👎 ratio (joined later)
- p50/p95 latency
- Sensitive-route hit rate

---

## 9. Testing checklist

- [ ] **Unit (server):** `splitToTokens` returns correct chunks for various texts
- [ ] **Unit (server):** `streamAiResponse` aborts cleanly on `req.close`
- [ ] **Unit (client):** `dispatchEvent` parses well-formed SSE events
- [ ] **Unit (client):** Malformed events don't crash consumer (silent skip)
- [ ] **Integration:** Full POST → meta → tokens → chips → done sequence
- [ ] **Integration:** Sensitive query returns JSON (not SSE)
- [ ] **Integration:** Abort mid-stream stops server-side processing
- [ ] **E2E:** UI cursor blinks during stream, hides on done
- [ ] **E2E:** Mode switch cancels previous stream cleanly
- [ ] **E2E:** Network failure falls back to canned response gracefully
- [ ] **Load test:** 100 concurrent streams · all complete without leaks

---

## 10. Files involved

| File | Purpose |
|------|---------|
| `services/api/src/routes/v1Endpoints.js` | Server: SSE response + JSON fallback |
| `apps/web/lib/education/ai-stream.ts` | Client: fetch+ReadableStream consumer |
| `apps/web/app/education/learn/[subjectId]/page.tsx` | Wired UI · token append + meta + chips |
| `_master-3/09-SSE-STREAMING-PROTOCOL.md` | This document |

---

## 11. Future work (not V1)

- **Resume mid-stream:** if connection drops, resume from token N (requires server-side cursor)
- **Multi-AI parallel:** stream from multiple agents simultaneously (TUTOR + INTEGRITY + ANALYTICS)
- **Voice streaming:** TTS chunks emit as `event: audio` for speaker mode
- **Live-canvas events:** `event: canvas` with diagram updates (algebra graphing, geometry)
- **WebSocket migration:** if we add live tutor video calls · upgrade specific endpoints

---

*EHB AI · SSE Streaming Protocol v1.0 · 2026-05-09 · author: Claude*
