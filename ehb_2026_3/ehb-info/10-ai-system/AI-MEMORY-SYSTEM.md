# AI Memory System — Phase 2 Production (LOCKED)

> **Status:** LOCKED v1.0 · 2026-05-03 · Phase 2 Step 1
> **Linked:** `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` · `services/api/src/models/AiMemory.js` · `services/ai-core/memory.js`

---

## 🎯 Goal

```
Persistent + fast AI memory (production ready)
```

Before this upgrade: in-memory Map (lost on server restart).
After this upgrade: Redis (fast) + Mongo (persistent) + in-memory fallback (safety).

---

## 🏗 3-Layer Storage Architecture

```
┌────────────────────────────────────────────┐
│  Layer 1: REDIS  (fast read · last 20)     │
│  Key: ai:memory:{user_id}                  │
│  TTL: 30 days                              │
│  Purpose: instant lookup for AI context    │
└────────────────────────────────────────────┘
           ↓ fallback if Redis misses
┌────────────────────────────────────────────┐
│  Layer 2: MONGODB (persistent · capped 500)│
│  Collection: aiMemories                    │
│  Schema: AiMemory                          │
│  Purpose: long-term history + analytics    │
└────────────────────────────────────────────┘
           ↓ fallback if both unavailable
┌────────────────────────────────────────────┐
│  Layer 3: IN-MEMORY Map                    │
│  Cap: 20 turns per user                    │
│  Purpose: graceful degradation             │
└────────────────────────────────────────────┘
```

---

## 📦 Mongo Schema (`AiMemory`)

```js
{
  userId: ObjectId,                    // unique per user
  turns: [
    {
      role: 'user' | 'ai' | 'system',
      text: String,                    // max 8000 chars
      industry: String,
      module: String,
      confidence: Number,
      mode: 'assistant' | 'agent' | 'robot',
      tokens: Number,
      sources: [String],
      timestamp: Date,
    }
  ],
  preferredIndustries: [String],       // top-3 computed
  preferredModules: [String],
  totalTurns: Number,
  privacy: {
    memoryEnabled: Boolean,            // user can opt out
    lastExportedAt: Date,
    lastClearedAt: Date,
  }
}
```

**Cap:** `turns` array capped at 500 entries (oldest dropped). Configurable via `TURN_CAP`.

---

## 🔁 Read flow

```
loadMemory(userId, { limit: 5 })
       ↓
1. Try Redis (LRANGE 0 .. limit-1)
       ↓ if hit, return
2. Try Mongo (findOne, slice last N turns)
       ↓ if hit, re-hydrate Redis cache, return
3. Fall back to in-memory Map
       ↓
   return whatever's there
```

Latency targets:
- Redis hit: < 5 ms
- Mongo fallback: < 50 ms
- In-memory: < 1 ms (always available)

---

## ✍️ Write flow

```
saveMemory(userId, turn)
       ↓
1. In-memory mirror   (always — synchronous safety)
2. Redis LPUSH + LTRIM + EXPIRE   (async, non-blocking)
3. Mongo appendTurn + recompute prefs every 10 turns
```

All 3 writes are best-effort. Failures are logged but don't fail the AI request.

---

## 🛡 Privacy

| Action | Implementation |
|--------|----------------|
| User opts out of memory | `User.aiPrefs.memoryEnabled = false` → `setPrivacy(userId, false)` blocks future writes |
| User exports data | GET `/api/ai-memory/export` returns full `turns[]` as JSON |
| User clears data | POST `/api/ai-memory/clear` → wipes Redis + Mongo + in-memory + sets `lastClearedAt` |
| GDPR right-to-erase | Same as clear · also flagged in compliance log |

---

## 🚦 Graceful Degradation

| Redis | Mongo | Behavior |
|-------|-------|----------|
| ✅ | ✅ | Full performance · all features available |
| ❌ | ✅ | Slower (Mongo every read) · all features available |
| ✅ | ❌ | Fast but lossy (Redis only · 30-day TTL) |
| ❌ | ❌ | In-memory only · works for current session · console warning |

System logs `[ai-core/memory]` warnings on any layer failure but **never crashes the AI request**.

---

## ⚙️ Environment

```bash
# .env
REDIS_URL=redis://localhost:6379          # optional · falls back if missing
MONGO_URI=mongodb://localhost:27017/ehb   # optional · falls back if missing
```

If `REDIS_URL` is unset, Redis layer is skipped silently.

---

## 📈 Phase 3 Roadmap

- Embedding-based recall ("user once said X about Y")
- Semantic search across turns
- Cross-session memory (past sessions referenced when relevant)
- Memory summarization (>30d turns → 1-line summary)

---

## ✅ Acceptance Tests

- [ ] `saveMemory()` writes to all 3 layers when available
- [ ] `loadMemory()` reads Redis → falls back to Mongo → falls back to in-memory
- [ ] Privacy `memoryEnabled: false` blocks writes
- [ ] `clearMemory()` wipes all 3 layers
- [ ] `preferredIndustries()` returns top-3 from recent turns
- [ ] System works with Redis offline (Mongo fallback)
- [ ] System works with Mongo offline (Redis only)
- [ ] System works with both offline (in-memory)
- [ ] `memoryStats()` returns correct availability flags

---

## Linked

- `services/api/src/models/AiMemory.js` — Mongoose schema
- `services/ai-core/memory.js` — runtime layer
- `services/ai-core/router.js` — uses `loadMemory` + `saveMemory`
- `10-ai-system/AI-ARCHITECTURE-PREMIUM.md` — parent architecture
