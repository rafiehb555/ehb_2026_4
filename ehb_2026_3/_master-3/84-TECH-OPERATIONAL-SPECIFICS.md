# ⚙️ EHB · Doc #84 · Tech Operational Specifics

> **Status:** ✅ LOCKED v1.0
> **Type:** Dev team's bible · Sprint S0-S6 reference
> **Date:** May 10, 2026
> **Pair-of:** Doc #47 Architecture · Doc #83 PRDs · Doc #50 Implementation Roadmap

---

## 🎯 Purpose

Doc #47 ne 7 architectural decisions locked. Doc #83 ne PRDs banaye. Yeh doc
**specific technology choices · libraries · patterns · benchmarks** define
karta hai · dev team directly use kar sake.

Coverage:
1. Tech stack per layer
2. Library selection (specific packages + versions)
3. Mobile vs web strategy per industry
4. Performance benchmarks
5. API + DB design principles
6. AI model selection
7. Cost optimization
8. Testing strategy
9. Monitoring + observability
10. Security + compliance tech

---

## 📋 Section 1 · Master Tech Stack

### Frontend

```
PRIMARY FRAMEWORK: Next.js 14 (App Router)
LANGUAGE: TypeScript 5.x
STATE: React Server Components + Zustand (client state) + TanStack Query
STYLING: Tailwind CSS 3.x
UI LIBRARY: shadcn/ui + custom design system
ICONS: Lucide React
FORMS: React Hook Form + Zod validation
ANIMATIONS: Framer Motion (selective use)

WHY NEXT.JS:
- App Router for nested layouts (industry shell + modules)
- Server Components reduce client JS
- API routes for BFF pattern
- ISR for static pages
- Edge runtime for global delivery

VERSIONS LOCKED:
"next": "^14.2.x"
"react": "^18.3.x"
"typescript": "^5.3.x"
"tailwindcss": "^3.4.x"
```

### Backend

```
PRIMARY: Node.js 20 LTS + Express 4.x
LANGUAGE: TypeScript (ESM modules)
ORM: Mongoose 8.x (MongoDB) + Prisma (PostgreSQL for financial)
VALIDATION: Zod
AUTH: jsonwebtoken + bcryptjs
QUEUE: BullMQ (Redis 7)
SCHEDULER: BullMQ delayed jobs
CACHE: Redis 7 (cluster-ready)
WEBSOCKETS: Socket.IO 4.x
LOGGING: Pino (structured)
ERROR TRACKING: Sentry (post-Series A)

WHY NODE + EXPRESS:
- TypeScript-first
- Decision #2 modular monolith (one codebase)
- Plugin system (per Decision #1)
- Easy scaling
- Pakistani dev talent abundant
```

### AI Service

```
PRIMARY: Node.js 20 + Express (CommonJS · separate service)
LLM: OpenAI GPT-4o-mini (primary) + GPT-4o (complex queries)
ALSO: Anthropic Claude (for specific use cases)
EMBEDDINGS: text-embedding-3-small (cost-effective)
VECTOR DB: Pinecone (managed · low ops overhead) OR pgvector (self-hosted)
STREAMING: Server-Sent Events (SSE)
FALLBACK: GPT-3.5-turbo if GPT-4o-mini overloaded

COST OPTIMIZATION:
- Cache prompts in Redis (1-hour TTL)
- Smaller models for routing
- Batch requests where possible
- Hourly budget caps per service
- Daily monthly budget alerts
```

### Database

```
PRIMARY: MongoDB 7 (Atlas hosted · M30 starting)
- Collections: All non-financial data
- Sharding: Phase 2+ at scale
- Replication: Multi-AZ within region

SECONDARY: PostgreSQL 16 (financial data only)
- Reason: ACID + financial reporting
- Use: Wallets · transactions · audits
- Migrations: Prisma migrate

CACHE: Redis 7
- Use: Sessions · pre-fetched queries · rate limits · BullMQ jobs

SEARCH: MongoDB Atlas Search (built-in)
- For listings · industry-specific search

FILE STORAGE: DigitalOcean Spaces (S3-compatible)
- For images · documents · backups
```

### Infrastructure

```
HOSTING: DigitalOcean Droplets + Kubernetes
- Dev: 2x basic droplets
- Production: K8s cluster
LOAD BALANCER: DigitalOcean Load Balancer
CDN: Cloudflare (free tier · sufficient initially)
SSL: Let's Encrypt + Cloudflare

DATABASE HOSTING:
- MongoDB Atlas (managed) · M30
- PostgreSQL: DigitalOcean Managed Database
- Redis: DigitalOcean Managed Redis

CI/CD: GitHub Actions
DEPLOYMENT: Docker Compose initially → Kubernetes (Phase 2)
MONITORING: Prometheus + Grafana
LOG AGGREGATION: Loki (Grafana stack)
APM: OpenTelemetry → SigNoz (self-hosted)
```

---

## 📋 Section 2 · Library Selection (Specific Packages)

### Core Libraries (use these · proven)

```javascript
// Backend
"express": "^4.19.x",
"mongoose": "^8.x",
"@prisma/client": "^5.x",
"bullmq": "^5.x",
"redis": "^4.x",
"socket.io": "^4.x",
"pino": "^9.x",
"pino-pretty": "^11.x",
"jsonwebtoken": "^9.x",
"bcryptjs": "^2.x",
"zod": "^3.x",
"express-rate-limit": "^7.x",
"helmet": "^7.x",
"compression": "^1.x",
"cors": "^2.x",
"axios": "^1.x",  // For external APIs
"openai": "^4.x",
"@anthropic-ai/sdk": "^0.30.x",
"nodemailer": "^6.x",  // Email
"twilio": "^5.x",  // SMS · phone

// Frontend
"react": "^18.3.x",
"react-dom": "^18.3.x",
"next": "^14.2.x",
"@tanstack/react-query": "^5.x",
"zustand": "^5.x",
"tailwindcss": "^3.4.x",
"@radix-ui/react-*": "various",  // shadcn/ui base
"lucide-react": "^0.5.x",
"react-hook-form": "^7.x",
"@hookform/resolvers": "^3.x",
"framer-motion": "^11.x",
"date-fns": "^4.x",  // Lighter than moment
"clsx": "^2.x",
"tailwind-merge": "^2.x",
"recharts": "^2.x",  // Charts
"react-leaflet": "^4.x",  // Maps (FBS · RES)
"react-i18next": "^15.x",  // Multi-language
```

### Industry-Specific Libraries

```javascript
// FBS · Restaurant
"socket.io-client": "^4.x",  // Real-time tracking
"react-google-maps": "^4.x",  // For location

// RES · Real Estate
"leaflet": "^1.x",  // Property maps
"react-image-gallery": "^1.x",  // Photo galleries
"@tanstack/react-table": "^8.x",  // Listings tables

// BCS · Beauty
"react-calendar": "^5.x",  // Booking calendar
"react-time-picker": "^7.x",

// CNS · Construction
"react-flow": "^11.x",  // Project workflow visualization
"recharts": "^2.x",  // Cost breakdown charts
"file-saver": "^2.x",  // PDF/document downloads

// ATS · Auto Trade
"react-image-gallery": "^1.x",
"react-pdf": "^9.x",  // Inspection reports

// All industries
"react-i18next": "^15.x",  // Urdu + English
"@react-pdf/renderer": "^4.x",  // PDF generation
"jspdf": "^2.x",  // Quick PDF exports
```

### AI Service Libraries

```javascript
"openai": "^4.x",
"@anthropic-ai/sdk": "^0.30.x",
"langchain": "^0.3.x",  // Optional · for complex chains
"@pinecone-database/pinecone": "^4.x",  // If using Pinecone
"pgvector": "^0.2.x",  // If using PostgreSQL vector
"natural": "^7.x",  // Lightweight NLP
"node-cache": "^5.x",  // In-memory cache for prompts
```

---

## 📋 Section 3 · Mobile vs Web Strategy per Industry

### Mobile-First Industries (Phase 1 launches)

```
FBS Restaurant:    📱 Mobile-first  · React Native (Phase 2)
BCS Beauty:        📱 Mobile-first  · PWA initially · React Native (Phase 2)
ATS Auto:          📱 Mobile-first  · PWA initially · React Native (Phase 2)
LDS Logistics:     📱 Mobile-first  · React Native critical (drivers)
HMS Hotel:         📱 Mobile-first  · PWA + web parity
WMS·waste:         📱 Mobile-first  · PWA
WES Water:         📱 Mobile-first  · PWA
PWS Pet+Senior:    📱 Mobile-first  · PWA + voice support
```

### Web-First Industries (B2B + analytics)

```
RES Real Estate:   💻 Web-first   · mobile-responsive (large property data)
CNS Construction:  💻 Web-first   · mobile for site updates
AGTS Agriculture:  💻 Web-first   · mobile for farmers · USSD support
FIN Financial:     💻 Web-first   · mobile for customer · web for B2B
EAS Engineering:   💻 Web-first   · mobile-responsive
STS Software:      💻 Web-first   · mobile-responsive
SOT Service Tech:  💻 Web-first   · mobile-responsive
INS Insurance:     💻 Web-first   · mobile for customer
TCS Tour:          📱 Mobile-first · web parity
OBS Books:         💻 Web-first   · mobile for reading
EFS Entertainment: 📱 Mobile-first · web for content management
SCS Security:      📱 Mobile-first
ERS Govt Services: 📱 Mobile-first · PWA
EDS·extra:         💻 Web-first   · mobile for learning
CMS Consultancy:   💻 Web-first
MFS Manufacturing: 💻 Web-first   · B2B desktop heavy
ELS Events:        📱 Mobile-first
FWS Fitness:       📱 Mobile-first
GSS Garments:      📱 Mobile-first
GES General Svc:   📱 Mobile-first
OLS·log Logistics: 💻 Web-first
EPS Energy:        💻 Web-first
PSS·svc Personal:  📱 Mobile-first
```

### React Native vs PWA decision

```
React Native (build native apps):
- Use case: Background services · push notifications · device APIs
- Industries: FBS · LDS · TCS · ATS · BCS (eventually)
- Decision: Year 1 PWA · Year 2+ React Native

PWA (Progressive Web App):
- Use case: Quick deployment · less device-tight
- Most industries Year 1: PWA
- Migration to React Native in Year 2-3
```

---

## 📋 Section 4 · Performance Benchmarks

### Per-Industry Performance Targets

```
Industry         FCP        TTI       LCP        Target Users
─────────────────────────────────────────────────────────────
FBS              <2s        <3s       <2.5s     1M concurrent
RES              <3s        <4s       <3s       100K concurrent
BCS              <2s        <3s       <2.5s     50K concurrent
CNS              <3s        <5s       <4s       20K concurrent
ATS              <3s        <4s       <3s       100K concurrent
HMS              <3s        <4s       <3s       50K concurrent
LDS              <2s        <3s       <2.5s     500K concurrent (riders)
AGTS             <4s        <5s       <4s       1M concurrent (rural · 3G)
FIN              <2s        <3s       <2s       500K concurrent
INS              <3s        <4s       <3s       100K concurrent
TCS              <3s        <4s       <3s       200K concurrent
OBS              <3s        <4s       <3s       500K concurrent
EAS              <3s        <5s       <4s       50K concurrent
GES              <2s        <3s       <2.5s     200K concurrent
PSS·svc          <2s        <3s       <2.5s     100K concurrent
STS              <2s        <3s       <2s       100K concurrent
ITS              <2s        <3s       <2.5s     50K concurrent
SOT              <3s        <4s       <3s       20K concurrent
MFS              <3s        <5s       <4s       50K concurrent
ELS              <2s        <3s       <2.5s     50K concurrent
EFS              <2s        <3s       <2s       500K concurrent (streaming)
FWS              <2s        <3s       <2.5s     50K concurrent
GSS              <2s        <3s       <2.5s     200K concurrent
OLS·log          <3s        <4s       <3s       20K concurrent
SCS              <2s        <3s       <2.5s     20K concurrent
EPS              <3s        <4s       <3s       30K concurrent
ERS              <3s        <4s       <3s       50K concurrent
EDS·extra        <3s        <4s       <3s       100K concurrent
CMS              <3s        <4s       <3s       20K concurrent
WMS·waste        <2s        <3s       <2.5s     50K concurrent
WES              <2s        <3s       <2.5s     100K concurrent
PWS              <2s        <3s       <2s       50K concurrent

FCP = First Contentful Paint
TTI = Time to Interactive
LCP = Largest Contentful Paint
```

### API Performance Targets

```
ENDPOINT                          P50      P95      P99
─────────────────────────────────────────────────────
GET listings (paginated)         50ms     200ms    500ms
POST order                       100ms    300ms    600ms
GET order detail                 80ms     200ms    400ms
GET dashboard                    150ms    400ms    800ms
POST payment                     200ms    500ms    1000ms
GET search results               100ms    300ms    700ms
AI chat (streaming start)        500ms    1500ms   3000ms
GET user profile                 50ms     150ms    300ms

DATABASE QUERIES:
- Simple lookup: <10ms
- Indexed search: <50ms
- Complex aggregation: <500ms
- Full-text search: <200ms
```

### Database Scaling Strategy

```
Year 1 (PK only · 100K users):
- MongoDB M30 (single replica)
- PostgreSQL DB-S-2 (2 vCPU · 4GB)
- Redis 1GB
- No sharding yet

Year 2 (1M users · PK + UAE):
- MongoDB M50 (replica set)
- PostgreSQL DB-S-4
- Redis 4GB cluster
- Read replicas

Year 3 (10M users · 5 countries):
- MongoDB M100 (sharded · multi-region)
- PostgreSQL multi-region replicas
- Redis cluster 16GB
- CDN aggressive caching

Year 5+ (100M users · IPO):
- Multi-region active-active
- DB-AS-A-SERVICE specialists
- Custom hot-cold archival
- 99.99% SLA
```

---

## 📋 Section 5 · API Design Principles

### REST + OpenAPI (per Decision #6)

```
URL CONVENTIONS:
- /api/{industry}/{resource}        ← industry-specific
- /api/users/...                    ← shared core
- /api/wallet/...                   ← shared core
- /api/auth/...                     ← shared core

VERSIONING:
- /api/v1/...                       ← URL-based (chosen)
- Header Accept: application/vnd.ehb.v1+json (alternative for breaking changes)
- Deprecation: 18-month support after replacement

RESPONSE FORMAT:
- Success: { data, metadata, links }
- Error: { error: { code, message, requestId, details } }
- Pagination: { data, pagination: { page, limit, total, links } }

AUTHENTICATION:
- Bearer JWT (15-min access · 7-day refresh)
- API key for B2B + service-to-service
- Rate limiting: 1000 req/min (general) · 100 req/min (auth)

HTTP STATUS CODES:
- 200: Success
- 201: Created
- 204: No content (delete)
- 400: Bad request (validation)
- 401: Unauthorized (no/invalid token)
- 403: Forbidden (no permission · STL gate)
- 404: Not found
- 409: Conflict (already exists · etc.)
- 422: Unprocessable (business rule violation)
- 429: Rate limited
- 500: Server error
- 503: Service unavailable (maintenance)

IDEMPOTENCY:
- Required for: POST /orders · POST /payments
- Header: Idempotency-Key
- Cache result for 24 hours
```

### OpenAPI Spec Standards

```yaml
# Every endpoint must have:
- summary (1-line)
- description (multi-line · use case)
- operationId (kebab-case unique)
- tags (industry · resource)
- security (auth requirements)
- requestBody (with schema)
- responses (200/201 · error codes)
- examples (request + response)

# Reuse via $ref:
- /components/schemas/User
- /components/schemas/Order
- /components/parameters/PaginationLimit
- /components/responses/BadRequest
- /components/responses/Unauthorized
- /components/securitySchemes/BearerAuth
```

---

## 📋 Section 6 · Database Schema Principles

### Shared Core Tables (per Decision #4)

```javascript
// Users (cross-industry)
const UserSchema = {
  _id: ObjectId,
  cnic: String (encrypted),  // Pakistani CNIC
  email: String (lowercase),
  phone: String (E.164 format),  // +923XXXXXXXXX
  name: { first: String, last: String },
  language: String,  // 'ur', 'en', 'pa', etc.
  country: String,  // 'PK', 'AE', 'UK', etc.
  city: String,
  area: String,
  dateOfBirth: Date,
  gender: String,
  
  // Verification
  kyc: {
    status: String,  // 'pending', 'verified', 'rejected'
    tier: Number,  // 0-4
    verifiedAt: Date,
    documents: [...]
  },
  
  // Trust
  stl: {
    level: Number,  // 1-10
    score: Number,  // 0-100
    components: { pss, crb, dmo },
    lastUpdated: Date
  },
  
  // Preferences
  preferences: {
    halalMode: Boolean,
    notifications: { push, email, sms, whatsapp },
    primaryWalletCurrency: String,
    timezone: String
  },
  
  // Roles
  roles: [String],  // 'customer', 'provider', 'admin'
  
  // Family
  familyMembers: [{ userId: ObjectId, relationship: String }],
  primaryFamilyMember: ObjectId,
  
  // Diaspora
  isDiaspora: Boolean,
  diasporaCountry: String,
  pkFamilyConnections: [ObjectId],
  
  // Status
  status: String,  // 'active', 'suspended', 'deleted'
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date
};

// Wallets (cross-industry)
const WalletSchema = {
  _id: ObjectId,
  userId: ObjectId,
  type: String,  // 'main', 'affiliate'
  balances: [
    {
      currency: String,  // 'PKR', 'AED', etc.
      amount: Number,
      lockedAmount: Number,  // In escrow
      availableAmount: Number
    }
  ],
  createdAt: Date,
  updatedAt: Date
};

// Transactions (PostgreSQL for ACID)
CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  wallet_id UUID,
  type VARCHAR(50),  -- 'deposit', 'withdrawal', 'transfer', 'commission'
  industry VARCHAR(50),
  reference_id VARCHAR(100),
  amount DECIMAL(20, 2),
  currency VARCHAR(3),
  status VARCHAR(50),
  description TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);
```

### Industry Extension Tables

```javascript
// Each industry has its own:
// - {Industry}Provider (restaurant, agent, etc.)
// - {Industry}Listing (menu item, property, etc.)
// - {Industry}Transaction (industry-specific)
// - {Industry}Review

// Shared indexes:
// - userId (for personal data lookups)
// - status (for filtering)
// - location (for proximity searches)
// - createdAt (for time-series)

// Industry-specific indexes:
// - FBS: location, isHalal, rating, deliveryRadius
// - RES: city, society, priceRange, propertyType
// - BCS: serviceCategory, isWomenOnly, rating
// - CNS: city, projectType, budget
// - ATS: make, model, year, priceRange
```

### Data Patterns

```
PATTERN 1: Embed vs Reference
- Embed if: Always queried together · small size · doesn't grow unbounded
- Reference if: Independent queries · large data · grows over time
- Hybrid: Embed minimal info (id + name + image) + reference for full

PATTERN 2: Geospatial
- All industries with location: GeoJSON Point
- Index: 2dsphere
- Query: $near, $geoWithin

PATTERN 3: Time-series
- Audit logs · activity logs · analytics
- Separate collection per quarter
- Auto-archive after 90 days

PATTERN 4: Soft delete
- All records: status field instead of hard delete
- Periodic archival (1-year retention default)
- GDPR/Privacy: hard delete on user request
```

---

## 📋 Section 7 · AI Model Selection per Industry

### Master AI Strategy

```
PRIMARY MODELS:
- GPT-4o-mini ($0.15/$0.60 per 1M tokens) · DEFAULT for most queries
- GPT-4o ($2.50/$10) · Complex reasoning · multimodal
- Claude 3.5 Sonnet ($3/$15) · Sensitive religious/legal content
- Claude 3.5 Haiku ($0.25/$1.25) · Fast/cheap alternative

EMBEDDINGS:
- text-embedding-3-small ($0.020 per 1M) · cost-effective

WHY MULTI-MODEL:
- Cost optimization (cheap model for simple)
- Specialized strengths (Claude for nuanced)
- Fallback for outages
- A/B testing
```

### Per-Industry Model Choice

```
FBS Restaurant (AGT_FOOD_RECO):
- Intent + recommendation: GPT-4o-mini ($0.15/$0.60)
- Voice transcription: Whisper API
- Diet planning: GPT-4o-mini
- Catering planning: GPT-4o (complex multi-day)
- Avg cost per query: ~$0.001

RES Real Estate (AGT_PROPERTY_MATCH):
- Search refinement: GPT-4o-mini
- Property analysis: GPT-4o (complex valuation)
- 3D walkthrough: Third-party + GPT-4o
- Voice: Whisper API
- Avg cost per query: ~$0.003

BCS Beauty (AGT_BEAUTY_MATCH):
- Style suggestions: GPT-4o-mini
- Halal verification: Claude (sensitive)
- Photo analysis: GPT-4o (multimodal)
- Avg cost per query: ~$0.002

CNS Construction (AGT_CONSTRUCT_PLAN):
- Cost estimation: GPT-4o (complex math)
- Contractor matching: GPT-4o-mini
- Plan analysis: GPT-4o (technical drawings)
- Avg cost per query: ~$0.008

ATS Auto Trade (AGT_AUTO_MATCH):
- Price prediction: GPT-4o (custom prompting)
- Photo analysis: GPT-4o (multimodal)
- Inspection prep: GPT-4o-mini
- Avg cost per query: ~$0.005

WMS·health (sensitive · medical):
- All queries: Claude 3.5 Sonnet (safety + nuance)
- Avg cost per query: ~$0.015

FIN Financial (sensitive · halal):
- Halal advice: Claude 3.5 Sonnet
- General queries: GPT-4o-mini
- Avg cost per query: ~$0.01

EFS Entertainment (content + religious):
- Religious content: Claude 3.5 Sonnet (sectarian sensitivity)
- General content: GPT-4o-mini
- Avg cost per query: ~$0.005

EDS·extra Education:
- Tutoring: GPT-4o-mini (fast · cheap)
- IELTS prep: GPT-4o-mini
- CSS prep: GPT-4o (complex)
- Avg cost per query: ~$0.003

OLS·law:
- Legal queries: Claude 3.5 Sonnet (nuance + accuracy)
- Doc generation: GPT-4o
- Avg cost per query: ~$0.02
```

### AI Cost Optimization

```
PROMPT CACHING (Redis):
- Cache identical prompts: 1-hour TTL
- Cache responses: 5-minute TTL (for non-personal)
- Cost savings: 30-50% for repeat queries

BATCHING:
- Batch similar queries (e.g., 5 sellers' fraud check)
- Use OpenAI batch API for 50% discount on non-urgent

CONTEXT MANAGEMENT:
- Keep conversation history < 4,000 tokens
- Summarize older context
- Use embeddings for retrieval instead of long context

MONITORING:
- Per-service daily budget alerts
- Per-user rate limits (prevent abuse)
- Anomaly detection (sudden cost spikes)

YEAR 1 TARGET COSTS:
- AI total: $500/month cap (per founder · Doc #52)
- Per user: ~$0.005-0.05/month
- Per transaction: ~$0.001-0.01
```

---

## 📋 Section 8 · Testing Strategy

### Testing Pyramid

```
                /─────\
               /  E2E  \           5%   · Playwright
              /─────────\
             / Integration \       20%  · Supertest + Vitest
            /───────────────\
           /     Unit         \   70%  · Vitest
          /───────────────────\
         /   Static Analysis    \ 100% · TypeScript + ESLint
        /───────────────────────\

E2E (5%):
- Critical user journeys per industry
- Sign-up to first transaction
- Payment flow
- Multi-industry cross-flow

Integration (20%):
- API endpoints (request/response)
- Database operations
- Cache layer
- Queue processing
- Third-party integrations (KYC · payment · etc.)

Unit (70%):
- All business logic
- All utility functions
- All validators
- All services

Static (100%):
- TypeScript strict mode
- ESLint rules
- Prettier formatting
- Module boundary rule (per Decision #2)
- Pre-commit hooks
```

### STL Gold-Master Tests (per CLAUDE.md)

```
58 gold-master tests · NEVER MODIFY
- stl-formula.test.ts
- stl-min-chain.test.ts
- stl-source-caps.test.ts

When changing stlService.js:
1. All 58 tests must pass
2. New tests added (not replace)
3. Manual review required
4. CI block on regression
```

### Test Coverage Targets

```
GLOBAL: 80%+ overall coverage
CRITICAL PATHS: 95%+ coverage
- STL calculations
- Wallet transactions
- Authentication
- Payment processing
- KYC verification

PER-MODULE:
- Core services: 90%
- Pillar services (PSS · CRB · DMO · JPS · Wallet · STL): 95%
- Industry plugins: 80%
- UI components: 70%
- E2E: 60% of user journeys
```

### Test Environments

```
Development:    Local · individual dev
CI/CD:          GitHub Actions (per PR)
Staging:        DigitalOcean droplets · production-like data
Production:     DigitalOcean cluster · real data

Per environment:
- Dev: SQLite + Redis local
- CI: Docker containers · test data
- Staging: Real services · staging API keys
- Production: Real services · production API keys
```

---

## 📋 Section 9 · Monitoring + Observability

### Metrics (Prometheus)

```yaml
# Standard metrics
- http_request_duration_seconds (histogram)
- http_request_total (counter)
- http_requests_in_flight (gauge)
- db_query_duration_seconds (histogram)
- queue_size (gauge)
- queue_processing_duration (histogram)
- error_rate (counter)

# Industry-specific
- fbs_orders_placed_total
- fbs_orders_delivered_total
- res_listings_active
- bcs_bookings_total
- cns_projects_active
- ats_inspections_completed
- crb_exams_taken
- dmo_disputes_open

# AI-specific
- ai_requests_total{model=, service=}
- ai_response_time_seconds
- ai_cost_dollars{model=, service=}
- ai_cache_hit_rate

# Business KPIs
- mrr_dollars (Monthly Recurring Revenue)
- arr_dollars (Annual Recurring Revenue)
- active_users_total
- new_signups_total
- transaction_volume_dollars
- stl_distribution{level=}
```

### Logging (Pino)

```
LEVELS:
- ERROR: Real issues (payment failed · KYC rejected · etc.)
- WARN: Potential issues (slow queries · cache miss · etc.)
- INFO: Important events (orders · transactions · signups)
- DEBUG: Detailed flow (off in production)

STRUCTURE:
{
  level: 'info',
  timestamp: '2026-05-10T10:30:00.000Z',
  service: 'fbs',
  operation: 'createOrder',
  userId: '...',
  orderId: '...',
  metadata: { ... },
  requestId: '...'
}

CORRELATION:
- requestId in every log
- traceId for distributed traces
- userId for user-specific debugging

LOG SHIPMENTS:
- Pino → stdout
- Filebeat → Loki (Grafana stack)
- Retention: 30 days hot · 1 year cold
```

### Alerts (Prometheus Alertmanager)

```yaml
# Critical alerts (P0 · pager)
- ApiDown: 5 min downtime
- DatabaseDown: 1 min downtime
- PaymentFailure: >5% in 5 min
- StlServiceDown: 30 sec downtime

# High alerts (P1 · email + WhatsApp)
- HighErrorRate: >2% errors for 10 min
- SlowQuery: P95 > 500ms for 10 min
- HighAiCost: >$50/hour
- HighRequestLatency: P95 > 1s for 10 min

# Medium alerts (P2 · email)
- LowDiskSpace: >80% disk
- HighMemoryUsage: >80% memory
- HighQueueDepth: >1000 messages
- LowCacheHitRate: <70% for 30 min

# Routing:
- P0: Pager + SMS + WhatsApp to on-call
- P1: Email + WhatsApp to on-call + manager
- P2: Email to team
- P3: Dashboard only
```

### Dashboards (Grafana)

```
OPERATIONAL:
- Request rate · error rate · latency
- Database performance
- Cache hit rate
- Queue depths
- Active users (real-time)

BUSINESS:
- Industry KPIs (per industry)
- Revenue (per industry · per country)
- New signups (daily · weekly)
- Conversion rates
- Customer support tickets

AI:
- Per-model usage
- Per-service cost
- Cache hit rate
- Response time per industry
- Anomaly detection

COMPLIANCE:
- KYC verification rate
- POSH committee status
- Halal compliance score
- Sharia advisory rulings
```

---

## 📋 Section 10 · Security + Compliance Tech

### Authentication + Authorization

```
JWT TOKENS:
- Access: 15 minutes
- Refresh: 7 days
- Algorithm: RS256 (asymmetric)
- Secret rotation: 90 days
- Revocation: Redis blacklist (logout · suspicious)

2FA:
- TOTP (Google Authenticator · Authy)
- SMS backup
- Backup codes
- Required for: STL L5+ · admins · sensitive operations

PERMISSIONS:
- RBAC (Role-Based Access Control)
- Industry-specific permissions
- Resource-level (own resources only)
- Audit log all permission checks

API KEYS:
- Per-organization
- Rotation: 365 days
- Scopes (read · write · admin)
- IP whitelisting
- Rate limiting per key
```

### Data Protection

```
ENCRYPTION AT REST:
- All databases (MongoDB · PostgreSQL · Redis)
- File storage (DigitalOcean Spaces)
- Backups
- Algorithm: AES-256

ENCRYPTION IN TRANSIT:
- HTTPS only (HSTS preload)
- TLS 1.3+
- Certificate pinning (mobile apps)
- mTLS for service-to-service (Phase 2)

PII PROTECTION:
- CNIC encrypted separately
- Field-level encryption for sensitive
- PII in audit logs masked
- Right to erasure: 30-day SLA
- Right to download: ZIP export

SECRETS MANAGEMENT:
- DigitalOcean Vault (or HashiCorp Vault Phase 2)
- No secrets in code · .env files
- Per-environment secrets
- Audit log access
```

### Compliance Tech

```
NADRA INTEGRATION:
- API: NADRA web services
- Caching: 7 days (avoid repeated checks)
- Fallback: Manual verification queue
- Auto-blocklist if revoked

SBP COMPLIANCE:
- AML/CFT screening (real-time)
- OFAC sanctions (real-time)
- FATF Travel Rule (>$1000)
- Currency conversion: SBP-published rates + 1%

SHARIA COMPLIANCE:
- Halal product filter (per category)
- Sharia ruling cache
- Religious content scholar approval

DATA PRIVACY:
- Pakistan Data Privacy Bill 2023
- UAE Decree-Law 45
- UK GDPR
- USA CCPA + state laws
- Consent management
- Cross-border data rules
```

### Anti-Fraud

```
DETECTION:
- Behavioral anomaly (sudden activity spike · unusual pattern)
- Geolocation anomaly (login from different country)
- Device fingerprinting
- Velocity checks (50 actions/24h)
- Self-purchase detection (Affiliate)
- Cross-referral pattern detection

ENFORCEMENT:
- Auto-flag suspicious accounts
- 24-hour cooling-off for new whitelist addresses
- Manual review queue
- Permanent ban for fraud
- Reverse transactions if proven fraud

ALERTS:
- Suspicious activity > threshold
- Multiple failed attempts
- Cross-account patterns
- Sudden balance changes
```

---

## 📋 Section 11 · Development Workflow

### Sprint Workflow (per Doc #51)

```
SPRINT START (Monday):
1. Sprint goal defined (1 sentence)
2. Backlog refined (12 hrs effort total)
3. Stories assigned to devs
4. Standup (15 min)

DAILY (Tue-Thu):
1. Standup 9:30 AM (15 min)
   - Yesterday: ___
   - Today: ___
   - Blocker: ___
2. Coding · PRs
3. Code review (peer)
4. End-of-day commits

SPRINT REVIEW (Friday):
1. Demo working software
2. Retrospective (15 min)
3. Backlog update
4. Founder + advisor update (WhatsApp)

CONTINUOUS:
- PRs reviewed within 4 hours
- All PRs require 1 approval + green CI
- Module Boundary ESLint (per Decision #2)
- Code coverage required (no decrease)
```

### Branch Strategy

```
GITHUB FLOW:
main          ← production
└─ dev        ← development integration
   └─ feature/* ← feature branches
   └─ fix/*     ← bug fixes
   └─ hotfix/*  ← production hotfixes (merged to main directly)

PROTECTED BRANCHES:
- main: Require 1 approval + green CI · admin override
- dev: Require 1 approval + green CI

NAMING:
- feature/fbs-customer-search
- feature/res-property-listing
- fix/payment-webhook-timeout
- hotfix/auth-token-leak

COMMITS:
- Format: feat(module): summary
- Modules: stl, dmo, pss, crb, jps, wallet, franchise, ai, web, api, infra, docs
- Body: Why, what, how, test
```

### Code Review Checklist (per Doc #23)

```
[ ] Compiles · all tests pass
[ ] Module boundaries respected
[ ] No console.log in production code
[ ] No hardcoded secrets
[ ] Error handling present
[ ] Edge cases handled
[ ] Performance acceptable
[ ] Security reviewed
[ ] Halal/cultural sensitivity
[ ] Multi-language considered (if UI)
[ ] Documentation updated
[ ] Tests added
[ ] Approver(s) confirmed
```

---

## 📋 Section 12 · Deployment Operations

### Environments

```
LOCAL DEV:
- Docker Compose: api · web · ai · mongodb · redis · postgresql
- Hot reload
- Mock external APIs
- Pre-seeded data

STAGING:
- 1 DigitalOcean droplet (4GB · 2 vCPU)
- Production-like config
- Real services (test mode)
- Auto-deploy on dev branch merge

PRODUCTION:
- Multiple droplets (2-3 initially)
- Load balancer
- Production services
- Manual approval for deploy

YEAR 2+:
- Kubernetes cluster
- Multi-region
- Auto-scaling
- Blue-green deployments
```

### Deployment Process

```
CONTINUOUS DEPLOYMENT:
1. Merge to dev branch
2. CI runs (lint · type · test · build)
3. Auto-deploy to staging
4. Smoke tests
5. Manual approval (founder/CTO)
6. Deploy to production
7. Health checks
8. Notify team (WhatsApp + email)

ROLLBACK:
- 1-click revert in CI
- Automatic if health checks fail
- Database migrations: forward-compatible
- Cache invalidation
```

---

## 📋 Section 13 · Cost Management

### Year 1 Tech Cost Budget

```
INFRASTRUCTURE (Year 1):
- DigitalOcean: $200/month (development) → $1,500/month (production)
- MongoDB Atlas: $200/month → $800/month
- Redis: $100/month → $300/month
- DigitalOcean Spaces: $50/month
- Cloudflare: Free tier
- SSL: Let's Encrypt (free)
- Monitoring: Free tiers
Subtotal Year 1: $1,000-3,000/month = $12K-36K/year ≈ ₨30-100 lakh

API + EXTERNAL SERVICES (Year 1):
- OpenAI: $500/month cap
- Anthropic: $300/month
- Twilio (SMS): $200/month
- SendGrid (email): $100/month
- Sentry: Free → $100/month
- Plausible Analytics: $20/month
Subtotal Year 1: $1,500-2,000/month = $18-24K/year ≈ ₨50-70 lakh

YEAR 1 TECH BUDGET: ~₨1.5 cr total
- 65% infrastructure
- 35% external APIs
```

### Cost Scaling (Year 5)

```
INFRASTRUCTURE (Year 5):
- Kubernetes cluster: $15-30K/month
- MongoDB Atlas (sharded): $10-20K/month
- Postgres multi-region: $5-10K/month
- Redis cluster: $2-5K/month
- Storage + CDN: $5-10K/month
Subtotal Year 5: $37-75K/month = ₨1.5-3 cr/month

API + EXTERNAL (Year 5):
- OpenAI: $5-10K/month
- Anthropic: $3-5K/month
- SMS at scale: $5-10K/month
Subtotal Year 5: $13-25K/month = ₨50L-1cr/month

YEAR 5 TECH BUDGET: ~₨25-50 cr/year
```

---

## ✅ Doc #84 · Final Status

```
Type:           Tech Operational Specifics · Dev Team Bible
Status:         ✅ LOCKED v1.0
Sections:       13 complete

Coverage:
✅ Master Tech Stack (frontend · backend · AI · DB · infra)
✅ Library Selection (specific packages + versions)
✅ Mobile vs Web Strategy per industry
✅ Performance Benchmarks (FCP · TTI · LCP · API · DB)
✅ API Design Principles (REST · OpenAPI · standards)
✅ Database Schema Principles (core · industry-specific)
✅ AI Model Selection per Industry (cost-optimized)
✅ Testing Strategy (pyramid · coverage · environments)
✅ Monitoring + Observability (Prometheus · Grafana · alerts)
✅ Security + Compliance Tech (auth · encryption · anti-fraud)
✅ Development Workflow (Sprint · branching · code review)
✅ Deployment Operations (environments · process · rollback)
✅ Cost Management (Year 1: ₨1.5 cr · Year 5: ₨25-50 cr)

Dev team can now:
- Make all tech decisions per industry
- Choose libraries with rationale
- Build performance + security in
- Run AI cost-effectively
- Test + deploy confidently
- Scale infrastructure properly
```

---

*EHB · Doc #84 · Tech Operational Specifics · v1.0 · 2026-05-10 · Claude*
*Work Package 2 of 9 · autonomous execution*
*Pair-with: Doc #47 Architecture · Doc #83 PRDs · Doc #50 Implementation Roadmap*
