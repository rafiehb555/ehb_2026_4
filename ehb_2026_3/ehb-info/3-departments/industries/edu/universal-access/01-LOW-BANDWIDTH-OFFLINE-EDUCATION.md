# EDU Universal Access 01 · Low-Bandwidth Learning + Offline Education Architecture

> **Phase:** F.19 · EDU Universal Education Access + Humanity-First Learning Infrastructure
> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Authority:** Founder Muhammad Rafi · "Low-Bandwidth Learning + Offline Education"
> **Scope:** ONE PACKET · TWO modules paired — (A) Low-Bandwidth Learning, (B) Offline Education
> **NOT:** Accessibility-First UX · Inclusive AI Tutoring · Affordable Access Models · Rural Education · Disability Support · Humanitarian · Universal Device · Accessibility Governance · Equity Analytics · Community Learning (deferred F.19.3-F.19.12)

---

## 0. Founder Lock (immutable)

```
EDUCATION
SHOULD BE
ACCESSIBLE TO EVERY HUMAN.

NO HUMAN
SHOULD BE LEFT OUT
OF AI EDUCATION.
```

**Five non-negotiable rules:**
1. ONE centralized AI Core (no degraded "lite Core" variant — same Core, smaller delivery)
2. Governance-first (offline mode must NOT bypass DMO state · F.17 invariant)
3. Multilingual EN/UR Phase 1 · Arabic Phase 3 · low-bandwidth respects locality first
4. Full audit visibility (offline-buffered audit must reach Origin within sync window)
5. STL restrictions enforced (offline cannot grant or alter STL · F.17 §2.1)

**Anti-goals (FORBIDDEN):**
- ❌ Excluding low-resource users from "the real product"
- ❌ Bandwidth-heavy mandatory flows (every flow has a low-bandwidth path)
- ❌ Premium AI = better AI (quality parity for free / low-bandwidth tiers)
- ❌ Offline mode used as governance bypass
- ❌ Inaccessible AI ("AI Lite" with fewer safety rails)

---

## 1. Scope & Boundaries

### 1.1 IN SCOPE (this canonical · F.19.1)
- **Module A · Low-Bandwidth Learning** — text-first AI · compressed media · adaptive content · per-network-class delivery profiles
- **Module B · Offline Education** — downloadable lessons + AI modules · offline quizzes · sync recovery · remote classroom support

### 1.2 OUT OF SCOPE → F.19.3-F.19.12 (10 deferred)

### 1.3 ONE-PACKET RULE
A and B paired — they share network-class detection and content packaging. Other 10 modules deferred.

---

## 2. Network Class Detection + Delivery Profiles

### 2.1 Network classes

| Class | Conditions | Profile | Default mode |
|---|---|---|---|
| `NC-A` | ≥10 Mbps · low loss | Full multimedia · LLM-live | F.17 SLIM/FULL |
| `NC-B` | 1-10 Mbps OR moderate loss | Compressed media · LLM-live | SLIM with cache priority |
| `NC-C` | <1 Mbps OR high loss | Text-first · LLM-live with longer TTL | CACHE-ONLY + on-demand LLM |
| `NC-D` | Intermittent / <100 kbps | Downloadable packs · LLM-cached only | OFFLINE-CACHE |
| `NC-OFFLINE` | No connection | Pre-fetched packs only | OFFLINE-CACHE strict |

### 2.2 Detection
- Browser/app NetInfo API + RTT probe · downgrade conservatively
- User can override class manually (e.g., "low bandwidth mode")
- Persisted preference per device · respects user control

### 2.3 Adaptive media
| Asset | NC-A | NC-B | NC-C | NC-D | NC-OFFLINE |
|---|---|---|---|---|---|
| Lesson video | 720p | 480p | audio + text | text + image | text only |
| AI tutor response | rich (markdown + diagrams) | markdown · simplified | text only | cached pre-canned | cached pre-canned |
| Image | original | optimized webp | low-res webp | placeholder | placeholder |
| Quiz | live + media | live + light media | text + simple | offline pack | offline pack |
| Assignment upload | direct | compressed | queued + retry | deferred (≤7d) | deferred until reconnect |

---

## 3. Module A · Low-Bandwidth Learning

### 3.1 Core principles
- Every screen has a sub-100KB initial render
- All AI tutor responses cap at 2KB by default in NC-C/D unless requested
- Images served via responsive `srcset` with bandwidth hints
- Long content paginated · never single 1MB blob
- Push-back flow: confirm cost before any media >500KB on NC-C/D

### 3.2 Text-first AI mode
- Default in NC-C and below
- AI tutor responses use markdown text with optional ASCII diagrams
- "Explain with image" must be opt-in (cost confirm)
- Voice mode disabled in NC-D unless cached TTS

### 3.3 Compression contract
- Brotli on text · webp/avif on images · h264 baseline at 480p for NC-B
- Per-language content stays separate (EN-UR splits avoid double cost)
- Server only sends localized assets · never full-bundle

### 3.4 Backpressure & queueing
- Every non-critical action retries with exponential backoff
- Queue persists across app restart
- User-visible queue status · cancel allowed

---

## 4. Module B · Offline Education

### 4.1 Offline learning packs

```yaml
packFormat:
  id: PACK-EDU-PK-G5-MATH-2026-W18
  curriculumRef: PK-MOFEPT-SNC-G5
  scope: { grade: 5, subject: Math, weeks: 4 }
  size: ~80 MB
  contents:
    - lessons (text + low-res image + offline-rendered MathML)
    - cached AI tutor responses (top-200 typical questions)
    - quizzes (offline-graded)
    - reading list
    - audio (compressed, optional)
  signature: detached (origin-signed)
  ttl: 30 days then re-sync mandatory
  governanceState: snapshot of policies at pack-build time
```

### 4.2 Pack delivery mechanisms
- Online download (NC-B and above · resumable)
- USB transfer kit (rural hubs · institution edge T3)
- SD card pre-load (humanitarian programs · DMO-tagged)
- LAN sync from T3 institution edge to user devices

### 4.3 Offline-allowed actions (per F.17 §3.4)

✅ View cached lessons + AI explanations
✅ Run cached quizzes · grade locally · re-grade at T0 on resync
✅ Queue feedback / progress events
✅ View cached STL snapshot (read-only)

❌ New live AI tutoring (cached responses only · degraded banner)
❌ Money / billing / new enrolls
❌ STL writes
❌ Cross-user / cross-cohort actions
❌ Government credential issuance

### 4.4 Sync window
- Default 7 days max offline (per F.17 lock)
- 14 days max with founder approval (humanitarian programs)
- Pack TTL 30 days before forced re-fetch
- Audit-buffered events flush in arrival order on reconnect

### 4.5 Remote classroom support
- Single device + hotspot model: one device fetches pack · LAN-shares to up-to-30 students
- Pack supports collaborative quiz mode (offline · result reconciled at T0)
- Teacher dashboard works offline at LAN scope · syncs daily

### 4.6 Conflict resolution on resync (per F.17 §4.4)
- STL events recomputed at T0 from event log
- Quiz re-grade authoritative at T0 · diff to audit · user notified of correction
- Money never offline (per invariant)

---

## 5. Quality + Equity Locks

| Concern | Lock |
|---|---|
| Quality parity | Same AI quality KPIs (F.7) on free / low-bandwidth tiers as paid |
| Latency target | NC-A p95 < 1500ms · NC-B < 3000ms · NC-C/D within network reality |
| Availability | NC-D + offline must serve cached learning ≥7 days continuously |
| Governance state | Pack ships current DMO policy snapshot · refreshes on TTL |
| Auditability | Offline events buffered with UUID-v7 + sourceTier · flushed on resync |

---

## 6. Cost & Phasing

| Item | Monthly |
|---|---|
| Pack-build pipeline | $400 |
| CDN low-bandwidth optimization | $600 |
| Offline pack storage (regional) | $300 |
| Telemetry for low-bandwidth segments | $200 |
| **Phase 1 universal access total** | **~$1,500/mo** |

Phasing: Bootstrap (PK NC-B + NC-C) · Beta (+ NC-D pack delivery + USB kit) · GA (humanitarian channels per F.14) · expansion to F.19.3-F.19.12.

---

## 7. Anti-Patterns (FORBIDDEN)

- ❌ Premium AI quality only for paid tiers
- ❌ Bandwidth-heavy mandatory onboarding
- ❌ Offline mode as a governance bypass
- ❌ Pack TTL exceeding 30 days (governance freshness)
- ❌ STL writes from offline events
- ❌ Money flows offline
- ❌ Hidden assumptions (e.g., camera required)
- ❌ "Lite Core" with weaker safety rails (Core is single)
- ❌ Disabling audit buffer for "performance"
- ❌ Locale fallback to English when local language asset is small

---

## 8. Cross-References

F.5 (safety) · F.6 (rollout) · F.7 (quality parity) · F.10 (cache contracts · CDN) · F.11 (institution edge T3) · F.12 (low-bandwidth KPIs) · F.13 (offline degraded-mode) · F.14 (humanitarian channels via ministry MoU) · F.17 (mesh: T3 + offline window) · DMO master.

---

## 9. Founder Sign-off

```
APPROVED:        Muhammad Rafi · 2026-05-08
LOCK STATE:      v1.0 LOCKED
SCOPE:           Modules A + B only · F.19.3-F.19.12 deferred
QUALITY PARITY:  Free = Paid AI quality (no degraded Core)
OFFLINE WINDOW:  7d default · 14d max with founder approval
PACK TTL:        30 days before forced re-fetch
```

---

## 10. What's NOT in this canonical (queued)

F.19.3 Accessibility-First UX · F.19.4 Inclusive AI Tutoring · F.19.5 Affordable Access · F.19.6 Rural · F.19.7 Disability · F.19.8 Humanitarian · F.19.9 Universal Device · F.19.10 Accessibility Gov · F.19.11 Equity Analytics · F.19.12 Community Learning.

---

*EHB Technologies (Pvt.) Ltd. — Phase F.19 · EDU Universal Access · Canonical 01 · 2026-05-08*
