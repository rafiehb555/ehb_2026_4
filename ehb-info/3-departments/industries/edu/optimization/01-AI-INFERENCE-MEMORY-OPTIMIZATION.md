# EDU Optimization 01 · AI Inference + Memory Retrieval · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.10 · Education execution Priority 17)
> **Founder rule:** "OPTIMIZATION MUST NEVER BREAK TRUST OR AI QUALITY"
> **Strategy:** Lighter canonical · cross-reference existing AI Memory + AI Quality builds

---

## 1. SCOPE

This canonical defines **AI Inference + Memory Retrieval Optimization** for Education AI:
- AI inference cost + latency reduction
- Memory retrieval speed (3-tier per Phase F.4)
- Caching architecture
- Cost tracking + budget management
- Quality-preserved (NO trust degradation)

**Heavy cross-reference:**
- Phase F.4 Memory Architecture (3-tier · Redis/Mongo/Vector)
- Phase F.7 Feedback Loop (quality metrics)
- Existing AI Memory build (tasks #176-178)
- Existing AI Marketplace (task #170 · ai-core router)

---

## 2. AI INFERENCE OPTIMIZATION

### Multi-Model Routing (cost-optimized)

```
Query received
   ↓
Classify complexity (rule-based · fast)
   ↓
Route by tier:
   ├─ Simple Q&A · short · factual    → GPT-4o-mini ($0.15/M tokens)
   ├─ Standard explanation · medium    → GPT-4o-mini ($0.15/M)
   ├─ Complex reasoning · long         → GPT-4o ($2.50/M tokens)
   ├─ Critical · sensitive             → GPT-4 ($10/M · validation phase)
   └─ Fallback (when above fail)        → Claude Haiku · cheap backup
```

### Cost Comparison
| Model | Cost/M tokens | Use Case | EDU Volume Estimate |
|-------|:-------------:|----------|:-------------------:|
| GPT-4o-mini | $0.15 input · $0.60 output | 80% of queries | 800K queries/day = $90/day |
| GPT-4o | $2.50 input · $10 output | 15% complex | 150K queries/day = $200/day |
| GPT-4 | $10 input · $30 output | 5% critical | 50K queries/day = $200/day |
| **Total estimated** | — | 1M queries/day | **~$490/day · ~$15K/month** |

### Token Optimization Techniques

**1 · Prompt Compression**
- Remove redundant context
- Compact memory injection (summary not verbatim)
- Reduce system prompt size (DRY · reference IDs)
- Saving: 30-40% input tokens

**2 · Output Truncation Strategies**
- Stream responses (show first 500 chars · full response when needed)
- Mode-aware max tokens (ELI5: 300 · standard: 800 · detailed: 2000)
- User can request "more" if needed

**3 · Response Caching**
- Cache common queries (FAQ · standard explanations)
- TTL: 24h for stable content · 1h for user-specific
- Cache key: hash(query + grade + language + memory_summary)
- Hit rate target: 30%+

**4 · Embeddings Caching**
- Embeddings expensive to generate · cache aggressively
- TTL: indefinite (content rarely changes)
- Storage: Redis (hot) · DB (cold)

---

## 3. MEMORY RETRIEVAL OPTIMIZATION (per Phase F.4)

### 3-Tier Memory Performance Targets

| Tier | Storage | Hot Path Latency | TTL |
|------|---------|:----------------:|:---:|
| 1 · Short-term | Redis | < 10ms p95 | 1h |
| 2 · Medium-term | MongoDB (last 30 days) | < 100ms p95 | n/a |
| 3 · Long-term | Vector DB (semantic) | < 200ms p95 | indefinite |
| Postgres ref | Postgres (denormalized) | < 50ms p95 | n/a |

### Retrieval Strategy

```
On AI request:
   1. Try Redis (Tier 1 · ~10ms)
      ├─ Hit  → use cached context · go to AI
      └─ Miss → continue
   2. Try MongoDB recent (Tier 2 · ~100ms)
      ├─ Last 10 conversations
      └─ Active weak areas
   3. Vector search if needed (Tier 3 · ~200ms)
      └─ Semantic similar past interactions
   4. Combine + inject into AI prompt
   5. Cache combined context to Redis (1h TTL)
```

### Vector Search Optimization

**Indexing Strategy**
- Per-user filter at query time (NOT post-filter)
- Top-K = 5 (NOT 10 · 5 sufficient · 50% latency saving)
- Use HNSW index (Pinecone default · pgvector option)

**Embedding Optimization**
- Use text-embedding-3-small (1536-dim · cheap · fast)
- Batch embeddings (100 at once · vs 1-by-1 · 5x faster)
- Lazy embedding (generate when needed · NOT pre-emptive)

**Phase 3 Sharding**
- Shard by user_id_first_2_chars (256 shards · max parallelism)
- Geographic sharding (UAE shard separate from PK)
- Cold tier: archive embeddings older than 1 year

---

## 4. CACHING ARCHITECTURE

### Multi-Layer Cache

```
┌──────────────────────────────────────────────────────────┐
│  L1 · BROWSER CACHE (frontend)                           │
│  - Last 5 AI responses (per session)                     │
│  - Lesson content (24h TTL)                              │
│  - User profile snapshot (5 min TTL)                     │
└──────────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────────┐
│  L2 · CDN (Cloudflare)                                   │
│  - Static lessons · videos · images                      │
│  - Public AI responses (anonymized · 24h)                │
│  - Vary by language                                      │
└──────────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────────┐
│  L3 · REDIS (server-side hot cache)                      │
│  - User session · profile · permissions                  │
│  - AI memory short-term (1h)                             │
│  - Common AI responses (24h)                             │
│  - Rate limit counters                                   │
└──────────────────────────────────────────────────────────┘
                         ↓
┌──────────────────────────────────────────────────────────┐
│  L4 · DATABASE (origin)                                  │
│  - PostgreSQL (transactional)                            │
│  - MongoDB (AI conversations)                            │
│  - Vector DB (semantic)                                  │
└──────────────────────────────────────────────────────────┘
```

### Cache Invalidation Rules
- User profile change → invalidate user:* in Redis
- New lesson uploaded → invalidate lesson:* in CDN
- AI prompt version bumped → invalidate cached responses for that handler
- Permission grant/revoke → invalidate user:perms

---

## 5. COST OPTIMIZATION

### Per-Query Cost Tracking
```typescript
// Every AI request logged with cost
{
  interaction_id: UUID,
  user_id: UUID,
  model_used: 'gpt-4o-mini' | 'gpt-4o' | 'gpt-4',
  input_tokens: number,
  output_tokens: number,
  cost_usd: number,         // Computed at log-time
  cached: boolean,           // Was cache hit?
  cache_savings_usd: number  // What we saved
}
```

### Daily Cost Dashboard (per Executive Dashboard Phase F.8)
- Total AI cost today
- Cost per user (median)
- Cost per query type (ask · explain · quiz · etc.)
- Cost by model
- Cache hit rate + savings
- Trend (improving/degrading)
- Budget burn (% of monthly)

### Budget Controls
- Per-user daily quota (free tier 3/day · L1+ unlimited but tracked)
- Per-tenant monthly cap (Sub-Academy · Master · etc.)
- Founder alert at 80% monthly budget
- Auto-throttle at 95% (prefer rate-limit over outage)
- Hard cap at 100% (graceful degradation · use cheaper models)

### Cost Reduction Targets
- Phase 1 (1K students): $50-100/month AI
- Phase 2 (10K students): $1K-2K/month AI
- Phase 3 (100K students): $10K-15K/month AI (with optimizations)
- Without optimizations: would be $50K+/month at scale → OPTIMIZATION CRITICAL

---

## 6. WEBSOCKET OPTIMIZATION (Phase 2 · live classes)

### Connection Management
- Max 10K concurrent (Phase 2)
- Heartbeat every 30s
- Auto-reconnect with backoff
- Connection pooling

### Message Optimization
- Compress all messages (gzip · 60% reduction)
- Batch updates (10 events/sec max per client)
- Differential updates (only changed fields)
- Binary protocols for video (LiveKit handles)

---

## 7. MOBILE PERFORMANCE (per Phase F.9 mobile)

### Low-End Device Targets
- Snapdragon 6XX-class (Pakistan median)
- 2GB RAM
- 3G connection (intermittent)

### Optimizations
- Initial bundle < 250KB gzipped
- Images: WebP · adaptive size · lazy load
- Fonts: subset (Latin + Urdu only · Arabic Phase 3)
- Service Worker (offline-first per founder spec)
- Code splitting per route
- Image lazy loading

### Adaptive Rendering
- Detect device tier (RAM · CPU · network)
- Tier 1 (high): full UX
- Tier 2 (mid): reduced animations · compressed images
- Tier 3 (low): text-first · minimal JS · offline-first

---

## 8. DATABASE OPTIMIZATION

### PostgreSQL (per LMS Core schema · Phase F.1)
- Indexes on hot paths (already locked)
- Connection pool: 50 (Phase 2) · 200 (Phase 3)
- Read replica for heavy queries (lesson search · analytics)
- Partitioning (audit_logs by month · Phase 3)
- VACUUM tuning · autovacuum aggressive settings

### MongoDB (AI memory)
- Indexes on user_id · last_interaction_at · weakness_areas.topic
- Sharding key: user_id_first_2_chars (Phase 3)
- TTL indexes for old data
- Compound indexes for common queries

### Vector DB
- HNSW index (default Pinecone)
- Per-user metadata filter (efficient)
- Top-K = 5 (NOT 10 · 50% faster)
- Batch upserts (100 at once)

---

## 9. AI ROUTING OPTIMIZATION

### Lightweight Models First
```
Pattern: Try cheap → fallback expensive
   1. Cache check (free · ~1ms)
   2. Rule-based intent detection (free · ~5ms)
   3. GPT-4o-mini (cheap · ~500ms)
   4. GPT-4o (medium · ~1.5s)
   5. GPT-4 (expensive · ~3s)
   6. Claude Haiku fallback (if OpenAI down)
```

### Governance-Aware Routing
- Sensitive topics (self-harm · medical · legal) → ALWAYS GPT-4 (best safety)
- Under-13 student → stricter model (GPT-4 with safety prompt)
- Critical confidence (must be > 0.9) → GPT-4
- Bulk simple queries → GPT-4o-mini

### Traffic Prioritization
- Live class (real-time · LiveKit) → highest priority
- Real-time chat → high priority
- Quiz generation → medium priority
- Batch summaries → low priority (queued)
- Analytics jobs → background

---

## 10. STL ANALYTICS OPTIMIZATION

### Materialized Views (PostgreSQL)
- Daily STL distribution (refreshed nightly)
- Weekly engagement aggregates
- Monthly cohort analytics
- Per-region performance summaries

### Query Optimization
- STL recompute cron (00:00 PKT) · NOT real-time per event
- Batch processing (1000 users at a time)
- Async via Bull queue
- Eventual consistency OK (24h max stale)

---

## 11. PERFORMANCE TARGETS (extends OLS pattern)

| Metric | Phase 1 | Phase 2 | Phase 3 |
|--------|:-------:|:-------:|:-------:|
| AI response p95 | < 3s | < 2s | < 1.5s |
| Memory retrieval p95 | < 500ms | < 300ms | < 200ms |
| Page load p95 | < 2.5s | < 2s | < 1.5s |
| API latency p95 | < 500ms | < 300ms | < 200ms |
| Cache hit rate | 20% | 35% | 50%+ |
| Cost per active student/month | $0.50 | $0.25 | $0.10 |

---

## 12. ANTI-PATTERNS (FORBIDDEN)

```
❌ Disabling AI safety to save cost
❌ Using cheaper model for sensitive topics
❌ Removing audit logging to save DB writes
❌ Skipping confidence checks
❌ Caching responses with PII
❌ Bypassing governance for "performance"
❌ Reducing memory storage (loses personalization)
❌ Aggressive cache TTLs that miss real-time signals
```

---

## 🔗 BINDING REFERENCES

- **Existing Builds:**
  - Tasks #176-178 (AI Memory · Redis + Mongo)
  - Task #170 (ai-core router)
  - Task #194 (AI quality dashboard)
- **EDU Stack:**
  - Phase F.4 Memory Architecture (3-tier)
  - Phase F.7 Feedback Loop (quality preservation)
  - Phase F.8 Executive Dashboard (cost tracking)
  - Phase F.9 Multi-country (regional caching)
- **Universal:**
  - Master Mission Lock (centralized AI Core)
  - DO Cloud-init (Redis · PG · Nginx)
  - Backend Workflow (engineering standards)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.10 · EDU Optimization 01 · Priority 17)** — Created. Lighter canonical (~500 lines). 12 sections covering: AI inference (multi-model routing · cost comparison · token optimization · response caching) · memory retrieval (3-tier targets · vector search optimization) · 4-layer caching · cost tracking + dashboards + budget controls · websocket optimization (Phase 2) · mobile performance (low-end Pakistan target) · DB optimization (PG · Mongo · Vector) · AI routing (governance-aware) · STL analytics optimization · performance targets per phase · anti-patterns FORBIDDEN. NO trust/quality compromise.

---

*EDU Optimization 01 · AI Inference + Memory · v1.0 LOCKED 2026-05-08 · "Fast · stable · cost-efficient · NEVER compromise trust or quality."*
