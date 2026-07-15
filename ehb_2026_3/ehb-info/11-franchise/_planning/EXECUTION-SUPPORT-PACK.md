# EHB Execution Support Pack · Founder Operational Toolkit

> **Status:** 🟢 READY · 2026-05-06 (Round 17)
> **Purpose:** Single consolidated reference for execution-phase founder actions
> **5 sections:** GitHub Issues guide · DO+GitHub setup · Pilot Sub scorecard · Treasury review · Test schedule

---

## 📋 TABLE OF CONTENTS

1. [GitHub Issues Conversion Guide](#1-github-issues-conversion-guide)
2. [DigitalOcean + GitHub Setup Runbook (30 steps)](#2-digitalocean--github-setup-runbook)
3. [Pilot Sub Selection Scorecard + Interview Script](#3-pilot-sub-selection-scorecard)
4. [W3 Treasury Review Checklist (Settlement Engine prep)](#4-w3-treasury-review-checklist)
5. [Test Execution Schedule (W1-W4 + pilot)](#5-test-execution-schedule)

---

# 1. GITHUB ISSUES CONVERSION GUIDE

### Goal
Convert W1 (10 tickets) + W2 (8 tickets) from `_planning/W1-FOUNDATION-TICKETS.md` and `_planning/W2-TRUST-COMPLIANCE-TICKETS.md` into GitHub Issues that dev team can pick up.

### One-time setup (5 min · do once)

1. Open `github.com/ehb-tech/<repo>` (after Section 2 setup)
2. Go to **Settings → Issues → Labels** · create these labels:
   - `sprint:w1` (color: blue)
   - `sprint:w2` (color: cyan)
   - `priority:p0` (color: red)
   - `priority:p1` (color: orange)
   - `type:backend` (color: purple)
   - `type:frontend` (color: green)
   - `type:devops` (color: yellow)
   - `type:security` (color: black)

3. Create **2 milestones**:
   - Milestone 1: "W1 Foundation" (due May 13)
   - Milestone 2: "W2 Trust & Compliance" (due May 20)

### Per-ticket conversion (15 min total)

For each ticket in `W1-FOUNDATION-TICKETS.md` (10 tickets) and `W2-TRUST-COMPLIANCE-TICKETS.md` (8 tickets):

1. Click **Issues → New Issue**
2. Title: copy ticket title (e.g. `W1-T03 · Schema v1.2 Migrations (14 tables)`)
3. Body: copy entire ticket section (Goal · Acceptance Criteria · Files · Notes)
4. Labels: add `sprint:w1` (or w2) · priority · type
5. Milestone: assign to W1 or W2
6. Assignee: assign to Lead Dev · Backend Dev · Frontend Dev · or DevOps per ticket's "Owner" field

### Bulk efficiency tip

Use GitHub CLI for bulk creation:
```bash
gh issue create --title "W1-T01 · Repo bootstrap" --body-file w1-t01.md --label sprint:w1,priority:p0,type:backend --milestone "W1 Foundation"
```

### Tracking dashboard

After issues are created · use GitHub Projects (Beta):
- Create new project: "EHB Pilot Sprint"
- Columns: Backlog · In Progress · Review · Done
- Auto-populate from issues

---

# 2. DIGITALOCEAN + GITHUB SETUP RUNBOOK

### Goal
Provision dev environment in 90 minutes · ready for W1 dev start on May 7.

### Section A · DigitalOcean (40 min)

1. **Create DO account** if not existing · activate ($200 free credit available for new accounts)
2. **Add payment method** (credit card · or LocalBitcoins for crypto users)
3. **Create new project** in DO console: name "EHB Phase 1"
4. **Create Droplet:**
   - Distribution: Ubuntu 22.04 LTS
   - Plan: Basic Regular · 2 GB RAM · 2 vCPU · 60 GB SSD ($24/mo) — bumpable later
   - Datacenter: Singapore (closest to Pakistan · low latency)
   - Authentication: SSH key (paste your public key · NOT password)
   - Hostname: `ehb-pilot-prod-01`
5. **Wait for droplet provision** (~1 min) · note IP address
6. **SSH in:** `ssh root@<droplet-ip>`
7. **Update OS:** `apt update && apt upgrade -y`
8. **Create app user:** `adduser ehb_app` · `usermod -aG sudo ehb_app`
9. **Setup SSH key for ehb_app:** `mkdir /home/ehb_app/.ssh && cp ~/.ssh/authorized_keys /home/ehb_app/.ssh/`
10. **Disable root SSH (security):** edit `/etc/ssh/sshd_config` · set `PermitRootLogin no` · `systemctl restart ssh`
11. **Install Node 20:** `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -` · `sudo apt install -y nodejs`
12. **Install pnpm:** `npm install -g pnpm`
13. **Install PostgreSQL 16:**
    ```bash
    sudo sh -c 'echo "deb http://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list'
    wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | sudo apt-key add -
    sudo apt update && sudo apt install -y postgresql-16
    ```
14. **Switch to postgres user:** `sudo -u postgres psql`
15. **Create database + user (in psql):**
    ```sql
    CREATE DATABASE ehb_dev;
    CREATE USER ehb_app WITH PASSWORD 'STRONG_RANDOM_PASSWORD_HERE';
    GRANT ALL PRIVILEGES ON DATABASE ehb_dev TO ehb_app;
    \c ehb_dev
    CREATE EXTENSION pgcrypto;
    \q
    ```
16. **Test DB connection from app user:** `psql -U ehb_app -d ehb_dev -h localhost`

### Section B · GitHub (15 min)

17. **Create GitHub Org:** `github.com/organizations/new` · name `ehb-tech` · choose Team plan ($4/user/month · or Free tier OK initially)
18. **Verify domain (optional):** add TXT record to `ehb.com.co` DNS · improves trust badge
19. **Create repo:** `github.com/ehb-tech/ehb-platform` · private · don't initialize (will push from local)
20. **Branch protection on `main`:**
    - Settings → Branches → Add rule for `main`
    - ✅ Require pull request before merging
    - ✅ Require 1 approval
    - ✅ Require status checks to pass
    - ✅ Don't allow force pushes
21. **Add team members:** Settings → Members → Invite Lead Dev · Backend Dev · Frontend Dev · DevOps
22. **Create deploy key:** Settings → Deploy keys → Add new (paste public SSH key from droplet for CI/CD pull)

### Section C · DNS & SSL (15 min)

23. **Point domain to droplet:** at `ehb.com.co` registrar · create A record:
    - Type: A · Host: @ · Value: `<droplet-ip>` · TTL: 3600
    - Type: A · Host: www · Value: `<droplet-ip>` · TTL: 3600
24. **Wait for DNS propagation:** ~10 min · verify with `dig ehb.com.co`
25. **Install Nginx:** `sudo apt install -y nginx`
26. **Install Certbot for free SSL:** `sudo snap install --classic certbot`
27. **Get SSL cert:** `sudo certbot --nginx -d ehb.com.co -d www.ehb.com.co` · follow prompts
28. **Verify HTTPS:** `https://ehb.com.co` should show Nginx welcome page (with valid cert)

### Section D · Backups + Monitoring (10 min)

29. **Setup daily Postgres backup:**
    ```bash
    # /usr/local/bin/backup-ehb.sh
    #!/bin/bash
    DATE=$(date +%Y-%m-%d)
    pg_dump -U ehb_app ehb_dev | gzip > /var/backups/ehb_$DATE.sql.gz
    find /var/backups/ -name "ehb_*.sql.gz" -mtime +7 -delete
    ```
    - `chmod +x /usr/local/bin/backup-ehb.sh`
    - `crontab -e` · add: `0 2 * * * /usr/local/bin/backup-ehb.sh`

30. **Setup uptime monitoring:** sign up at uptimerobot.com (free) · add `https://ehb.com.co` · email alerts to founder

### Done · environment ready
**Total time:** ~90 minutes · environment ready for W1 dev work May 7 morning.

---

# 3. PILOT SUB SELECTION SCORECARD

### Goal
Identify 5 pilot Subs (1 per pilot city) — disciplined · trusted · responsive · tech-comfortable.

### Pilot cities (LOCKED · Q11.3)
1. Islamabad / Rawalpindi
2. Lahore
3. Karachi
4. Faisalabad
5. Multan

### 12-point scorecard (each candidate)

Rate each candidate on 12 criteria · 1-5 scale (1=weak · 5=excellent):

| # | Criterion | Why important | Score (1-5) |
|---|-----------|---------------|:-----------:|
| 1 | **Trustworthiness** (references · history · personal vouching) | Will handle customer money | ☐ |
| 2 | **Responsiveness** (replies within 4 hours during business hours) | 4h SLA dependency | ☐ |
| 3 | **Tech comfort** (uses smartphones · email · WhatsApp daily) | Can use dashboard | ☐ |
| 4 | **Industry knowledge** (Education or Business · per pilot industry) | Quality service delivery | ☐ |
| 5 | **Customer service mindset** (calm · patient · solution-oriented) | Pilot UX | ☐ |
| 6 | **Financial discipline** (clean banking history · no defaults) | Settlement integrity | ☐ |
| 7 | **CNIC verifiable** (NADRA Verisys clean) | KYC requirement | ☐ |
| 8 | **Local network** (knows people in city · can recruit team + customers) | Demand generation | ☐ |
| 9 | **Capital ready** (PKR 100K-200K Sub fee + 200K setup) | Investment commitment | ☐ |
| 10 | **Time commitment** (full-time on EHB · not side hustle) | Operational quality | ☐ |
| 11 | **Coachable** (accepts feedback · willing to follow SOPs) | Standards compliance | ☐ |
| 12 | **English/Urdu literacy** (reads agreements · forms · dashboard) | Communication | ☐ |

**Total: ___/60**
- **50-60:** Excellent fit · invite to pilot
- **40-49:** Good · with conditions (e.g. additional training)
- **30-39:** Risky · require co-signer or postpone
- **<30:** Reject

### 7-question interview script (30 min interview)

Use these in order during candidate interview:

1. *"Aap ne pichhle 6 mahine mein customer-facing kaam kya kiya hai? Ek example detail mein bataiye."*
   → Tests: real-world experience · communication · professionalism

2. *"Agar aap ka customer aap ke service par PKR 5,000 spend kare lekin satisfied na ho · aap kya karenge?"*
   → Tests: customer service mindset · refund handling instinct

3. *"Aap apni team kaise hire karenge · monitor karenge · pay karenge?"*
   → Tests: management capacity · understanding of Sub internal split

4. *"Agar EHB ka system 4 ghante mein response na de · phir bhi customer ka issue solve karna hai · aap kya karenge?"*
   → Tests: ownership · escalation thinking · resilience

5. *"Aap ko PKR 200K invest karna hai · 6 mahine break-even ka risk hai · phir scale up. Aap ka plan kya hai?"*
   → Tests: financial planning · realism · commitment

6. *"Aap ke pichhle 3 customers ka phone number de sakte hain · main reference ke liye contact karunga?"*
   → Tests: integrity · transparency

7. *"Education ya Business · kis industry mein aap zyada confident hain? Aur kyun?"*
   → Tests: self-awareness · industry depth · pilot fit

### Reference check (mandatory)
Call 2 references from candidate's list · ask:
- "Aap inhein kab se jaante hain?"
- "Inhone aap ke saath koi business ya transaction kiya hai?"
- "Aap inhein financial responsibility de sakte hain?"
- "Koi red flag jo aap mention karna chahein?"

### Onboarding gate
Only proceed with candidates who:
- Score ≥40/60
- Pass 2/2 reference checks
- Provide capital proof (bank statement)
- Complete CNIC NADRA Verisys
- Sign Letter of Intent

---

# 4. W3 TREASURY REVIEW CHECKLIST

### Goal
Pre-W3 architecture review of Settlement Engine v1 zip · prevent treasury bugs that could destroy trust.

### When to run this
After founder uploads `EHB_Backend_Settlement_Engine_v1.zip` (Q10.7) · BEFORE W3 sprint starts (May 21).

### Critical review areas (run by Claude · 2-3 hours)

#### A · Ledger correctness (60 min)
- [ ] Double-entry: every credit has matching debit
- [ ] Sum of all `wallet_txns.amount_pkr` = 0 (system-wide balance)
- [ ] No phantom balance creation (every credit traced to revenue source)
- [ ] Refund reversal preserves ledger integrity
- [ ] Negative balances handled (write-off vs auto-recover policy)

#### B · Race conditions (30 min)
- [ ] All wallet updates inside DB transaction
- [ ] SELECT FOR UPDATE on wallet rows during settlement
- [ ] Idempotency keys on every credit attempt (`order_id` + `recipient_id`)
- [ ] Concurrent settlement of same order = no double-credit
- [ ] Webhook retries handled gracefully

#### C · Edge cases Q3.1-Q3.5 (45 min)
- [ ] Q3.1 Agent-less: Reserve gets 20% (not 10%) · agent share NOT created
- [ ] Q3.2 Master-less: Master row created with status `held_escrow` · recipient_id NULL
- [ ] Q3.3 Sub solo: sub_internal rows for Sales/Support/Office go to Sub owner until staff hired
- [ ] Q3.5 Cross-territory: Sub's Master earns (not Customer's territory Master)
- [ ] All edge cases covered by 58 STL gold-master tests

#### D · Refund safety (30 min)
- [ ] Refund creates compensating txn · doesn't edit original
- [ ] Master + Agent shares NOT deducted on refund (except proven fraud · per canonical §2)
- [ ] Refund matrix correctly applied:
  - Non-delivery 100% → 50/50 HQ + Sub
  - Quality 30-50% → 100% Sub
  - SLA breach 10-20% → 100% Sub
  - Customer cancel → escrow minus PKR 500 admin
- [ ] Settlement reversal triggers leader credit reversal (LW1 future · stub OK in W3)

#### E · Escrow state machine (15 min)
- [ ] States: `held` · `released` · `frozen` · `refunded`
- [ ] Only valid transitions: held→released · held→refunded · held→frozen→released · held→frozen→refunded
- [ ] Status change logged in audit_events
- [ ] Released_at timestamp populated correctly

#### F · Audit trail (15 min)
- [ ] Every settlement creates audit_events row
- [ ] hash_prev correctly chains
- [ ] payload_json captures full breakdown (recipient · amount · percentage · applies_to)
- [ ] Hash chain verification script passes

### Output of review
Single file: `_planning/W3-TREASURY-REVIEW-FINDINGS.md` with:
- ✅ Items passed
- 🟡 Items needing attention
- 🔴 Items requiring rewrite

### Decision gate
- All 🔴 items fixed BEFORE W3 dev start
- 🟡 items addressed during W3 sprint
- W3 cannot complete without all-green

---

# 5. TEST EXECUTION SCHEDULE

### Goal
Week-by-week QA plan · who runs what · when · gates.

### W1 (May 7-13) · Foundation tests

| Day | Test | Owner | Pass criteria |
|-----|------|-------|----------------|
| D2 | Schema migration runs cleanly | Backend Dev | All 14 tables created · constraints work |
| D3 | Auth unit tests | Backend Dev | Register · OTP · login · revoke all pass |
| D4 | RBAC middleware unit tests | Backend Dev | All 6 tier permissions tested |
| D5 | Audit middleware integration test | Backend Dev | Hash chain valid after 100 inserts |
| D5 | Smoke test (full W1 happy path) | Lead Dev + Founder | Register → login → franchise → dashboard |

**Exit gate:** all unit tests pass · smoke test green · founder demo done.

### W2 (May 14-20) · Trust & Compliance tests

| Day | Test | Owner | Pass criteria |
|-----|------|-------|----------------|
| D2 | STL cron unit + integration | Backend Dev | Score updates daily for all franchises |
| D3 | Complaint workflow integration | Backend Dev | File → Sub → escalate → resolve |
| D4 | 4 fraud rules unit tests | Backend Dev | Each rule fires correctly on synthetic data |
| D5 | Escalation cron live test | Backend Dev + QA | Auto-escalate after 4h SLA |
| D5 | Compliance dashboard E2E | Frontend Dev + QA | Operator can resolve complaint end-to-end |

**Exit gate:** all integration tests pass · E2E demo · founder demo.

### W3 (May 21-27) · CRITICAL · Treasury tests

| Day | Test | Owner | Pass criteria |
|-----|------|-------|----------------|
| D1 | Settlement Engine 58 gold-master tests | Backend Dev | 58/58 pass |
| D2 | Q3.1-3.5 edge case tests | Backend Dev | All 5 edge cases produce correct splits |
| D3 | Race condition test (concurrent settlements) | Backend Dev | No double-credit · idempotency works |
| D4 | Refund matrix tests | Backend Dev | All refund scenarios produce correct compensating txns |
| D5 | Settlement load test (k6 · 30 RPS) | DevOps + QA | P95 <500ms · error rate <1% |
| D5 | Treasury reconciliation | Backend Dev | DB balance = bank reserve - pending payouts |

**Exit gate:** all settlement tests pass · load test green · reconciliation balanced. **NO P0/P1 BUGS — treasury is highest risk.**

### W4 (May 28 - Jun 3) · Stabilization tests

| Day | Test | Owner | Pass criteria |
|-----|------|-------|----------------|
| D1 | Full E2E happy path (5 paths) | QA + Frontend Dev | All Playwright tests green |
| D2 | OWASP Top 10 checklist | Backend Dev + Security | All 10 items signed |
| D2 | External pentest (hire Pakistan firm · ~PKR 200K) | Pentester | Report received · ≤medium issues |
| D3 | Mobile responsive test (5 device targets) | Frontend Dev | All pages work · no horizontal scroll |
| D3-D4 | UAT with 5 pilot Subs (5 days) | Founder + 5 Subs | 5/5 onboard · 10 customer orders settled |
| D5 | Backup + DR drill | DevOps | Restore from backup successful |
| D5 | Final founder demo + sign-off | Founder | Authorize launch |

**Exit gate (Jun 4 go/no-go):**
- All E2E paths green
- Pentest report acceptable
- UAT signed off
- Mobile responsive ✓
- Backup restore tested

### Pilot launch (Jun 5)

| Day | Activity | Owner |
|-----|----------|-------|
| Jun 5 morning | DNS pointing live · monitoring active · on-call rotation set | DevOps |
| Jun 5 noon | First 5 Subs go live (already onboarded W4) | Founder + Subs |
| Jun 5 evening | First 5 customer orders monitored manually | Founder + Lead Dev |
| Jun 5-12 | Daily standup · monitor KPIs · fix P1/P2 in <24h | Full team |

### Post-launch · 30-day KPI monitoring (Jun 5 - Jul 5)

Daily dashboard query running:
- NPS (from customer surveys)
- Refund rate (DB query)
- Settlement accuracy (reconciliation)
- Complaint SLA % (DB query)
- Uptime % (monitoring tool)

**KPI gate at Jul 5:** if 5/5 metrics passed for 30 consecutive days → Phase 2 unlock authorized.

### Test ownership matrix

| Owner | Responsibilities |
|-------|------------------|
| **Backend Dev** | Unit tests · integration tests · settlement tests |
| **Frontend Dev** | UI tests · E2E with Playwright · mobile responsive |
| **DevOps** | Load tests (k6) · backup tests · monitoring |
| **QA / Lead Dev** | Smoke tests · UAT facilitation · bug triage |
| **Founder** | Demo sign-offs · UAT participation · final go/no-go |
| **External pentester** | Security audit (W4 only) |

---

## 📝 USAGE GUIDE

### Section 1 (GitHub Issues)
**When:** After devs confirmed · GitHub Org provisioned (Section 2 Step 17-22 complete)
**Time:** 20 min total
**Output:** 18 issues in GitHub (10 W1 + 8 W2)

### Section 2 (DO + GitHub Setup)
**When:** Today (May 6 evening) or tomorrow (May 7 morning) BEFORE devs start
**Time:** 90 min
**Output:** Provisioned environment · ready for W1 work

### Section 3 (Pilot Sub Selection)
**When:** This week · in parallel with W1-W2 dev work
**Time:** 1-2 weeks (interviewing 10-15 candidates · selecting 5)
**Output:** 5 pilot Subs identified · LoIs signed by May 28

### Section 4 (W3 Treasury Review)
**When:** After founder uploads Settlement Engine zip · BEFORE W3 starts (May 21)
**Time:** 2-3 hours (Claude review · plus founder time for Q&A)
**Output:** `W3-TREASURY-REVIEW-FINDINGS.md` · all 🔴 fixed before W3

### Section 5 (Test Execution Schedule)
**When:** Reference throughout W1-W4 · post to wall in dev workspace
**Time:** Ongoing
**Output:** Tests pass per schedule · pilot launch on time

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-06 (Round 17)** — Created. 5 execution support sections in single consolidated pack: GitHub Issues conversion · DO+GitHub setup runbook (30 steps) · Pilot Sub selection scorecard (12-point + 7-question interview + reference checks) · W3 treasury review checklist · Test execution schedule (W1-W4 + pilot + 30-day KPI monitoring).

---

*Execution Support Pack v1.0 · 2026-05-06 · "Architecture done · execution starts · these 5 sections operationalize the path to June 5 pilot"*
