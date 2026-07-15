# 🔍 EHB AI · Code Review Checklist V1

> **Status:** 🔴 LOCKED v1.0 · 2026-05-09
> **Use:** Senior dev / founder reviewing every PR · also self-checklist for dev before opening PR
> **Time:** 15-30 min per PR · don't skip
> **Companion:** Sprint S0 tickets · Standup templates · Brand guidelines

---

## How to use this checklist

### As a reviewer (senior dev / founder)
1. Pull the branch locally · `git checkout pr-branch`
2. Run code · verify it works
3. Walk through this checklist top-to-bottom
4. Comment specific issues inline on PR
5. Approve · request changes · or block

### As a dev opening a PR
1. Self-check this list BEFORE requesting review
2. Mark "✅ Self-checked: [date]" in PR description
3. Saves reviewer time · catches your own mistakes
4. Becomes habit · code quality compounds

**The 80/20 rule:** Most issues caught by Sections 1-4. Sections 5-10 are
polish · only block on critical issues.

---

## 1 · Scope + architecture (BLOCKING)

### 1.1 · Does this PR match a ticket?

- [ ] PR description references ticket number (e.g., S0-006)
- [ ] Scope matches ticket acceptance criteria
- [ ] No "while I was here" tangential changes
- [ ] If scope expanded · ticket updated · founder approved

**Block if:** PR has 5+ unrelated changes · breaks a single-purpose principle.

### 1.2 · Architecture compliance

Per `CLAUDE.md` + `_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md`:

- [ ] No new `services/` folder created without architecture review
- [ ] STL math protected · `services/api/src/services/stlService.js` UNTOUCHED
- [ ] Universal 50/20/10/10/10 split logic intact
- [ ] PSS/CRB/DMO/JPS pillars not bypassed
- [ ] AI authority levels respected (A4 BLOCKED for AI)

**Block if:** Any of the 56 canonicals violated · senior advisor consult.

### 1.3 · Naming conventions (per CLAUDE.md)

- [ ] SQL → STL renames applied (except in MySQL/PostgreSQL strings)
- [ ] EDR → CRB renames applied
- [ ] Lowercase filenames (`card.tsx` · not `Card.tsx`)
- [ ] Module names match enum: `stl · dmo · pss · crb · jps · wallet · franchise · ai · web · api · infra · docs`

---

## 2 · Code quality (BLOCKING)

### 2.1 · TypeScript

- [ ] No `any` types unless justified with comment
- [ ] All function params + returns typed
- [ ] Strict null checks honored (`?.` and `??` used appropriately)
- [ ] Discriminated unions for state where applicable
- [ ] `as` type assertions only when truly needed

**Block if:** New `any` introduced without `// any: <reason>` comment.

### 2.2 · React (apps/web/)

- [ ] No `useEffect` without proper deps array
- [ ] Cleanup functions in `useEffect` for subscriptions/streams
- [ ] No `localStorage` / `sessionStorage` in components (per CLAUDE.md)
- [ ] AbortController for in-flight fetches on unmount
- [ ] Proper key prop on lists (not array index unless static)
- [ ] Forms have `onSubmit` handler · not just buttons

**Block if:** `localStorage` used · violates rule.

### 2.3 · Express (services/api/)

- [ ] All routes have try/catch
- [ ] 200/201 returned even on Mongo failure (UI never breaks)
- [ ] Mongoose errors logged but not propagated as 500
- [ ] Rate limiting applied to auth endpoints
- [ ] Input validation (Joi · Zod · or manual)

### 2.4 · AI service (services/ai-core/)

- [ ] Sensitive subject auto-route check FIRST in handler
- [ ] Cost tracking per request (model · tokens · $)
- [ ] Streaming uses correct event names (meta · token · chips · done)
- [ ] AbortController on stream · cleans up on disconnect

---

## 3 · Security (BLOCKING)

### 3.1 · Secrets

- [ ] No `.env` committed
- [ ] No API keys / passwords in code
- [ ] No comments containing `// TODO: hardcode for now`
- [ ] All secrets via `process.env.X` with fallback to throw

**Block always:** Any leaked secret · revoke immediately + force push.

### 3.2 · Auth

- [ ] Auth middleware on all `POST/PUT/DELETE` endpoints (where applicable)
- [ ] User can only access their own data (userId scoping)
- [ ] No SQL/NoSQL injection (Mongoose params, parameterized queries)
- [ ] CORS configured (no wildcard `*` on api/ai)

### 3.3 · Input validation

- [ ] All user inputs validated server-side (don't trust client)
- [ ] String lengths capped (prevent DoS via huge payloads)
- [ ] File uploads · size + MIME type checked
- [ ] Phone numbers · format validated
- [ ] Email · format validated

### 3.4 · PII handling

- [ ] No phone/email/name in logs (mask: `03**-***-1234`)
- [ ] No PII sent to OpenAI (only text content)
- [ ] No PII in URL params (use POST body)
- [ ] Audit logs use SHA256 hashes for user identity

---

## 4 · Performance

### 4.1 · Database

- [ ] No N+1 queries (use `populate` · `aggregate` · or denormalize)
- [ ] Indexes match query patterns
- [ ] Pagination on lists (no `find({})` without limit)
- [ ] Slow query (>100ms) logged for review

### 4.2 · API latency

- [ ] No synchronous operations blocking event loop
- [ ] External API calls have timeouts (5s default)
- [ ] Cache hot reads in Redis (1-hour TTL on common queries)
- [ ] Heavy operations moved to background worker (BullMQ)

### 4.3 · Frontend bundle

- [ ] No giant 3rd-party libs added without team discussion
- [ ] Bundle size impact noted in PR (if >50KB)
- [ ] Code splitting on heavy routes (`dynamic()`)
- [ ] Images optimized (next/image used)

### 4.4 · AI cost

- [ ] gpt-4o-mini default · gpt-4o only when needed · gpt-4 only sensitive
- [ ] Streaming for any response >100 tokens (UX)
- [ ] Cost logged per request · trends auditable
- [ ] No N+1 LLM calls in a single user action

---

## 5 · Testing

### 5.1 · Unit tests

- [ ] New functions have corresponding tests
- [ ] Tests cover happy path + 2-3 edge cases
- [ ] Test names describe behavior (`should_route_sensitive_to_human`)
- [ ] No flaky tests (deterministic · no `Math.random()` without seed)
- [ ] No skipped tests (`it.skip`) without ticket reference

### 5.2 · STL gold-master (PROTECTED · 58 tests)

- [ ] If `stlService.js` modified · ALL 58 tests still pass
- [ ] If formula adjusted · 58 tests regenerated AND senior advisor approved
- [ ] No bypassing the MIN-chain rule

**Block if:** STL test count drops · ANY math change without senior approval.

### 5.3 · Integration tests

- [ ] Critical flows have E2E tests (signup · learn · quiz)
- [ ] Smoke test catches new route on every PR
- [ ] Auth tests cover OTP send + verify

### 5.4 · Test coverage

- [ ] PR doesn't drop overall coverage by >2%
- [ ] New critical-path code has >80% coverage
- [ ] Existing tests not deleted without senior approval

---

## 6 · UX + accessibility

### 6.1 · Visual quality

- [ ] Matches design (deck · 1-pager · brand guidelines)
- [ ] No new fonts (Calibri only · per `17-BRAND-GUIDELINES.md`)
- [ ] No off-palette colors (purple #7B6EF6 · emerald #2BBFA0 · etc.)
- [ ] Spacing uses brand scale (4 · 8 · 12 · 16 · 24 · 40 · 60pt)
- [ ] Sharp rectangles for cards with accent strips (not rounded)

### 6.2 · Accessibility (per WCAG 2.1 AA)

- [ ] Skip-to-main link on every page
- [ ] All buttons have `aria-label` if icon-only
- [ ] All form inputs have `<label>` association
- [ ] Color contrast ≥4.5:1 for text
- [ ] Keyboard nav: tab through · escape closes modals
- [ ] `role="status"` on AI streaming areas
- [ ] `aria-live="polite"` on dynamic content
- [ ] Touch targets ≥44×44px

**Block if:** Skip link missing · contrast fails · keyboard trap.

### 6.3 · Mobile responsive

- [ ] Layout works at 320px width (smallest)
- [ ] Layout works at 768px (tablet)
- [ ] Layout works at 1280px (desktop)
- [ ] Bottom sheet drawer on mobile · floating button conditional
- [ ] No horizontal scroll except intentional

### 6.4 · Loading + error states

- [ ] Loading spinner / skeleton on async operations
- [ ] Error boundary on React tree (graceful degradation)
- [ ] User-facing error messages in Roman Urdu (per voice rules)
- [ ] Empty states designed (no "0 results" plain text)

---

## 7 · Documentation

### 7.1 · Code-level

- [ ] Public functions have JSDoc comments
- [ ] Complex logic has inline `// why` not `// what` comments
- [ ] Magic numbers extracted to named constants
- [ ] TODOs include ticket reference (`// TODO(S0-005): ...`)

### 7.2 · Canonical doc updates

- [ ] If UI changed · `_master-3/15-ui-system/` updated
- [ ] If API changed · `_master-3/03-EHB-AI-INTEGRATION-MASTER-PLAN.md` updated
- [ ] If new pattern · `CLAUDE.md` updated
- [ ] If brand violated · founder approved (or reverted)

**Per CLAUDE.md:** "On ANY UI/UX change always update relevant canonical file in
the same task. No code without doc."

### 7.3 · README + setup

- [ ] If new env var needed · `.env.example` updated
- [ ] If new service · README install steps updated
- [ ] If new dependency · `package.json` reviewed for license

### 7.4 · Changelog

- [ ] CHANGELOG.md entry for user-facing changes
- [ ] Migration notes if breaking change
- [ ] Reference to ticket # in entry

---

## 8 · Logging + observability

### 8.1 · Logs

- [ ] Critical paths logged at INFO (signup · purchase · AI call)
- [ ] Errors logged at ERROR with context
- [ ] No `console.log` in production code (use logger)
- [ ] PII redacted (mask phone · email)
- [ ] trace_id propagated across services

### 8.2 · Metrics

- [ ] New endpoint emits latency + count metrics
- [ ] Custom business metrics if relevant (signup_count · ai_cost)
- [ ] Dashboards updated (Grafana panel) if metric significant

### 8.3 · Alerts

- [ ] If new failure mode · alert rule added (per `21-SELF-HEALING-INFRA-SPEC.md`)
- [ ] Alert tier appropriate (per Section 3 of self-healing spec)

---

## 9 · Git hygiene

### 9.1 · Commits

- [ ] Commit messages follow format: `feat(module): summary`
- [ ] Module names valid (per CLAUDE.md): `stl · dmo · pss · crb · jps · wallet · franchise · ai · web · api · infra · docs`
- [ ] Each commit independently working (CI green at each)
- [ ] No `WIP` · `fixup` · `merge` commits in final history

### 9.2 · Branch + PR

- [ ] Branch name: `<type>/<ticket>-<short>` (e.g., `feat/s0-006-openai-integration`)
- [ ] PR title matches ticket title
- [ ] PR description has: what + why + screenshots (UI changes) + test plan
- [ ] Linked to ticket
- [ ] Squashed if >5 commits (or rebased clean)

### 9.3 · Reviews

- [ ] At least 1 reviewer approved (senior dev or founder)
- [ ] Reviewer different from author
- [ ] All review comments addressed (or marked resolved with reason)
- [ ] No "merge before review" (CI catches gross errors but not subtle)

---

## 10 · Final checks before merge

### 10.1 · CI status

- [ ] All checks green
- [ ] Build passes
- [ ] Tests pass (58 STL gold-master + others)
- [ ] Lint passes
- [ ] Bundle size budget respected (per S0-023)

### 10.2 · Manual verification

- [ ] Reviewer pulled + ran locally
- [ ] Tested happy path
- [ ] Tested 1 error path
- [ ] Verified mobile at 320px (if UI change)

### 10.3 · Production readiness

- [ ] Migration scripts (if DB changes) tested
- [ ] Feature flags used for risky changes
- [ ] Rollback plan documented (if non-trivial)

### 10.4 · Communication

- [ ] Reviewer comments responded to
- [ ] PR description has test plan
- [ ] Slack/WhatsApp notified if breaking change
- [ ] Affected docs updated · linked in PR

---

## 11 · Common patterns to flag

These come up repeatedly · auto-flag them:

### 11.1 · Anti-patterns

```ts
❌ Creating 5+ useEffect for unrelated logic in single component
✅ Custom hook · or split component

❌ Inline arrow function in render (causes re-renders)
✅ useCallback or class method

❌ Trying to "fix the architecture" while doing feature work
✅ Open separate PR · architecture review

❌ Adding npm dependency for trivial helper
✅ Write 5-line utility function

❌ Long-running for-loop blocking event loop
✅ Use stream · chunked processing · or worker

❌ Catch-all `try { } catch (err) {}` swallowing errors
✅ Specific catch · log · re-throw or graceful degrade
```

### 11.2 · Performance smells

```ts
❌ `await` inside `.map()` (sequential when should be parallel)
✅ `Promise.all(arr.map(async ...))`

❌ Fetching whole user object for one field
✅ Mongo projection: `find().select('name')`

❌ Loading all routes · zero code splitting
✅ `dynamic(() => import('./Heavy'))`

❌ Re-fetching data already in Redis cache
✅ Check cache first · then DB
```

### 11.3 · Security smells

```ts
❌ User-supplied URL passed to fetch directly (SSRF)
✅ Allowlist of domains

❌ Admin check via path (`/admin/foo`)
✅ Role check in middleware on every request

❌ Raw HTML render of user input (XSS)
✅ React auto-escapes · use {} not dangerouslySetInnerHTML

❌ Trusting `req.user` from JWT without re-fetching
✅ For sensitive actions · re-fetch from DB
```

---

## 12 · When to BLOCK vs request changes

### BLOCK (hard stop)

- Security vulnerability
- STL math change without approval
- New `localStorage` usage
- Skip link / contrast fail (WCAG)
- 58 STL tests dropped
- API key in code
- Architecture violation (canonical breach)

### REQUEST CHANGES (fix before merge)

- TypeScript `any` without comment
- Missing tests
- Console.log in production code
- Hardcoded magic numbers
- Missing canonical doc update
- Bundle size budget exceeded

### COMMENT (advisory · author decides)

- Stylistic preference
- Naming improvement suggestion
- Possible future refactor
- Dependency upgrade idea

---

## 13 · Reviewer time budget

| PR size | Files | Review time |
|---------|-------|-------------|
| XS | 1-3 files | 5-10 min |
| S | 4-10 files | 15-20 min |
| M | 11-30 files | 30-45 min |
| L | 31-100 files | 60-90 min |
| XL | 100+ files | Split into multiple PRs |

If PR is XL · reviewer asks author to split first.

**Goal:** No PR sits >24 hrs without review. Senior dev / founder commits to <24h SLA.

---

## 14 · Post-merge

- [ ] Author monitors deploy (within 1 hr · is staging green?)
- [ ] CI green on main
- [ ] No new error in Sentry from this PR
- [ ] If feature-flagged · enable for self / 1 test user
- [ ] Update sprint board (move ticket to "Done")
- [ ] Slack/WhatsApp shipped notification (#deploys channel)

---

## 15 · Founder review override

Founder can override this checklist for:
- Emergency hotfixes (security · data leak · prod down)
- Investor-facing demo prep (cosmetic · before pitch)
- Strategic pivots (architecture change · founder-approved)

In these cases:
- Mark PR `OVERRIDE-NORMAL-REVIEW` label
- Senior dev co-signs
- Postmortem written within 48 hrs
- Backfill any skipped checks before next sprint

---

## 16 · Onboarding new reviewers

When a new senior dev joins · 30-min walkthrough:
1. Read this checklist top-to-bottom (15 min)
2. Pair-review 3 PRs with existing senior dev (45 min)
3. Solo-review next 5 PRs · senior dev shadows (over week)
4. Independent reviewer from week 2

---

## Version log

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-09 | Initial checklist · 16 sections · BLOCK/CHANGE/COMMENT triage |

---

*EHB AI · Code Review Checklist v1.0 · 2026-05-09 · author: Claude*
