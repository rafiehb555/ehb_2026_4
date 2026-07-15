# 🏗️ EHB · 7 Strategic Architecture Decisions

> **Status:** 🟡 IN PROGRESS · Decision #1 detailed · #2-7 pending
> **Use:** Founder + Senior advisor + dev team · architectural direction
> **Goal:** World-class platform · zero-touch new industry onboarding · 38 industries on shared infrastructure

---

## Master Goal Statement

```
"Naya industry add karne par · existing departments aur dosri 
industries me KOI development na ho. Sirf config + content. 
38 industries · same infrastructure · same departments · same UX shell."
```

Yeh holy grail hai. Achievable hai · agar 7 architectural decisions correctly lein.

---

## Decision Roadmap

| # | Decision | Affects |
|---|----------|---------|
| **1** | **Industry Onboarding Pattern** | EVERYTHING (foundation) |
| 2 | Architecture Style | Code organization · scaling |
| 3 | Department Service Pattern | Shared vs per-industry services |
| 4 | Data Model | Database schemas · queries |
| 5 | UI Architecture | Frontend code · designer workflow |
| 6 | API Strategy | Integration · 3rd party · mobile |
| 7 | Integration Pattern | Cross-product · cross-industry communication |

**Decision #1 sets foundation. Sab kuch is pe build hota hai.**

---

# 🎯 DECISION #1 · Industry Onboarding Pattern

## Problem Statement

EHB ne 38 industries plan ki hain. Education · Health · Legal · Business · Real Estate · Travel · Restaurants · etc.

**Question:** Naya industry add karne ka tareeqa kya ho?

**Goal (per founder):**
- New industry add karna easy ho
- Existing departments me code change na ho
- Existing industries pe asar na pare
- Onboarding time minimal (days · not months)
- Configuration-driven · not code-driven

---

## 4 Possible Approaches

### Approach A · Code-Per-Industry (CURRENT TYPICAL)

```
Approach: Har industry ki separate codebase OR separate folder
Example:
   /services/api/education/
   /services/api/health/
   /services/api/legal/
   /services/api/business/
   ...
   
Each has own:
   - Routes
   - Models
   - Business logic
   - UI pages
```

**Adding new industry · Real estate:**
- Build /services/api/real-estate/ from scratch
- Build /apps/web/real-estate/ pages
- Connect to PSS · CRB · DMO · etc. (custom integration each time)
- Test everything separately
- Deploy as new module

**Time per new industry:** 4-8 weeks
**Lines of code per industry:** 5,000-15,000
**Risk per industry:** High (each is unique code)

---

### Approach B · Config-As-Industry (TARGET STATE)

```
Approach: Industry behaviour is DECLARATIVE · stored as config
Example:
   /config/industries/
      education.yaml
      health.yaml
      legal.yaml
      real-estate.yaml
   
Each YAML defines:
   - Industry name · branding
   - PSS levels required (L4 · L5 · etc.)
   - CRB exam template
   - DMO escalation rules
   - JPS job categories
   - Pricing tiers
   - Sub-tutor / sub-doctor / sub-lawyer rules
   - UI labels (Roman Urdu · Urdu · English)
```

**Adding new industry · Real estate:**
1. Copy education.yaml → real-estate.yaml
2. Modify fields:
   - "AI Tutor" → "AI Property Advisor"
   - Subjects → Property types
   - Class 1-12 → Property categories
3. Save · push · deploy
4. **No code change in any service · industry instantly available**

**Time per new industry:** 2-3 days
**Lines of "code" per industry:** ~200 lines YAML
**Risk per industry:** Low (config-based · easy rollback)

---

### Approach C · Hybrid (Common Code + Industry Plugins)

```
Approach: 80% shared code · 20% industry-specific plugins
Example:
   /services/api/core/        ← shared services (PSS · CRB · DMO · JPS)
   /services/api/plugins/
      education-plugin.ts     ← education-specific overrides
      health-plugin.ts        ← health-specific overrides
   /config/industries/
      education.yaml          ← industry config
      health.yaml
```

**Adding new industry · Real estate:**
1. Create real-estate.yaml (config)
2. Create real-estate-plugin.ts (10-20% custom logic)
3. Register plugin in core
4. Deploy

**Time per new industry:** 1-2 weeks
**Lines of code per industry:** ~500-1,000 (plugin code)
**Risk per industry:** Medium

---

### Approach D · Pure Multi-Tenant SaaS

```
Approach: Each industry = a "tenant" · same code · different config
Example:
   Single codebase · multi-tenant database
   tenant_id field on every table
   Industry config per tenant
```

**Adding new industry · Real estate:**
1. Create new tenant in database
2. Set up config
3. Done · no deploy needed (fully runtime)

**Time per new industry:** Hours · not days
**Lines of code per industry:** 0
**Risk per industry:** Very Low

---

## Detailed Comparison Matrix

| Dimension | A · Code | B · Config | C · Hybrid | D · SaaS |
|-----------|----------|------------|------------|----------|
| **Add new industry time** | 4-8 weeks | 2-3 days | 1-2 weeks | Hours |
| **Lines of code per industry** | 5K-15K | 200 YAML | 500-1K | 0 |
| **Existing dept changes** | High risk | Zero | Low risk | Zero |
| **Existing industry impact** | High risk | Zero | Low risk | Zero |
| **Founder/business control** | Low (devs needed) | High (founder edits config) | Medium | High |
| **Customization flexibility** | Maximum | Minimum | High | Medium |
| **V1 setup cost** | Low | Medium-High | Medium | High |
| **V3 (10 industries) cost** | Very High | Low | Medium | Low |
| **V5 (38 industries) cost** | Impossible | Low | Medium | Low |
| **Pakistani dev availability** | Easy | Medium | Medium | Hard |
| **Bug isolation** | Easy | Medium | Medium | Hard |
| **Industry-specific edge cases** | Easy | Hard | Medium | Hard |
| **Performance** | Good | Excellent | Good | Excellent |
| **Test complexity** | High per industry | Low | Medium | Low |
| **Pakistani lawyer review** | Per industry | Once | Once + specifics | Once |

---

## Pakistani Context Considerations

### Founder side (you)

**Approach A:** Aap dev team pe dependent · har new industry = 4-8 weeks · ₨2L+ cost · slow.

**Approach B:** Aap khud config edit kar sakte hain · YAML file me change · push · live. Pakistani founders ko technical control mile.

**Approach C:** Balance · mostly config · plugin only when needed. Pakistani context me sweet spot.

**Approach D:** Multi-tenant complex · Pakistani dev market me yeh expertise rare · risky V1.

### Pakistani dev market

Pakistani devs comfortable with:
- Approach A · standard MVC patterns (most common)
- Approach C · plugin systems (with proper docs)

Pakistani devs less comfortable with:
- Approach B · pure config-driven (requires senior thinking)
- Approach D · multi-tenant SaaS (complex · few experts)

### Pakistani regulatory

Per `40-COMPLIANCE-CHECKLIST.md`:
- Each industry may have different regulations (PMDC for medical · HEC for education · PEMRA for media)
- Approach A: each industry compliance separate (easier per-industry)
- Approach B: compliance config per industry (still works)
- Approach C: compliance plugin per industry (clean separation)
- Approach D: compliance tenant-specific (works · complex)

### Pakistani business reality

- Industries vary widely (Education vs Health vs Legal vs Restaurant)
- Some require physical verification (CRB physical check)
- Some require professional licensing (PMDC · ICAP · PSQCA)
- Some are pure-digital (AI tutoring · Travel booking)

**Important:** Industry diversity = need flexibility per industry.

---

## My Recommendation · Approach C · Hybrid (with strong Approach B core)

### Why C · not B or D

**Why not pure B (Config only):**
- Some industries genuinely need custom code (Health needs HIPAA-style controls · Legal needs court date integrations · Education needs FBISE syllabus · etc.)
- Pure config can't handle all 38 industries' unique cases
- Pakistani dev market less comfortable with pure config

**Why not D (Pure Multi-Tenant SaaS):**
- Pakistani dev expertise rare
- Higher complexity for V1 (50 alpha users · 100 alpha)
- Over-engineering for current scale
- Compliance separation harder

**Why C (Hybrid):**
- 80% behavior via config (fast · founder-controllable)
- 20% behavior via industry-specific plugin (handles edge cases)
- Pakistani dev-comprehensible
- Compliance clean per industry
- Scales to 38 industries
- Configurations stay simple
- Can evolve to D (multi-tenant SaaS) later if needed

### Specific recommended structure

```
/ehb-2026-3/
├── apps/
│   └── web/
│       ├── components/        ← shared (cards · STL · forms)
│       ├── industry-shell/    ← UI shell for any industry
│       └── industries/
│           ├── education/    ← education-specific UI (10-20% custom)
│           ├── health/       ← health-specific UI
│           └── legal/        ← legal-specific UI
│
├── services/
│   ├── api/
│   │   ├── core/             ← shared (auth · users · payments)
│   │   ├── pillars/          ← shared (PSS · CRB · DMO · JPS · STL)
│   │   ├── industry-engine/  ← config interpreter · plugin loader
│   │   └── plugins/
│   │       ├── education.ts  ← industry-specific overrides
│   │       ├── health.ts
│   │       └── ...
│   │
│   └── ai-core/
│       ├── prompts/
│       │   ├── shared/        ← core prompts
│       │   └── industries/    ← industry-specific
│       └── routers/
│           ├── education.ts
│           └── health.ts
│
└── config/
    └── industries/            ← THE KEY FILE per industry
        ├── education.yaml     ← 200 lines · founder editable
        ├── health.yaml
        ├── legal.yaml
        ├── real-estate.yaml
        └── travel.yaml
```

### Sample industry config (yaml)

```yaml
# /config/industries/education.yaml

industry:
  id: education
  name: "Education AI"
  display_name_ur: "تعلیمی AI"
  display_name_roman: "Taleemi AI"
  category: K-12
  
brand:
  primary_color: "#7B6EF6"      # purple
  accent: roti-themed
  logo: "/brands/education-logo.svg"
  voice: "Pakistani teacher"

regulatory:
  pakistani_law: "FBISE"
  hec_required: false
  pmdc_required: false
  child_safeguarding: required
  pdp_bill_2023: full

pss:
  required_level: L4
  evidence: ["NADRA", "selfie", "address"]

crb:
  exam_template: "education_subject_competency"
  refill_period_months: 6
  pass_mark: 70

dmo:
  tier_thresholds:
    tier_1: "platform-bug"
    tier_2: "service-quality"
    tier_3: "harassment"
    tier_4: "cert-fraud"
    tier_5: "regional-cluster"
    tier_6: "child-safeguarding"
    tier_7: "data-leak"
  
ai:
  modes: ["explain", "eli5", "summary", "quiz", "crash", "examples", "hint", "practice"]
  default_model: "gpt-4o-mini"
  cost_per_user_target: "₨25/mo"

pricing:
  free: 0
  starter: 499
  family: 999
  sub_tutor_commission: 0.20

ui:
  home_route: "/education/v2"
  learn_route: "/education/learn/[subjectId]"
  brand_emoji: "🎓"
  hero_headline: "Pakistani K-12 students ke liye AI Teacher"

content:
  syllabus_source: "FBISE"
  classes: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]
  subjects: ["math", "urdu", "english", "science", "islamiat", "pak-studies", "computer"]

sub_provider:
  type: "Sub-Tutor"
  required_qualifications:
    - "Pakistani CNIC"
    - "Subject expertise (3+ years)"
    - "Educational degree (bachelors+)"
  earnings_range: "₨5K-25K/month"
  commission_rate: 0.50
```

### Same pattern for Health

```yaml
# /config/industries/health.yaml

industry:
  id: health
  name: "Medical AI"
  category: medical-consultations

regulatory:
  pakistani_law: "PMDC"  # different
  pmdc_required: true   # different
  child_safeguarding: required

pss:
  required_level: L5    # higher

crb:
  exam_template: "medical_specialization"
  refill_period_months: 12

ai:
  modes: ["explain", "consult", "second-opinion", "history", "follow-up"]
  
  # CRITICAL: Health AI auto-routes more aggressively to humans
  sensitive_routing:
    - "anything-medical-symptom"
    - "anything-medication-question"
    - "anything-pregnancy"
    - "any-emergency"
  
sub_provider:
  type: "Sub-Doctor"
  required_qualifications:
    - "Pakistani CNIC"
    - "PMDC verified MBBS or equivalent"
    - "5+ years clinical practice"
  earnings_range: "₨50K-200K/month"

ui:
  brand_emoji: "🏥"
  hero_headline: "PMDC-verified Pakistani doctors · 24/7 consultation"
```

### Result

**Adding Real Estate:**

1. Founder copies `education.yaml` → `real-estate.yaml`
2. Edits 30-40 lines:
   - Industry: real-estate
   - Brand: house emoji · property colors
   - Sub_provider: "Sub-Realtor"
   - Regulatory: SECP+RERA (if exists in Pakistan)
   - Subjects → Property types
   - Classes → Property categories (residential · commercial · etc.)
3. Pushes to git · CI deploys
4. **30 min total · industry instantly live · existing services don't change**

If unique requirements:
5. Create `/services/api/plugins/real-estate.ts` · ~500 lines
6. Register plugin · core picks up automatically

---

## Implementation Effort Estimate

### V1 setup (Sprint S0-S2 · 4-6 weeks)

```
Week 1-2: Build industry-engine (config interpreter)
Week 3-4: Build pillar services (PSS · CRB · DMO · JPS · STL)
Week 5-6: Build first 2 industry configs (Education · GoSellr)
```

Cost: ~₨10L (3 devs × 4-6 weeks)

### Subsequent industries (each)

```
Day 1: Founder edits new yaml file
Day 2-3: Test in staging
Day 4: Deploy to production
```

Cost per industry: ~₨50K (founder time + minor dev)

### Compared to Approach A

| Metric | Approach A | Approach C |
|--------|-----------|-----------|
| Industries 1-2 | 8-16 weeks each | 6 weeks total (shared) |
| Industries 3-10 | 8-16 weeks each | 1 week each |
| Industries 11-38 | Impossible practically | 1-3 days each |
| Year 5 cost | ₨5+ crore | ₨50 lakh |

---

## What This Enables

✅ Founder edits config · industry live in days
✅ Existing departments completely untouched
✅ Existing industries unaffected
✅ Pakistani dev team can scale this approach
✅ Testing per industry isolated
✅ Compliance per industry separate (lawyer once · per-industry tweak)
✅ World-class system architecture
✅ Future industries auto-onboarded
✅ EHB AI integrations automatic
✅ Marketplace integration automatic

## What This Prevents

❌ Code duplication across 38 industries
❌ Slow new industry onboarding (months)
❌ Existing industry breakage when adding new
❌ Pakistani dev burnout (38 industries × manual code)
❌ Investor concern about scalability
❌ Series A push for re-architecture
❌ Compliance per-industry copy-paste errors

---

## Risk Mitigations

### Risk 1 · Edge cases break config approach

**Mitigation:** Approach C allows industry-specific plugins for edge cases. 80% config + 20% plugin = flexibility preserved.

### Risk 2 · Senior dev needed to architect this

**Mitigation:** Senior advisor reviews architecture · then 3 mid-level Pakistani devs implement. Senior advisor's first 30-day deliverable.

### Risk 3 · YAML/config can't capture all logic

**Mitigation:** Plugin system handles complex logic · YAML for declarative config · code for behavior.

### Risk 4 · Migration from current code-per-industry harder

**Mitigation:** EHB AI mostly skeleton (50 routes) · before complex industry-specific code locked in · NOW is right time to refactor.

### Risk 5 · Performance overhead of config interpretation

**Mitigation:** Config loaded once at startup · cached · no per-request overhead.

---

## My Final Recommendation

```
✅ APPROACH C · HYBRID (80% Config + 20% Plugin)
✅ Industry config: YAML file in /config/industries/
✅ Industry-specific code: TypeScript plugin in /services/api/plugins/
✅ Shared services: PSS · CRB · DMO · JPS · STL · Wallet · etc.
✅ UI shell: industry-aware loading
✅ Migration path: GoSellr first · Education AI second · refine
```

**Yeh world-class architecture hai · 38 industries scale ke liye · Pakistani context me proven.**

---

## Decision Required from Founder

Aap iss approach se agree karte hain?

**Option 1 · "YES · Approach C"**
→ Mein Decision #2 (Architecture Style) detailed banata hu kal · ya jab aap kahein

**Option 2 · "Lekin [specific concern]"**
→ Specific concern address karein · phir adjust ya alternative

**Option 3 · "Mein Approach D try karna chahta hu (Multi-Tenant SaaS)"**
→ Mein D ka full detail bana sakta hu · pros/cons reconsider

**Option 4 · "GoSellr current code structure pehle dekhna chahta hu"**
→ Aap GoSellr code structure share karein · main analyze karunga · phir Approach decide

---

## Update protocol

Decision #1 jaise hi confirmed · move to Decision #2.

Decisions #2-7 also recommendations include karenge · founder confirms each.

Once all 7 decided · architectural roadmap complete · dev team executes per Sprint plan.

---

---

# 🎯 DECISION #2 · Code Architecture Style

> **Decision #1 LOCKED:** Approach C · Hybrid (Config 80% + Plugin 20%)
> **Decision #2 builds on:** How does the underlying code structure look?

## Problem Statement

Aap ne Decision #1 me confirm kiya · industry config + plugin model.

**Question now:** Backend services · frontend code · sab kaisey organize ho?

5 styles available · har ek alag tradeoffs.

**Goals (per founder):**
- Easy for Pakistani dev team to maintain
- Scale to 38 industries · multi-product
- Zero-downtime deploys
- Easy debugging · testing
- Performance OK at 100K-1M users

---

## 5 Architecture Styles

### Style 1 · Single Monolith

```
Single big application
├── apps/
│   └── web/          (everything · all routes · all industries · all products)
├── services/
│   └── api/          (everything · single Express app · all routes)
└── package.json      (one dependency tree)

Deploy: 1 server · 1 process · 1 codebase
```

**Pros:**
- ✅ Simple · easy to understand
- ✅ Pakistani dev market familiar (most common pattern)
- ✅ Easy local development (npm install · npm run dev)
- ✅ Easy debugging · everything in one place
- ✅ Cheap to host (1 droplet)

**Cons:**
- ❌ Slow deploys (everything redeploys for tiny change)
- ❌ Single point of failure (1 server crashes · everything down)
- ❌ Scaling = scale entire app (wasteful · 1 industry busy ≠ scale all)
- ❌ Code changes risk affecting everything
- ❌ Eventually too big to navigate (tens of thousands of files)

**Used by:** Small startups · early MVPs · simple products.

---

### Style 2 · Pure Microservices

```
Many small applications
├── auth-service/             (own repo · own deploy)
├── pss-service/              (own repo · own deploy)
├── crb-service/              (own repo · own deploy)
├── dmo-service/              (own repo · own deploy)
├── education-service/        (own repo)
├── health-service/           (own repo)
├── ai-router-service/        (own repo)
└── many more...

Deploy: 20+ services · separate processes · maybe Kubernetes
```

**Pros:**
- ✅ Independent deploys (fix one · doesn't redeploy others)
- ✅ Independent scaling (scale only what's busy)
- ✅ Fault isolation (one service down · others continue)
- ✅ Different tech stacks possible (Education in Node · AI in Python)
- ✅ Industry-standard for "FAANG-scale"

**Cons:**
- ❌ Complex DevOps (Pakistani dev market less expert)
- ❌ Network latency between services
- ❌ Distributed debugging (which service caused the bug?)
- ❌ Higher hosting cost (multiple servers)
- ❌ Massive over-engineering for V1 (50 alpha users)
- ❌ Need senior DevOps engineer (₨2L+/month)

**Used by:** Mature scale companies · 100K+ users · 10+ engineers.

---

### Style 3 · Modular Monolith ⭐ (RECOMMENDED)

```
Single application · modules with strict boundaries
├── apps/
│   └── web/                    (Next.js · all routes)
└── services/
    ├── api/
    │   ├── core/               ← Module 1 (auth · users · payments)
    │   ├── pillars/            ← Module 2 (PSS · CRB · DMO · JPS · STL)
    │   ├── industry-engine/    ← Module 3 (config interpreter · plugin loader)
    │   ├── plugins/            ← Module 4 (industry-specific · per Decision #1)
    │   └── workers/            ← Module 5 (background jobs · BullMQ)
    └── ai-core/                ← Separate process (compute-heavy)

Deploy: 2 services (api + ai) · monolith inside each
```

**Module boundaries:**
- Each module has own folder · own tests · own clear API
- Modules can ONLY communicate via defined interfaces
- No imports across modules · only via interface

**Pros:**
- ✅ Pakistani dev market comfortable (like monolith but organized)
- ✅ Easy local development (1 process)
- ✅ Easy debugging (everything in one place)
- ✅ Clear boundaries prevent code spaghetti
- ✅ Easy to extract module to microservice LATER (if scale demands)
- ✅ Scales to 100K-1M users on right infrastructure
- ✅ Lower hosting cost (2 servers)
- ✅ Compatible with Decision #1 · Approach C plugins

**Cons:**
- ❌ Discipline required (devs follow module rules)
- ❌ Can become monolith mess if discipline breaks
- ❌ Single deploy still (some downtime per deploy)

**Used by:** Mature startups · 1K-1M users · 5-20 engineers.

---

### Style 4 · Plugin Architecture (extends Modular Monolith)

```
Modular Monolith + Runtime Plugin Loading

Same as Style 3 PLUS:
├── plugins/
│   ├── education.plugin/       (separate folder · loaded at runtime)
│   ├── health.plugin/
│   ├── legal.plugin/
│   └── ...

Plugins:
- Loaded dynamically at runtime
- Can be installed/uninstalled without redeploy
- Have own lifecycle hooks
- Communicate via plugin API
```

**Pros:**
- ✅ All Modular Monolith pros
- ✅ Industries truly independent (per Decision #1 · Approach C)
- ✅ Hot-loadable (add industry without restart)
- ✅ Each plugin can have own Pakistani dev team

**Cons:**
- ❌ More complex than Modular Monolith
- ❌ Plugin versioning required
- ❌ Pakistani dev market less familiar (needs senior advisor)

**Used by:** Platforms (WordPress · Shopify) · CMS-style products.

---

### Style 5 · Serverless

```
No servers · just functions
├── functions/
│   ├── auth.ts                  (deployed as Lambda · etc.)
│   ├── pss-verify.ts
│   ├── ai-generate.ts
│   └── ...

Deploy: AWS Lambda · Vercel · etc. · per-function
```

**Pros:**
- ✅ Pay only for use (cost-efficient at low scale)
- ✅ Auto-scaling
- ✅ No server management

**Cons:**
- ❌ Pakistani providers limited (need US/EU · cost issue)
- ❌ Cold start latency
- ❌ Vendor lock-in (AWS · Cloudflare · etc.)
- ❌ Pakistani dev market unfamiliar
- ❌ Complex local dev
- ❌ Stateless requires architecture rethink
- ❌ Compliance issues (Pakistani data must stay in Pakistan/Singapore)

**Used by:** Edge computing · APIs at massive scale · niche use cases.

---

## Detailed Comparison Matrix

| Dimension | 1 · Monolith | 2 · Microservices | **3 · Modular Monolith** | 4 · Plugin Arch | 5 · Serverless |
|-----------|--------------|-------------------|--------------------------|-----------------|----------------|
| **V1 setup time** | 1 week | 6 weeks | 2 weeks | 3 weeks | 4 weeks |
| **Dev complexity** | Low | High | Medium | Medium-High | High |
| **Pakistani dev market** | ✅ Easy | ❌ Hard | ✅ Easy | 🟡 OK | ❌ Hard |
| **DevOps complexity** | Low | Very High | Low | Low-Med | Medium |
| **Hosting cost (V1)** | $5-20/mo | $200+/mo | $20-50/mo | $20-50/mo | $0-30/mo |
| **Hosting cost (V3)** | $50-100/mo | $2K+/mo | $200-500/mo | $200-500/mo | $100-1K/mo |
| **Scale ceiling** | 10K users | Unlimited | 100K-1M users | 100K-1M users | Unlimited |
| **Deploy time** | 5-10 min | per-service | 5-10 min | 5-10 min | seconds |
| **Debug ease** | ✅ Easy | ❌ Hard | ✅ Easy | 🟡 Medium | ❌ Hard |
| **Test ease** | ✅ Easy | ❌ Hard | ✅ Easy | 🟡 Medium | 🟡 Medium |
| **Refactor ease** | 🟡 Risky | 🟢 Per-service | ✅ Easy | ✅ Easy | 🟡 Medium |
| **Future-proof (38 industries)** | ❌ No | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Compatibility with Decision #1 (Approach C)** | 🟡 Possible | ✅ Yes | ✅ Yes | ✅ Best fit | 🟡 Possible |
| **Pakistani regulatory (data residency)** | ✅ Easy | 🟡 Per-service | ✅ Easy | ✅ Easy | ❌ Hard |
| **EHB Multi-product (GoSellr + AI + Franchise)** | 🟡 Crowded | ✅ Clean separation | ✅ Module per product | ✅ Plugin per product | 🟡 Mixed |

---

## Pakistani Context Considerations

### Pakistani dev market

**Available skills:**
- ✅ Modular Monolith (Express + Mongoose · Next.js · standard MVC)
- ✅ Pure Monolith (most basic Pakistani CS curriculum covers this)
- 🟡 Plugin Architecture (some experience · with senior dev guidance)
- ❌ Microservices (advanced · senior DevOps engineer rare in Pakistan · ₨2L+/month)
- ❌ Serverless (very rare in Pakistani dev market · learning curve high)

### Pakistani hosting reality

**Pakistani hosting providers limited:**
- DigitalOcean has Singapore region (closest to Pakistan)
- AWS Mumbai region works but expensive
- Cloudflare global · works for Pakistani users
- Pakistani locals (PTCL · Jazz cloud) underdeveloped

**Cost implications:**
- Style 1 (monolith): $5-20/mo · easy
- Style 3 (modular): $20-50/mo · still cheap
- Style 2 (microservices): $200-500/mo · 10× more · justifies after Series A

### Pakistani regulatory

**Per `40-COMPLIANCE-CHECKLIST.md`:**
- PDP Bill 2023 · data residency Singapore (Style 1-4 ✅ · Style 5 risky)
- SBP banking · payment data must be Pakistani-friendly (all styles OK with right setup)
- POSH · workplace data privacy (all styles OK)

### Pakistani business goals

**Aap ka multi-product reality:**
- GoSellr (e-commerce/marketplace) · already in dev
- EHB AI · Education AI · code skeleton ready
- Franchise model · in dev
- CRB flow · in dev
- 38 industries planned

**Style 3 (Modular Monolith) fits because:**
- 1 codebase · multiple modules
- GoSellr = own module
- EHB AI = own module
- Franchise = own module
- CRB = own module (or part of pillars)
- All share core (auth · payments · users · etc.)

---

## My Recommendation · Style 3 · Modular Monolith ⭐

### Why Style 3 (not 1 · 2 · 4 · or 5)

**Why not Style 1 (Pure Monolith):**
- Doesn't scale to 38 industries
- Will become spaghetti by Year 2
- Hard to refactor later
- Risky for ₨3 cr investment

**Why not Style 2 (Pure Microservices):**
- Massive over-engineering for V1 (50 alpha users)
- Pakistani dev market expertise rare (need senior DevOps · ₨2L+/month)
- Hosting cost 10× higher for benefit not yet needed
- Can refactor TO microservices later (Style 3 → 2 transition possible)

**Why not Style 4 (Plugin Architecture):**
- More complex than needed for V1
- Pakistani dev market less familiar
- Use Style 3 first · evolve to Style 4 if needed

**Why not Style 5 (Serverless):**
- Pakistani regulatory issues (data residency)
- Pakistani dev market unfamiliar
- Cold start hurts AI streaming UX
- Compliance complications

**Why Style 3 (Modular Monolith):**
- ✅ Compatible with Decision #1 · Approach C plugins
- ✅ Pakistani dev market expert in this pattern
- ✅ Scales to 100K-1M users (way beyond V1)
- ✅ Compatible with multi-product (modules per product)
- ✅ Easy local dev (npm run dev · everything works)
- ✅ Cheap hosting ($20-50/mo)
- ✅ Easy debugging
- ✅ Can extract modules to microservices LATER (if scale demands)
- ✅ Compatible with Pakistani regulatory

### Specific Recommended Structure

```
ehb-2026-3/                          (single repo · monorepo)
│
├── apps/                            (Frontend modules)
│   ├── web/                         (Next.js · all routes · industry-aware)
│   │   ├── app/
│   │   │   ├── (shared)/           (auth · profile · etc.)
│   │   │   ├── education/          (EHB AI module · industry-specific UI)
│   │   │   ├── gosellr/             (GoSellr module · marketplace UI)
│   │   │   ├── franchise/           (Franchise module · onboarding UI)
│   │   │   ├── ai-marketplace/      (AI tools UI)
│   │   │   ├── dmo/                 (DMO admin · governance UI)
│   │   │   └── founder/             (Founder dashboard)
│   │   ├── components/              (Shared components)
│   │   │   ├── stl/                 (STL display · ladder · etc.)
│   │   │   ├── industry-shell/      (Universal industry layout)
│   │   │   └── shared/              (Brand-aligned shared)
│   │   └── lib/
│   │       ├── industry-config/     (Loads /config/industries/*.yaml)
│   │       └── pillars/             (Frontend interfaces to backend pillars)
│   │
│   └── mobile/                      (React Native · post-Series A)
│
├── services/                         (Backend modules)
│   ├── api/                         (Single Express service · multiple modules)
│   │   ├── src/
│   │   │   ├── core/                ← Module: shared infra
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   ├── payments/
│   │   │   │   ├── notifications/
│   │   │   │   └── infrastructure/
│   │   │   │
│   │   │   ├── pillars/             ← Module: shared pillars
│   │   │   │   ├── pss/             (Personal Security Score)
│   │   │   │   ├── crb/             (Cumulative Record Book)
│   │   │   │   ├── dmo/             (Decentralized Manage Org)
│   │   │   │   ├── jps/             (Jobs Platform & Skills)
│   │   │   │   ├── stl/             (Service Trust Level · 58 gold-master)
│   │   │   │   ├── wallet/          (Universal wallet)
│   │   │   │   └── franchise/       (5-tier franchise system)
│   │   │   │
│   │   │   ├── industry-engine/     ← Module: industry orchestration
│   │   │   │   ├── config-loader/   (loads /config/industries/*.yaml)
│   │   │   │   ├── plugin-loader/   (loads /plugins/*.plugin.ts)
│   │   │   │   ├── routing/         (routes industry-specific endpoints)
│   │   │   │   └── lifecycle/       (industry init/teardown)
│   │   │   │
│   │   │   ├── plugins/             ← Module: industry-specific code
│   │   │   │   ├── education/
│   │   │   │   │   ├── routes.ts
│   │   │   │   │   ├── models.ts
│   │   │   │   │   └── business.ts
│   │   │   │   ├── gosellr/
│   │   │   │   ├── health/
│   │   │   │   ├── legal/
│   │   │   │   └── (more as added)
│   │   │   │
│   │   │   ├── workers/              ← Module: background jobs
│   │   │   │   ├── notifications/
│   │   │   │   ├── analytics/
│   │   │   │   └── ai-routing/
│   │   │   │
│   │   │   └── shared/               ← Module: utilities (used by all)
│   │   │       ├── db/
│   │   │       ├── logging/
│   │   │       └── helpers/
│   │   │
│   │   ├── tests/                    (per module)
│   │   └── package.json
│   │
│   └── ai-core/                      (Separate process · compute-heavy)
│       ├── src/
│       │   ├── prompts/              (Per Decision #1 · `30-AI-PROMPT-LIBRARY.md`)
│       │   ├── routers/              (Industry-aware AI routing)
│       │   └── streaming/            (SSE token streaming)
│       └── package.json
│
├── packages/                          (Shared TypeScript)
│   ├── @ehb/types/                   (Shared types)
│   ├── @ehb/utils/                    (Shared utilities)
│   └── @ehb/config-types/             (Industry config schemas)
│
├── config/                            (Industry configs)
│   └── industries/
│       ├── education.yaml
│       ├── gosellr.yaml
│       ├── health.yaml
│       └── ...
│
├── _master-3/                         (operational docs)
│   └── (47 deliverables built so far)
│
├── ehb-info/                          (architecture canonicals)
│   └── (56 canonicals)
│
├── package.json                       (root · pnpm workspaces)
└── pnpm-workspace.yaml                (workspaces config)
```

### Module Communication Rules

**Within module:** Free · direct imports OK
**Between modules:** Must go through defined interface

**Example:**

```typescript
// ✅ GOOD · plugins/education/business.ts
import { PSSService } from '../../pillars/pss';  // direct import OK
const verified = await PSSService.verify(user_id);

// ❌ BAD · plugins/education/business.ts
import { someInternalFunction } from '../../core/auth/internal/auth-helper';
// crosses boundary · breaks abstraction
```

**Why this rule:**
- Each module is "shippable" independently
- Refactoring one module doesn't break others
- Future microservices migration easy (each module = service)

### Pakistani Dev Discipline

**Module rules · Code Review checklist (per `23-CODE-REVIEW-CHECKLIST.md`):**

```
[ ] Imports cross module boundaries? → BLOCK
[ ] Uses internal/private export? → BLOCK
[ ] Module own tests passing? → BLOCK
[ ] Public interface documented? → REQUEST CHANGES
[ ] Plugin pattern followed? → REQUEST CHANGES
```

**Senior advisor enforces module discipline.**

### What This Enables

✅ Pakistani dev team productive Day 1
✅ GoSellr · EHB AI · Franchise · CRB · all in same repo · clear modules
✅ New industries (Real Estate · Travel · etc.) · just add plugin
✅ Single `npm run dev` · everything works
✅ Easy testing per module
✅ Easy debugging
✅ Cheap hosting V1
✅ Scales to V3 (10K users)
✅ Easy refactor TO microservices V5+ if needed

### What This Prevents

❌ Code spaghetti (modules enforce boundaries)
❌ Premature microservices complexity
❌ Pakistani dev hiring expensive senior DevOps
❌ Slow deploys
❌ Cross-product breakage
❌ Existing industry breakage when adding new

---

## Implementation Effort Estimate

### V1 (Sprint S0 · 2 weeks)

```
Week 1: Set up monorepo · pnpm workspaces · directory structure
Week 2: Implement module boundary enforcement (ESLint rules)
        Set up CI/CD (per `22-SPRINT-S0-TICKETS.md`)
        Module 1: core (auth · users · payments)
        Module 2: pillars (PSS · CRB · DMO · JPS · STL stubs)
```

Cost: 2 weeks · 3 devs = ~₨3L

### V2 (Sprint S1-S3 · 6 weeks)

```
Sprint S1: Module: industry-engine (config + plugin loader)
Sprint S2: Module: plugins (education + gosellr first)
Sprint S3: Module: workers (notifications · AI routing)
```

Cost: 6 weeks · 3 devs = ~₨10L

### V3 (Sprint S4+)

```
Per industry plugin: 1-2 weeks (per Decision #1 · Approach C)
Per new module: 4 weeks
```

---

## Decision Required from Founder

Aap iss approach se agree karte hain?

**Option 1 · "YES · Style 3 · Modular Monolith confirmed"**
→ Mein Decision #3 (Department Service Pattern) detailed banata hu

**Option 2 · "Style 4 · Plugin Architecture chahiye (more flexibility)"**
→ Mein Style 4 ka deeper detail bana sakta hu

**Option 3 · "Mein Style 2 · Microservices try karna chahta hu"**
→ Mein Style 2 ka full detail bana sakta hu · with Pakistani context warnings

**Option 4 · "Existing GoSellr code structure dekhna chahta hu pehle"**
→ Aap GoSellr structure share karein · main analyze karunga

---

---

# 🎯 DECISION #3 · Department Service Pattern

> **Decisions #1-2 LOCKED:**
> - #1: Approach C · Hybrid (Config + Plugin)
> - #2: Style 3 · Modular Monolith
> **Decision #3 builds on:** How do shared services (PSS · CRB · DMO · JPS · STL · Wallet) serve ALL 38 industries?

## Problem Statement

EHB has shared "departments" (services) that work across industries:

```
Pillars / Departments (per Decision #2 location):
- PSS (Personal Security Score) · identity verification
- CRB (Cumulative Record Book) · subject competency exams
- DMO (Decentralized Manage Org) · governance · 7-tier escalation
- JPS (Jobs Platform & Skills) · job matching
- STL (Service Trust Level) · 58-test gold-master math
- Wallet · universal payments
- Franchise · 5-tier system
```

**Question:** When 38 industries each need PSS verification · how does it work?

**Goals (per founder + Ultra Scale Plan Phase 10):**
- All industries share SAME core (PSS · CRB · etc.)
- Adding new industry = NO change in shared service code
- Industry-specific policies (Education needs L4 PSS · Health needs L5)
- Scales to 1M+ users
- Pakistani regulatory compliance per industry

---

## 5 Patterns Available

### Pattern 1 · Per-Industry Service Instance

```
Each industry has own PSS · own CRB · own DMO · etc.

services/api/src/
├── education/
│   ├── pss/         (education-specific PSS)
│   ├── crb/         (education-specific CRB)
│   └── dmo/
├── health/
│   ├── pss/         (health-specific PSS · separate code)
│   ├── crb/
│   └── dmo/
├── legal/
│   ├── pss/
│   └── ...
```

**Pros:**
- ✅ Complete isolation per industry
- ✅ Easy to test per industry
- ✅ Custom logic anywhere

**Cons:**
- ❌ Code duplication (PSS code copied 38 times)
- ❌ Bug fix means update 38 places
- ❌ Massive maintenance burden
- ❌ Pakistani lawyer compliance review per industry
- ❌ Defeats purpose of "shared core"

**Used by:** Some legacy enterprise systems · siloed thinking.

---

### Pattern 2 · Shared Service · Industry-Aware Policies ⭐ (RECOMMENDED)

```
Single PSS service · single CRB service · etc.
Industry config (per Decision #1) drives behavior.

services/api/src/pillars/
├── pss/
│   ├── service.ts           ← single PSS service for all industries
│   ├── policy-loader.ts     ← reads industry config · applies industry-specific rules
│   └── industries/
│       └── (no per-industry files · ONE service)
│
├── crb/
│   ├── service.ts           ← single CRB service
│   ├── exam-loader.ts       ← loads industry exam template per config
│   └── ...
│
├── dmo/
├── jps/
├── stl/
└── wallet/
```

**How it works:**

```typescript
// services/api/src/pillars/pss/service.ts
import { loadIndustryConfig } from '../../core/industry-engine';

export class PSSService {
  static async verify(userId: string, industry: string): Promise<PSSResult> {
    // Load industry config (per Decision #1 · YAML)
    const config = await loadIndustryConfig(industry);
    
    // Industry-specific verification level
    const requiredLevel = config.pss.required_level;  // L4 for education, L5 for health
    const evidence = config.pss.evidence;             // ["NADRA", "selfie", "address"] for edu
    
    // Single shared logic · driven by config
    return await this.runVerification(userId, requiredLevel, evidence);
  }
}
```

**Industry-specific behavior · all via config:**

```yaml
# /config/industries/education.yaml
pss:
  required_level: L4
  evidence: ["NADRA", "selfie", "address"]
  
# /config/industries/health.yaml  
pss:
  required_level: L5  # higher · medical context
  evidence: ["NADRA", "selfie", "address", "video_kyc", "medical_license"]
  
# /config/industries/real-estate.yaml
pss:
  required_level: L4
  evidence: ["NADRA", "selfie", "address", "rera_license"]
```

**Pros:**
- ✅ Single source of truth (one PSS service)
- ✅ Bug fix once · all industries benefit
- ✅ Industry differences via config (per Decision #1)
- ✅ Pakistani lawyer reviews once + per-industry config
- ✅ Add new industry = just YAML config · zero code change
- ✅ Compatible with Modular Monolith (per Decision #2)
- ✅ Scales to all 38 industries
- ✅ Easy testing (one service · multiple configs)

**Cons:**
- ❌ Discipline required (devs must use config · not hard-code)
- ❌ Some genuinely industry-specific logic needs Pattern 4 escape hatch

**Used by:** Modern SaaS platforms · Shopify (apps) · Stripe (Connect).

---

### Pattern 3 · Federated Services (Microservices)

```
Each pillar = own microservice · industry-aware via API contracts.

services/
├── pss-service/         (own deploy · own database · own scaling)
├── crb-service/         (own deploy · own database)
├── dmo-service/         (own deploy)
├── jps-service/
├── stl-service/
└── wallet-service/

API Gateway → routes to correct service
Services communicate via events (Kafka · RabbitMQ)
```

**How it works:**

```
1. User signs up to Education industry
2. Industry-engine calls pss-service.verify(userId, "education")
3. pss-service loads education config · runs verification
4. pss-service emits event "user_pss_verified"
5. Other services (CRB · STL · etc.) subscribe to event
6. Each service handles event per its responsibility
```

**Pros:**
- ✅ Services scale independently
- ✅ Fault isolation per service
- ✅ Different teams per service (post-Series B)
- ✅ Compatible with Pattern 2 inside each service

**Cons:**
- ❌ Premature for V1 (50 alpha users)
- ❌ Pakistani DevOps engineer ₨2L+/mo
- ❌ Network latency between services
- ❌ Distributed debugging harder
- ❌ Higher hosting cost
- ❌ Per Decision #2 · we're on Modular Monolith for V1

**Used by:** Mature scale-out architectures · 1M+ users.

---

### Pattern 4 · Shared Service + Industry Plugin Hooks

```
Pattern 2 + escape hatch for genuine industry-specific logic.

services/api/src/pillars/
├── pss/
│   ├── service.ts                       ← shared service
│   ├── policy-loader.ts                  ← config-driven (Pattern 2)
│   └── hooks/
│       ├── education.ts                  ← education-specific override (rare)
│       ├── health.ts                     ← health-specific (medical license check)
│       └── (only when config insufficient)
```

**How it works:**

```typescript
// services/api/src/pillars/pss/service.ts
export class PSSService {
  static async verify(userId: string, industry: string): Promise<PSSResult> {
    const config = await loadIndustryConfig(industry);
    
    // 1. Run shared verification (Pattern 2)
    let result = await this.runVerification(userId, config.pss);
    
    // 2. Apply industry-specific hook (Pattern 4 escape hatch)
    const hook = await loadIndustryHook('pss', industry);
    if (hook?.afterVerification) {
      result = await hook.afterVerification(userId, result);
    }
    
    return result;
  }
}
```

**Example · Health industry needs PMDC verification:**

```typescript
// services/api/src/pillars/pss/hooks/health.ts
export const healthPSSHook = {
  async afterVerification(userId: string, result: PSSResult) {
    // Health-specific · check PMDC registration
    if (result.passed) {
      const pmdcVerified = await PMDCService.verify(userId);
      result.metadata.pmdcVerified = pmdcVerified;
      if (!pmdcVerified) {
        result.passed = false;
        result.reason = 'PMDC verification required for medical sub-doctor';
      }
    }
    return result;
  }
};
```

**Pros:**
- ✅ Best of both (Pattern 2 simplicity + Pattern 1 flexibility)
- ✅ 80% behavior via config (Pattern 2)
- ✅ 20% behavior via hooks (escape hatch)
- ✅ Compatible with Decisions #1-2
- ✅ Pakistani devs can extend without breaking core

**Cons:**
- ❌ More complex than pure Pattern 2
- ❌ Hook discipline needed (don't abuse)

**Used by:** Mature platforms · Shopify checkout extensions · WordPress hooks.

---

### Pattern 5 · Pure Multi-Tenant

```
Single service · industry = tenant_id · everything filtered by tenant.

PSS service handles ALL industries:
- request comes with tenant_id (industry name)
- service applies tenant-specific rules
- database has tenant_id on every row
```

**Pros:**
- ✅ Maximum sharing
- ✅ Easy tenant addition (just config)

**Cons:**
- ❌ Pakistani regulatory complications
- ❌ Database queries need tenant_id everywhere (easy to miss)
- ❌ Cross-tenant data leak risk
- ❌ Compliance audit harder
- ❌ Pakistani dev market unfamiliar
- ❌ V1 over-engineering

**Used by:** Salesforce · Slack · Notion · enterprise SaaS.

---

## Detailed Comparison Matrix

| Dimension | 1 · Per-Industry | **2 · Shared + Config** | 3 · Federated | **4 · Shared + Hooks** | 5 · Multi-Tenant |
|-----------|------------------|-------------------------|---------------|------------------------|------------------|
| **V1 setup** | 6+ weeks per industry | 2 weeks total | 8+ weeks | 3 weeks total | 4 weeks |
| **Add new industry** | 6+ weeks code | 1 day (YAML) | 6+ weeks | 1-3 days | 1 day |
| **Bug fix** | 38× code update | 1× | 1× per service | 1× shared + N× hooks | 1× |
| **Pakistani devs** | ✅ Easy | ✅ Easy | ❌ Hard | ✅ Manageable | 🟡 OK |
| **Industry isolation** | ✅ Complete | 🟡 Logical | ✅ Service-level | 🟡 Logical+hook | ❌ Tenant-level |
| **Compliance per industry** | ✅ Easy | ✅ Per config | ✅ Per service | ✅ Per hook | 🟡 Per tenant |
| **Cost (V1 hosting)** | $50/mo | $20/mo | $200+/mo | $20-30/mo | $20/mo |
| **Cost (V3 hosting)** | $1K+/mo | $200/mo | $2K+/mo | $200-500/mo | $200/mo |
| **Scale to 38 industries** | ❌ Impossible | ✅ Easy | ✅ Possible | ✅ Easy | ✅ Possible |
| **Compatible with Decision #1** | ❌ No | ✅ Best fit | 🟡 Possible | ✅ Best fit | ✅ Possible |
| **Compatible with Decision #2** | ❌ Wastes monolith | ✅ Yes | ❌ Different style | ✅ Yes | ✅ Yes |
| **Pakistani regulatory** | ✅ Per-industry compliance easy | ✅ Per-config compliance | ✅ Per-service compliance | ✅ Best | ❌ Cross-tenant risk |

---

## Pakistani Context Considerations

### Pakistani regulatory diversity

Pakistani industries have very different regulatory requirements:

| Industry | Pakistani Regulator | Specific Requirement |
|----------|---------------------|----------------------|
| Education | FBISE / HEC | Curriculum compliance · child safeguarding |
| Health | PMDC · DRAP | Medical license · drug authority · HIPAA-equivalent |
| Legal | Pakistan Bar Council | Lawyer license · Bar registration |
| Real Estate | RERA · SECP | Property dealer license |
| Banking | SBP | AML · KYC strict |
| Pharmacy | DRAP · PSQCA | Drug authority · pharmacy license |

**Implication:**
- Pattern 1: Each industry has own compliance code (38× compliance reviews · expensive)
- Pattern 2: Compliance via config (1× core review + per-industry config = cheaper)
- Pattern 4: Pattern 2 + hooks for industry-specific compliance edge cases
- Pattern 5: Compliance ambiguous in tenant data leakage

**Pattern 4 wins for Pakistani regulatory diversity.**

### Pakistani sub-provider ecosystem

Each industry has different sub-provider requirements:

```
Education · Sub-Tutor:
- Pakistani CNIC
- Subject expertise (3+ years)
- Bachelors+ degree

Health · Sub-Doctor:
- Pakistani CNIC
- PMDC verified MBBS+
- 5+ years clinical practice
- Medical license number

Legal · Sub-Lawyer:
- Pakistani CNIC
- Bar Council registered
- 5+ years bar membership

Real Estate · Sub-Realtor:
- Pakistani CNIC
- RERA registered (when active)
- Property dealing experience
```

**Implication:**
- Pattern 1: 38× sub-provider verification logic
- Pattern 2: Single verification · industry config drives evidence requirements
- Pattern 4: Industry hook for industry-specific verification (e.g., PMDC for Health)

**Pattern 4 again wins.**

### Pakistani dev market expertise

```
Pattern 1 (Per-Industry): ✅ Pakistani devs comfortable
Pattern 2 (Shared + Config): 🟡 Need senior dev to set up (then mid-level execute)
Pattern 3 (Federated): ❌ Pakistani devs less familiar
Pattern 4 (Shared + Hooks): 🟡 Senior advisor sets up patterns · mid-level extend
Pattern 5 (Multi-Tenant): ❌ Pakistani devs less familiar
```

---

## My Recommendation · Pattern 4 ⭐ (Shared Service + Industry Plugin Hooks)

### Why Pattern 4 (not 1 · 2 · 3 · or 5)

**Why not Pattern 1 (Per-Industry):**
- 38 industries × 6 pillars = 228 services to build/maintain
- Bug fix nightmare
- Pakistani lawyer 38× compliance review = ₨50L+
- Defeats EHB shared core mission

**Why not Pure Pattern 2 (Shared + Config only):**
- 80% behavior fits · 20% genuinely industry-specific
- Health PMDC verification · Legal Bar registration · etc.
- Config alone can't capture all industry uniqueness
- Will accumulate "if industry === 'X'" hacks in service code

**Why not Pattern 3 (Federated Microservices):**
- Premature for V1 (per Decision #2)
- Pakistani DevOps cost prohibitive (₨2L+/mo)
- Can refactor TO this LATER if scale demands

**Why not Pattern 5 (Multi-Tenant):**
- Pakistani regulatory ambiguity
- Cross-tenant data leak risk · child safeguarding catastrophe
- Pakistani dev market unfamiliar

**Why Pattern 4 (Shared + Hooks):**
- ✅ Best fit with Decisions #1-2
- ✅ 80% config (per Decision #1)
- ✅ 20% hooks (industry escape hatch)
- ✅ Pakistani regulatory diversity handled
- ✅ Pakistani sub-provider verification per-industry
- ✅ Compliance review once + per-industry hooks
- ✅ Pakistani dev market manageable
- ✅ Scales to 38 industries
- ✅ Cost-effective V1
- ✅ Migration to microservices LATER if needed

### Specific Recommended Structure

```
services/api/src/pillars/
│
├── pss/                          ← Personal Security Score (shared service)
│   ├── service.ts                ← Core PSS logic
│   ├── policy-loader.ts          ← Reads industry config (Decision #1)
│   ├── verification-engine.ts    ← Runs NADRA · selfie · etc.
│   ├── hooks/                    ← Industry-specific extensions
│   │   ├── education.ts          ← Education-specific (rare · usually empty)
│   │   ├── health.ts             ← Health: PMDC check
│   │   ├── legal.ts              ← Legal: Bar Council check
│   │   ├── real-estate.ts        ← Real Estate: RERA check (when active)
│   │   └── (add as new industries · maximum 50 lines each typically)
│   └── tests/
│
├── crb/                          ← Cumulative Record Book (subject competency)
│   ├── service.ts
│   ├── exam-loader.ts            ← Loads industry exam template
│   ├── hooks/
│   │   ├── education.ts          ← FBISE syllabus alignment
│   │   ├── health.ts             ← Medical specialization mapping
│   │   ├── legal.ts              ← Law specialization mapping
│   │   └── ...
│   └── tests/
│
├── dmo/                          ← Decentralized Manage Org
│   ├── service.ts
│   ├── escalation-loader.ts      ← Loads 7-tier rules per industry
│   ├── hooks/
│   │   ├── education.ts          ← Child safeguarding · POSH
│   │   ├── health.ts             ← Medical malpractice handling
│   │   ├── legal.ts              ← Bar Council disputes
│   │   └── ...
│   └── tests/
│
├── jps/                          ← Jobs Platform & Skills
├── stl/                          ← Service Trust Level (PROTECTED · 58 gold-master)
└── wallet/                       ← Universal Wallet
```

### How Pattern 4 Works · Concrete Example

**Scenario:** Pakistani user signs up to be a sub-doctor on Health industry.

```typescript
// 1. User submits sub-provider application via /education/teach (or /health/practice)
POST /api/sub-provider/apply
{ userId: "u_abc", industry: "health", subProviderType: "sub-doctor" }

// 2. Industry-engine routes to pillar services
// 3. PSS service called with industry context
PSSService.verify("u_abc", "health");

// 4. PSS service loads industry config (Decision #1)
const config = loadIndustryConfig("health");
// config.pss.required_level = "L5"
// config.pss.evidence = ["NADRA", "selfie", "address", "video_kyc", "medical_license"]

// 5. Run shared verification (Pattern 2 core)
let result = await PSSCore.runVerification("u_abc", config.pss);

// 6. Apply industry hook (Pattern 4 escape)
const hook = loadIndustryHook("pss", "health");
if (hook?.afterVerification) {
  result = await hook.afterVerification("u_abc", result);
  // hooks/health.ts checks PMDC registration
  // if not PMDC verified · result.passed = false
}

// 7. CRB service called for subject competency
CRBService.exam("u_abc", "health", "general-medicine");
// CRB loads health exam template from config
// Hook may add specific medical specializations

// 8. DMO governance applies industry-specific tier rules
DMOService.setupGovernance("u_abc", "health");
// Health DMO hook activates medical malpractice protocols

// 9. STL calculation universal (per F.4 · 58 gold-master tests)
STLService.compute("u_abc", "health");
// STL math is industry-agnostic · same formula for all

// 10. Wallet activated · industry-aware (commission 50/20/10/10/10 per F.4)
WalletService.activate("u_abc", "health");
```

**Adding new industry · Real Estate:**

1. Create `/config/industries/real-estate.yaml` (per Decision #1)
2. Optionally create `/services/api/src/pillars/pss/hooks/real-estate.ts` (if RERA verification needed)
3. Optionally create `/services/api/src/pillars/crb/hooks/real-estate.ts` (if specific exam template)
4. Industry instantly available to use ALL pillar services

**Time per new industry:** 2-5 days · 80% config · 20% hooks if needed

### Module Communication Rules (per Decision #2)

Pattern 4 respects Modular Monolith boundaries:

```
✅ Plugin (industries/health.ts) calls:
   PSSService.verify() ← public interface · OK

❌ Plugin (industries/health.ts) calls:
   PSSCore.runVerification() ← internal · BLOCKED

✅ Hook (pillars/pss/hooks/health.ts) accesses:
   PSSCore internals · OK (hook is part of PSS module)

❌ Hook (pillars/pss/hooks/health.ts) accesses:
   CRB internals · BLOCKED (different module)
```

### Pakistani Lawyer Compliance

```
ONE TIME per pillar:
- Lawyer reviews PSSService.verify() core logic
- Lawyer reviews PDP Bill compliance
- Lawyer reviews POSH · NCRC compliance

PER INDUSTRY:
- Config review (industry-specific levels · evidence requirements)
- Hook review (industry-specific compliance · PMDC · RERA · etc.)

Total cost saved vs Pattern 1:
- Pattern 1: 38 industries × ₨50K compliance review = ₨19L
- Pattern 4: ₨50K core + 38 × ₨10K = ₨4.3L
- Savings: ₨14.7L
```

---

## Implementation Effort Estimate

### V1 (Sprint S0-S2 · 6 weeks)

```
Week 1-2: Build pillar services core (PSS · CRB · DMO · JPS · STL · Wallet)
Week 3-4: Build policy-loader (per Decision #1 config)
Week 5-6: Build hooks system (per Pattern 4)
        Implement education + GoSellr hooks (first 2 industries)
```

Cost: 6 weeks · 3 devs = ~₨10L

### V2 (per industry plugin)

```
- Day 1: Create /config/industries/X.yaml (per Decision #1)
- Day 2: Create hooks/X.ts in each pillar (if needed)
- Day 3: Test in staging
- Day 4: Deploy
```

Cost per industry: ~₨1L (founder + dev time)

---

## What This Enables

✅ **Phase 10 (Modular Industry System) · 70% → 95%**
✅ Single pillar service serves all 38 industries
✅ Industry differences via config + hooks (clean)
✅ Pakistani regulatory compliance per industry · cost-effective
✅ Pakistani sub-provider diversity (sub-tutor · sub-doctor · sub-lawyer · etc.)
✅ Adding new industry = 2-5 days vs 6+ weeks (Pattern 1)
✅ Bug fix once · all industries benefit
✅ Compatible with Decision #1 (Approach C) + Decision #2 (Modular Monolith)

## What This Prevents

❌ Code duplication across industries
❌ Pakistani lawyer 38× compliance review
❌ Industry-specific bug propagation
❌ Cross-industry data leakage (each industry isolated logically)
❌ "Spaghetti hack" code (clear pattern enforced)

---

## Risk Mitigations

### Risk 1 · Hook abuse (devs put everything in hooks)

**Mitigation:** Senior advisor reviews all hook PRs · enforces "config first · hook only when config insufficient"

### Risk 2 · Hook proliferation (50+ hooks per pillar)

**Mitigation:** Quarterly review · refactor common hooks to config when possible

### Risk 3 · Pattern requires senior architect

**Mitigation:** Senior advisor's first deliverable · architect this pattern · then 3 mid-level devs implement

### Risk 4 · Performance overhead of hook loading

**Mitigation:** Hooks loaded once at startup · cached · no per-request overhead

### Risk 5 · Testing complexity

**Mitigation:** Unit tests for core service · integration tests for hooks · combined tests in CI

---

## Decision Required from Founder

Aap iss approach se agree karte hain?

**Option 1 · "YES · Pattern 4 confirmed · Shared + Hooks"**
→ Mein Decision #4 (Data Model · universal vs per-industry schemas) start karunga

**Option 2 · "Pattern 2 · Pure Shared + Config sufficient lagta"**
→ Mein Pattern 2-only ke risks detail karta hu · founder confirms

**Option 3 · "Pattern 1 · Per-Industry chahiye for clean separation"**
→ Mein cost analysis (38× duplication) detail karta hu · founder reconsiders

**Option 4 · "GoSellr current implementation me pillar services kaisey hain?"**
→ Aap GoSellr's PSS · CRB structure share karein · main analyze karunga

---

---

# 🎯 DECISION #4 · Data Model · LOCKED

> **Decision:** Hybrid · Shared Core + Industry Extension Tables

## Quick rationale

3 options considered:

```
A. Universal schema (industry_type field on every table)
   ❌ Hard for industry-specific data (medical_history vs property_listing)
   ❌ Schema explosion · 100+ columns each table
   
B. Per-industry schemas (separate database per industry)
   ❌ Cross-industry queries painful (founder dashboard · analytics)
   ❌ User in 2 industries = duplicated record
   
✅ C. HYBRID · Shared Core + Industry Extensions
   ✅ Best fit · per Decision #1 + #3
```

## Pattern (LOCKED)

```
SHARED CORE TABLES (universal · all industries):
- users
- wallets
- transactions
- profiles
- pss_records (per Decision #3)
- crb_records (per Decision #3)
- dmo_complaints
- jps_jobs
- stl_scores
- audit_logs

INDUSTRY EXTENSION TABLES (per-industry):
- education_progress (linked to users.id)
- education_quizzes
- health_consultations (linked to users.id)
- health_prescriptions
- legal_cases
- real_estate_listings
- gosellr_orders
- gosellr_products
- (each industry adds its own tables · doesn't change core)
```

## Why this is best

✅ **One-time core schema** · doesn't change when adding industries
✅ **Per-industry tables** · clean isolation · no column explosion
✅ **Cross-industry queries easy** · join via users.id
✅ **Pakistani regulatory** · each industry data isolated logically
✅ **Migration-friendly** · MongoDB now · PostgreSQL later if needed
✅ **Pakistani devs comfortable** · standard relational pattern

## Concrete example · adding Real Estate

```
1. Don't touch core tables (users · wallets · etc.)
2. Add new tables:
   - real_estate_properties
   - real_estate_listings
   - real_estate_transactions (separate from core transactions)
3. Foreign keys link to users.id
4. Industry config (Decision #1 · YAML) drives queries
5. Done · 1-2 days · zero core changes
```

## Database choice

**V1 · MongoDB (current)** · easy V1 · flexible schema
**V3 · evaluate PostgreSQL migration** if scale demands relational queries
**V5 · multi-database** if needed (Mongo for content · PostgreSQL for transactions)

**Per Ultra Scale Roadmap Phase 3 · phased approach.**

---

# 🎯 DECISION #5 · UI Architecture · LOCKED

> **Decision:** Shell + Dynamic Modules · Pakistani-family-first

## Quick rationale

3 options considered:

```
A. Single SPA (one big React app · all industries hardcoded)
   ❌ Bundle size grows linearly with industries (2 MB at 38 industries)
   ❌ One industry change = re-deploy all
   
B. Multi-app (separate Next.js per industry)
   ❌ Auth duplicated · navigation broken cross-industry
   ❌ Pakistani users hate switching between apps
   
✅ C. SHELL + DYNAMIC MODULES
   ✅ Best fit · per Decision #1 (Approach C)
```

## Pattern (LOCKED)

```
apps/web/                         (single Next.js app)
│
├── app/
│   ├── (shared)/                 ← Shell (auth · profile · home)
│   │   ├── layout.tsx
│   │   ├── login/
│   │   ├── profile/
│   │   ├── dashboard/
│   │   └── home/
│   │
│   ├── education/                ← Industry module · code-split
│   │   ├── learn/
│   │   ├── teach/
│   │   └── (auto-loaded · only when user visits)
│   │
│   ├── gosellr/                  ← Industry module · code-split
│   ├── health/                   ← Industry module · code-split
│   ├── legal/                    ← Industry module · code-split
│   └── (more · per Decision #1 industries)
│
├── components/
│   ├── shell/                    ← Shared (header · sidebar · footer)
│   ├── industry-shell/           ← Industry-aware layout
│   ├── pillars/                  ← STL · CRB · DMO components (shared)
│   └── shared/                   ← Form · button · card · modal (shared)
│
└── lib/
    ├── industry-config/          ← Reads /config/industries/*.yaml
    └── pillars/                  ← Frontend interfaces to backend
```

## Why this is best

✅ **One-time shell built** · all industries reuse
✅ **Code-splitting per industry** · user downloads only what needed (Pakistani 3G/4G friendly)
✅ **Pakistani family UI** · per `43-FAMILY-FRIENDLY-UI.md` · same patterns all industries
✅ **Single login · cross-industry navigation**
✅ **Easy to add industry** · per Decision #1 (just create folder + YAML)
✅ **Per `17-BRAND-GUIDELINES.md`** · consistent visual everywhere

## Pakistani-specific optimizations

```
- Roman Urdu primary in shell
- Family-friendly across all industries
- WhatsApp Business deep links (per `15-WHATSAPP-REPLY-PLAYBOOK.md`)
- Multi-profile per device (per `43-FAMILY-FRIENDLY-UI.md` Principle 6)
- Religious sensitivity (prayer times respected · per Brand)
- Big buttons · high contrast (Pakistani sun)
```

## Concrete example · adding Real Estate

```
1. Create apps/web/app/real-estate/ folder
2. Add 3-5 routes (browse · listing · contact)
3. Use shared components (shell · pillars · forms)
4. Industry-specific UI · 5-10 components only
5. Total · 1-2 weeks
```

---

# 🎯 DECISION #6 · API Strategy · LOCKED

> **Decision:** REST + OpenAPI · with Industry-Aware Routes

## Quick rationale

3 options considered:

```
A. REST only (simple · Pakistani devs comfortable)
B. GraphQL only (powerful · steep learning curve · complex)
C. REST + GraphQL hybrid (more complexity)

✅ A · REST + OpenAPI documentation
   ✅ Best fit for "less complexity · one-time dev · easy"
```

## Pattern (LOCKED)

```
RESTful URL structure · industry-aware:

/api/v1/users                              ← shared (all industries)
/api/v1/users/{userId}/profile             ← shared
/api/v1/wallets/{userId}                   ← shared

/api/v1/{industry}/{resource}              ← industry routes
/api/v1/education/learn/{subjectId}        ← education
/api/v1/education/quizzes                  ← education
/api/v1/health/consultations               ← health
/api/v1/health/prescriptions               ← health  
/api/v1/gosellr/orders                     ← gosellr
/api/v1/legal/cases                        ← legal

/api/v1/pillars/pss/verify                 ← pillar (shared per Decision #3)
/api/v1/pillars/crb/exam                   ← pillar
/api/v1/pillars/dmo/complaints             ← pillar
/api/v1/pillars/stl/scores                 ← pillar
```

## Why this is best

✅ **Pakistani devs 100% comfortable** with REST
✅ **OpenAPI 3.0 docs auto-generated** · industry-standard
✅ **Easy 3rd-party integration** · standard JSON
✅ **Mobile app ready** · React Native consume same APIs
✅ **One-time API design** · industries plug in via paths
✅ **Less code than GraphQL** · simpler to maintain
✅ **Per `09-SSE-STREAMING-PROTOCOL.md`** · streaming already REST+SSE

## Standards locked

```
- HTTP methods: GET · POST · PUT · PATCH · DELETE
- Response format: JSON
- Error format: { error: { code · message · details } }
- Pagination: cursor-based (better than offset for scale)
- Auth: JWT (per Sprint S0 ticket #018)
- Rate limiting: per Decision #2 + Sprint S0
- Versioning: /api/v1/ · /api/v2/ when breaking changes
- Streaming: SSE (per `09-SSE-STREAMING-PROTOCOL.md`)
```

## Concrete example · adding Real Estate

```
1. Add routes in /services/api/src/routes/v1Endpoints.js:
   - GET /api/v1/real-estate/listings
   - POST /api/v1/real-estate/listings
   - GET /api/v1/real-estate/listings/{id}
   - PUT /api/v1/real-estate/listings/{id}
2. Document in OpenAPI spec
3. Done · same pattern as education
```

---

# 🎯 DECISION #7 · Integration Pattern · LOCKED

> **Decision:** Sync + Event-Driven Hybrid

## Quick rationale

3 options considered:

```
A. Sync calls only (direct request/response · simple but coupled)
B. Pure event-driven (async · loose coupling · complex)
C. HYBRID · sync for user-facing · events for cross-cutting

✅ C · HYBRID
   ✅ Best fit for "easy + scalable"
```

## Pattern (LOCKED)

```
SYNCHRONOUS (direct API call · low latency):
- User-facing requests (login · view profile · submit form)
- Critical paths (payment · OTP verification)
- Real-time AI streaming (SSE)
- Database queries

ASYNCHRONOUS · EVENTS (BullMQ · Redis-backed):
- Notifications (WhatsApp · SMS · email · push)
- Analytics (track event · later analyze)
- Cost tracking (AI calls · settle later)
- Audit logs (write event · process later)
- Background jobs (CRB exam grading · DMO investigation)
- Cross-industry signals (e.g., user PSS verified → notify all industries)
```

## Architecture (LOCKED)

```
services/api/src/
├── core/
├── pillars/
├── industry-engine/
├── plugins/
└── workers/                       ← Event handlers (Decision #7)
    ├── notifications/
    │   ├── whatsapp-handler.ts    ← processes "send_whatsapp" events
    │   ├── sms-handler.ts
    │   └── email-handler.ts
    ├── analytics/
    │   ├── event-tracker.ts
    │   └── kpi-aggregator.ts
    ├── ai-routing/
    │   └── ai-orchestrator.ts     ← processes "ai_request" events
    └── audit/
        └── audit-logger.ts        ← processes "audit" events

Event bus · Redis (BullMQ for V1) → Kafka (V3+ when scaling)
```

## Why this is best

✅ **Pakistani devs comfortable** with both patterns
✅ **Sync for UX** · low latency for user actions
✅ **Async for scale** · cross-cutting handled in background
✅ **One-time event bus setup** · all industries use same pattern
✅ **Easy migration to microservices** (per Decision #2 · workers become services)
✅ **Pakistani regulatory** · audit logs async (no UX impact)

## Examples in action

**Synchronous example · User clicks "Pay":**
```
User → API → Wallet Service → JazzCash API → Response → User sees confirmation
(Direct sync call · low latency · user waits 2-3 seconds)
```

**Asynchronous example · Sub-tutor verified:**
```
User submits → API → emit "user_pss_verified" event → respond immediately

Background workers (run later · don't block user):
- whatsapp-handler: send WhatsApp confirmation
- analytics: track verification event
- audit-logger: write to audit table
- crb-router: notify CRB exam available
- jps-router: notify jobs available
- stl-aggregator: update STL score
- ai-router: notify AI to suggest next step

(All happen in 1-3 seconds in background · user already moved on)
```

## Concrete example · adding new event

```
1. Define event: { type: 'real_estate_listing_created', data: {...} }
2. Emit from real-estate plugin: events.emit('real_estate_listing_created', data)
3. Subscribe handlers in /workers:
   - notifications-handler (notify followers)
   - analytics (track listing)
   - search-indexer (index for search)
4. Done · zero changes to plugin code
```

---

# 🏆 ALL 7 DECISIONS · LOCKED

| # | Decision | Choice | Why |
|---|----------|--------|-----|
| 1 | Industry Onboarding | **Hybrid · Config + Plugin** | 80% YAML + 20% code · per industry · 1-2 days each |
| 2 | Architecture Style | **Modular Monolith** | Pakistani devs comfortable · scales · easy migration |
| 3 | Department Service Pattern | **Shared + Industry Hooks** | One service · industry config · 14L compliance saved |
| 4 | Data Model | **Shared Core + Industry Extensions** | Universal users · industry-specific tables · clean |
| 5 | UI Architecture | **Shell + Dynamic Modules** | Code-split · Pakistani-friendly · single login |
| 6 | API Strategy | **REST + OpenAPI** | Pakistani devs · simple · mobile-ready · 3rd-party-friendly |
| 7 | Integration Pattern | **Sync + Event-Driven Hybrid** | UX low-latency · scale background · audit async |

## What this combination enables

✅ **One-time architecture** · works for life
✅ **Easy for Pakistani dev market** · all patterns familiar
✅ **Scales 1K → 1B users** · per Ultra Scale Roadmap
✅ **Add new industry** · 2-5 days · zero core changes
✅ **Existing departments untouched** · ever
✅ **EHB AI Marketplace integration** · automatic via configs
✅ **Pakistani regulatory** · per industry · clean
✅ **User-friendly** · per `43-FAMILY-FRIENDLY-UI.md` · consistent
✅ **Big company-ready** · enterprise patterns
✅ **Less complexity than alternatives** · proven patterns
✅ **Less re-development** · architecture stable for 5-10 years

## What this prevents

❌ Code duplication across industries
❌ "Spaghetti" hacks · clear boundaries
❌ Pakistani DevOps premium hire
❌ Microservices over-engineering V1
❌ Data leakage between industries
❌ Cross-industry coupling
❌ User confusion (single login · single shell)
❌ Pakistani lawyer 38× compliance review

---

# 📋 Implementation Roadmap · all 7 decisions

### Sprint S0 · Foundation (Week 1-2 · already planned per `22-SPRINT-S0-TICKETS.md`)

```
✅ All Decision implementation starts here:
- Modular Monolith setup (D#2)
- Module boundary enforcement (D#2)
- REST + OpenAPI base (D#6)
- BullMQ + Redis event bus (D#7)
- MongoDB schema · core tables (D#4)
- Next.js shell (D#5)
```

### Sprint S1-S2 · Pillars + Industry Engine (Week 3-6)

```
✅ Pillars services (D#3 · Shared + Hooks):
- PSS · CRB · DMO · JPS · STL · Wallet
- Hook system

✅ Industry Engine (D#1 · Approach C):
- Config loader (YAML)
- Plugin loader

✅ First 2 industries plugged in:
- Education
- GoSellr
```

### Sprint S3+ · Industry Expansion (Months 2+)

```
✅ Per industry · 2-5 days each (D#1 · D#3 · D#4)
- Real Estate
- Health
- Legal
- Travel
- (continue per business priority)
```

---

# 🎯 What founder should do NEXT

### Today (Day 0)

```
✅ Read this doc · all 7 decisions confirmed
✅ Architecture is locked · no more architecture decisions needed
```

### Tomorrow (Day 1)

```
[ ] Per `42-FOUNDER-ACTION-GUIDE.md` Item #1
   - 5 critical answers (capital · SECP · GitHub · OpenAI · salary)
   - 30 minutes
```

### This Week (Days 1-7)

```
[ ] 5 critical answers
[ ] OpenAI billing live
[ ] Domain + Cloudflare
[ ] WhatsApp Business setup
[ ] Lawyer engagement start
```

### Next Week (Days 8-21 · Sprint S0)

```
[ ] Dev team starts
[ ] Per `22-SPRINT-S0-TICKETS.md` · 25 tickets
[ ] Foundation hardening · architecture per Decisions #1-7
[ ] All decisions implemented in code
```

### Day 42 · Foundation done

```
[ ] All 7 decisions live in code
[ ] Education + GoSellr on staging
[ ] Pillars services live
[ ] Industry engine live
```

### Day 90 · Alpha launch (per Compressed Plan)

```
[ ] 50 alpha users · Education AI
[ ] GoSellr public launch
[ ] Sub-tutor + sub-seller pipelines
[ ] 5/5 KPI tracking live
```

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 (D#1) | 2026-05-09 | Decision #1 · Approach C · LOCKED |
| 1.1 (D#2) | 2026-05-09 | Decision #2 · Modular Monolith · LOCKED |
| 1.2 (D#3) | 2026-05-09 | Decision #3 · Shared + Hooks · LOCKED |
| 1.3 (D#4) | 2026-05-09 | Decision #4 · Shared Core + Extensions · LOCKED |
| 1.4 (D#5) | 2026-05-09 | Decision #5 · Shell + Dynamic Modules · LOCKED |
| 1.5 (D#6) | 2026-05-09 | Decision #6 · REST + OpenAPI · LOCKED |
| 1.6 (D#7) | 2026-05-09 | Decision #7 · Sync + Event-Driven · LOCKED |
| 2.0 | 2026-05-09 | ALL 7 DECISIONS LOCKED · ready for implementation |

---

*EHB · Architecture Decisions v2.0 · ALL 7 LOCKED · 2026-05-09 · Claude*

**Yeh architecture life-time use ke liye hai. 5-10 years tak no major changes needed.**
