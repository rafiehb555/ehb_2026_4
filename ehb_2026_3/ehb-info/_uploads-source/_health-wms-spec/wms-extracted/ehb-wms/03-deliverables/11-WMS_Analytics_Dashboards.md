# 📊 WMS Analytics & Dashboards System

**Module:** WMS (World Medical Services) — EHB Industry Code 9101
**Phase:** 11 of 14 — Analytics, Reporting & Dashboards
**Status:** 🔒 LOCKED — 2026-05-07
**Audience:** Data Engineers · BI Team · Founder · Department Heads · Franchise Partners

---

## 🎯 Golden Rule

> **"Har action data hai. Har data insight banta hai. Har insight decision drive karta hai."**
>
> WMS analytics layer ka core principle: **No silent failures, no hidden trends.** Har patient interaction, doctor decision, payment, AI inference, aur emergency dispatch real-time analytics pipeline mein flow hota hai. Dashboards descriptive (kya hua), diagnostic (kyun hua), predictive (aage kya hoga), aur prescriptive (kya karna chahiye) — chaaron levels par insight provide karte hain.

---

## 📑 Table of Contents

1. [Analytics System Overview](#1-analytics-system-overview)
2. [Data Architecture & Pipeline](#2-data-architecture--pipeline)
3. [Dashboard Catalog (12 Dashboards)](#3-dashboard-catalog)
4. [Patient Dashboard](#4-patient-dashboard)
5. [Doctor Dashboard](#5-doctor-dashboard)
6. [Hospital Admin Dashboard](#6-hospital-admin-dashboard)
7. [Emergency Operations Dashboard](#7-emergency-operations-dashboard)
8. [AI Performance Dashboard](#8-ai-performance-dashboard)
9. [Governance & Compliance Dashboard](#9-governance--compliance-dashboard)
10. [STL Score Analytics Dashboard](#10-stl-score-analytics-dashboard)
11. [Franchise Performance Dashboard](#11-franchise-performance-dashboard)
12. [Financial Analytics Dashboard](#12-financial-analytics-dashboard)
13. [Security Operations Dashboard](#13-security-operations-dashboard)
14. [Notification Analytics Dashboard](#14-notification-analytics-dashboard)
15. [Founder/Executive Dashboard](#15-founderexecutive-dashboard)
16. [KPI System & Definitions](#16-kpi-system--definitions)
17. [Reporting System](#17-reporting-system)
18. [Analytics Infrastructure](#18-analytics-infrastructure)
19. [Open Questions](#19-open-questions)

---

## 1. Analytics System Overview

### 1.1 Purpose

WMS analytics platform 4 layers ka kaam karta hai:

| Layer | Question Answered | Example |
|---|---|---|
| **Descriptive** | Kya hua? | "Aaj 12,400 appointments book hue" |
| **Diagnostic** | Kyun hua? | "Lahore region mein 30% drop — doctor shortage detected" |
| **Predictive** | Aage kya hoga? | "Next week 18% surge expected (flu season pattern)" |
| **Prescriptive** | Kya karna chahiye? | "Hire 5 GPs in Lahore Sub-franchise within 7 days" |

### 1.2 Stakeholders & Access Levels

| Stakeholder | Dashboard Access | STL Min |
|---|---|---|
| Patient | Personal dashboard only | L0 |
| Doctor | Personal + assigned patients | L4 |
| Hospital Admin | Hospital-wide | L4 |
| Franchise Owner | Franchise territory | L5 |
| EHB HQ Staff | Region-wide | L5 |
| Founder/Executive | Global view | L7 |
| Auditor (External) | Read-only audit views | L6 |

### 1.3 Real-time vs Batch Analytics

- **Real-time (< 1s lag):** Emergency dispatch, fraud alerts, security ops, payment events
- **Near real-time (< 30s lag):** Doctor availability, appointment status, STL score updates
- **Batch (hourly / daily):** Trend analysis, financial reports, franchise rankings, KPI rollups

---

## 2. Data Architecture & Pipeline

### 2.1 Data Flow

```
┌─────────────┐    ┌──────────┐    ┌─────────────┐    ┌────────────┐    ┌──────────┐
│  WMS Apps   │───▶│  Kafka   │───▶│  Stream     │───▶│  ClickHouse│───▶│Dashboards│
│ (mobile/web)│    │  Events  │    │  Processor  │    │  / Druid   │    │  (Grafana│
└─────────────┘    └──────────┘    │  (Flink)    │    │  (OLAP)    │    │   / Custom│
                                   └─────────────┘    └────────────┘    └──────────┘
                                          │                  ▲
                                          ▼                  │
                                   ┌─────────────┐    ┌────────────┐
                                   │   MongoDB   │───▶│   Spark    │
                                   │ (operational)│    │  (batch ETL)│
                                   └─────────────┘    └────────────┘
```

### 2.2 Data Sources Feeding Analytics

| Source | Frequency | Volume Estimate (Year 2) |
|---|---|---|
| WMS Mobile App events | Real-time | 50M/day |
| WMS Web events | Real-time | 8M/day |
| API logs | Real-time | 200M/day |
| Payment transactions | Real-time | 500K/day |
| AI inference logs | Real-time | 5M/day |
| Emergency dispatch | Real-time | 10K/day |
| Audit/compliance events | Real-time | 2M/day |
| External: Insurance claims | Hourly batch | 50K/day |
| External: Hospital systems | 15-min batch | Varies |

### 2.3 Data Lake Layers

- **Bronze:** Raw events, immutable, 7-year retention
- **Silver:** Cleaned, deduplicated, joined entities
- **Gold:** Aggregated KPIs, ready for dashboards
- **Platinum:** ML feature store + executive summaries

---

## 3. Dashboard Catalog

12 primary dashboards, 3 executive overlay views:

| # | Dashboard | Primary User | Refresh | Tier |
|---|---|---|---|---|
| 1 | Patient Dashboard | Patient | Real-time | Personal |
| 2 | Doctor Dashboard | Doctor | Real-time | Personal |
| 3 | Hospital Admin Dashboard | Admin | 30s | Org |
| 4 | Emergency Ops Dashboard | Dispatch Team | <1s | Operational |
| 5 | AI Performance Dashboard | AI Team | 1 min | Technical |
| 6 | Governance & Compliance | Compliance Officer | 5 min | Regulatory |
| 7 | STL Score Analytics | Trust Team | 10 min | Trust |
| 8 | Franchise Performance | Franchise Owner | Hourly | Business |
| 9 | Financial Analytics | Finance | Hourly | Financial |
| 10 | Security Ops | Security Team | <1s | Security |
| 11 | Notification Analytics | Comms Team | 15 min | Operational |
| 12 | Founder/Executive | Founder/CEO | 5 min | Strategic |

---

## 4. Patient Dashboard

### 4.1 Purpose
Patient ko apni health journey ka complete view dena — appointments, prescriptions, reports, AI insights, ratings.

### 4.2 Widgets

| Widget | Data Source | Visualization |
|---|---|---|
| Upcoming Appointments | Booking service | Card list |
| Recent Prescriptions | Pharmacy service | Timeline |
| Lab Reports | Lab service | Table + PDF previews |
| Health Score | AI service | Gauge (0-100) |
| Symptom History | AI symptom checker | Sparkline trend |
| STL Score (own) | Trust service | Gauge + trend |
| Wallet Balance | Wallet service | Number card |
| Rating History | Rating service | Star average |

### 4.3 Key Metrics Shown
- Total visits this year
- Average wait time
- Doctor satisfaction score
- Medication adherence %
- Next preventive checkup due

---

## 5. Doctor Dashboard

### 5.1 Purpose
Doctor ko apni clinical practice ka 360° view — patients, performance, earnings, STL standing.

### 5.2 Widgets

| Widget | Visualization |
|---|---|
| Today's Schedule | Calendar/timeline |
| Active Cases | Kanban-style cards |
| New Patient Requests | Inbox |
| Earnings (today/month/YTD) | Number cards + trend |
| STL Score & Components | Radar chart (PSS/CRB/DMO) |
| Rating Trend | Line chart |
| Diagnosis Accuracy vs AI | Comparison chart |
| Pending Reviews | Counter with link |
| Time-per-consultation | Histogram |

### 5.3 Performance KPIs Tracked
- **Consultations completed** (target vs actual)
- **Average rating** (5-star scale)
- **AI agreement %** (alignment with AI symptom checker)
- **No-show rate**
- **Re-visit rate** (quality indicator)
- **STL score evolution**
- **Earnings per hour**

### 5.4 Doctor Leaderboard (Optional, opt-in)
- Top 10 in specialty + city
- Privacy-respecting (anonymous unless top performer opts in)

---

## 6. Hospital Admin Dashboard

### 6.1 Purpose
Hospital management ko operational + financial visibility.

### 6.2 Sections

**A. Operations**
- Bed occupancy %
- OPD vs IPD vs Emergency volumes
- Average wait times by department
- Doctor utilization rate
- Equipment uptime

**B. Quality**
- Patient satisfaction (NPS)
- Complaint trend
- Re-admission rate
- Hospital STL score

**C. Financial**
- Revenue by service line
- Insurance claims pending
- Wallet vs cash vs card breakdown
- Outstanding payments

**D. Staff**
- Doctor count active
- Nurse-to-patient ratio
- Staff STL distribution
- Training compliance %

---

## 7. Emergency Operations Dashboard

### 7.1 Purpose
Real-time command center for emergency dispatch team. **<1 second refresh.**

### 7.2 Critical Widgets

| Widget | Why It Matters |
|---|---|
| Active emergencies (map) | Geographic awareness |
| Ambulance locations (live GPS) | Resource visibility |
| Avg response time (live) | SLA tracking |
| Hospital ER capacity (live) | Routing decisions |
| Alerts queue (priority sorted) | Triage |
| AI severity classifications | Validation |
| Driver/responder STL scores | Trust gate |

### 7.3 SLA Targets

| Metric | Green | Amber | Red |
|---|---|---|---|
| Dispatch time | <30s | 30-60s | >60s |
| ETA accuracy | ±2 min | ±5 min | >±5 min |
| Hospital handoff | <5 min | 5-10 min | >10 min |

### 7.4 Alerts System
- **Auto-escalation** if any metric stays Red >2 min
- **SMS to ops manager** for critical incidents
- **Daily incident review** auto-generated

---

## 8. AI Performance Dashboard

### 8.1 Purpose
AI team ko 5 AI modules ki health, accuracy, drift monitor karna.

### 8.2 Tracked AI Modules

| Module | Key Metric | Target |
|---|---|---|
| Symptom Checker | Diagnosis accuracy | ≥85% |
| Emergency Classifier | Severity precision/recall | P≥90%, R≥95% |
| Routing Optimizer | Optimal route % | ≥92% |
| Report Generator | Doctor approval rate | ≥95% |
| Fraud Detector | Precision/recall | P≥80%, R≥90% |

### 8.3 Drift Detection
- **Data drift:** Feature distribution shift
- **Concept drift:** Label/outcome shift
- **Performance drift:** Accuracy degradation

Auto-trigger retraining if drift exceeds threshold for 24h.

### 8.4 Cost Tracking
- Inference cost per call
- GPU utilization
- Model serving latency p50/p95/p99

---

## 9. Governance & Compliance Dashboard

### 9.1 Purpose
Compliance officer ko EGCF/AAMPE/ERFIS/UATIG/SITES bodies ki activity ka view.

### 9.2 Widgets

- Open compliance cases
- AAMPE audit findings (severity-coded)
- ERFIS escalations pending
- UATIG anomaly detections
- SITES surveillance flags
- Regulatory submissions due
- Patient complaints by category

### 9.3 Compliance Score
Auto-computed weekly, 0-100 scale:
- Audit findings closure rate (30%)
- Regulatory submission timeliness (20%)
- Complaint resolution time (20%)
- Data privacy incident count (15%)
- Staff training compliance (15%)

---

## 10. STL Score Analytics Dashboard

### 10.1 Purpose
Trust team ko STL ecosystem health monitor karna.

### 10.2 Aggregate Views

| Metric | Visualization |
|---|---|
| Avg STL by user type | Bar chart |
| STL distribution histogram | Histogram |
| STL trend over time | Line chart |
| Top/bottom STL performers | Leaderboards |
| STL component breakdown (PSS/CRB/DMO) | Stacked area |
| MIN-chain anti-fraud triggers | Counter + drill-down |

### 10.3 Reminder
> **STL Formula = PSS×0.4 + CRB×0.3 + DMO×0.3** (canonical, founder-locked)

### 10.4 Alerts
- Sudden STL drop >20 points → fraud investigation auto-triggered
- New user STL stuck at L0 >30 days → onboarding review

---

## 11. Franchise Performance Dashboard

### 11.1 Purpose
Franchise owners ko apni territory ka business view.

### 11.2 Per-Franchise Metrics

| KPI | Granularity |
|---|---|
| Total revenue | Daily/Monthly/YTD |
| Doctor count active | Live |
| Patient registrations new | Daily |
| Service utilization rate | Weekly |
| Customer satisfaction NPS | Monthly |
| STL average in territory | Live |
| Revenue per doctor | Monthly |
| Market share estimate | Quarterly |

### 11.3 Franchise Hierarchy View

Per **canonical 4-tier structure**:

| Tier | Revenue Share | Dashboard Scope |
|---|---|---|
| Global/Country | 40% | Country-wide |
| Master/City | 30% | City-wide |
| Sub/Execution | 20% | Sub-territory |
| Agent/Individual | 10% | Personal book |

> **Note:** Pakistan special case — No Country Franchise tier, HQ effective take = 6.5%.

### 11.4 Comparative Rankings
- Franchise leaderboard (revenue, NPS, growth)
- Year-over-year growth
- Best practices spotlight

---

## 12. Financial Analytics Dashboard

### 12.1 Purpose
Finance team ko complete monetary visibility.

### 12.2 Revenue Analytics

| View | Detail |
|---|---|
| Revenue by service type | Consultation/Lab/Pharmacy/Emergency/IPD |
| Revenue by region | Country/City/Franchise |
| Revenue by payment method | Wallet/Card/Cash/Insurance |
| Revenue by tier | Patient self-pay vs Insurance vs Corporate |

### 12.3 Commission Distribution

> **Canonical 85/10/5 split** (founder-locked):
> - Provider (Doctor/Hospital): 85%
> - HQ (EHB Technologies): 10%
> - Franchise (or HQ if no franchise): 5%

Dashboard shows live commission flow:
- Total transaction volume
- Provider payouts pending/completed
- HQ revenue accumulated
- Franchise distribution by tier

### 12.4 Cost Analytics
- Infrastructure cost (cloud, AI inference)
- Staff costs (HQ + ops)
- Marketing spend
- Compliance/audit costs
- Customer acquisition cost (CAC)
- Lifetime value (LTV)

### 12.5 Token Treasury (EHBGC + EHBGX)
- EHBGC stable coin circulation
- EHBGX growth token holders
- Token-based transaction volume
- Treasury reserves

---

## 13. Security Operations Dashboard

### 13.1 Purpose
SecOps team ko real-time threat visibility.

### 13.2 Critical Widgets
- Active sessions count
- Failed login attempts (live + trend)
- Suspicious IP addresses flagged
- API rate limit violations
- Fraud alerts pending
- Data breach indicators (none expected, but monitored)
- Penetration test findings open
- Compliance certifications status (HIPAA/ISO 27001/etc.)

### 13.3 Threat Intelligence Feed
- External threat feeds integrated
- Internal anomaly detection
- DDoS protection status
- WAF block rate

---

## 14. Notification Analytics Dashboard

### 14.1 Purpose
Comms team ko notification effectiveness measure karna.

### 14.2 Metrics

| Channel | Delivery Rate | Open/Read Rate | Action Rate |
|---|---|---|---|
| SMS | >98% | n/a | varies |
| Push | >95% | >40% | >15% |
| Email | >97% | >35% | >8% |
| In-app | >99% | >70% | >25% |
| WhatsApp | >96% | >60% | >20% |

### 14.3 Optimization Insights
- Best time to send (per user segment)
- Subject line A/B test results
- Channel preference learning
- Unsubscribe rate

---

## 15. Founder/Executive Dashboard

### 15.1 Purpose
Founder ko **single screen** mein WMS health ka complete picture.

### 15.2 Top KPIs (One-Glance)

| KPI | Format |
|---|---|
| Daily Active Users (DAU) | Number + 7-day trend |
| Monthly Revenue | Number + YoY % |
| Patient NPS | Score + trend |
| Doctor Satisfaction | Score + trend |
| AI Accuracy (avg of 5 modules) | % |
| STL System Health | Index 0-100 |
| Franchise Count Active | Number |
| Emergency Response Avg | Seconds |
| Compliance Score | 0-100 |
| Cash Position | Currency |

### 15.3 Strategic Overlays
- 12-month forecast
- Goal vs Actual progress
- Top 3 risks (auto-surfaced)
- Top 3 opportunities (auto-surfaced)

---

## 16. KPI System & Definitions

### 16.1 KPI Hierarchy

```
North Star Metric
   ↓
   "Verified Trust-Driven Health Outcomes"
   = (Successful patient outcomes × Avg STL of providers involved)
   ↓
Primary KPIs (10) → Secondary KPIs (40) → Operational Metrics (200+)
```

### 16.2 Top 10 Primary KPIs

| # | KPI | Definition | Target Year 1 |
|---|---|---|---|
| 1 | DAU | Unique users/day | 50K |
| 2 | MAU | Unique users/month | 500K |
| 3 | Revenue (monthly) | Gross transaction volume | $1M |
| 4 | Patient NPS | Net promoter score | >50 |
| 5 | Doctor retention | % retained 12 months | >85% |
| 6 | AI avg accuracy | Avg of 5 modules | >88% |
| 7 | Emergency response | Avg dispatch + arrival | <15 min |
| 8 | Avg STL platform | All users avg | >L4 |
| 9 | Compliance score | Weekly index | >90 |
| 10 | Franchise NPS | Owner satisfaction | >60 |

### 16.3 KPI Governance
- Owner assigned per KPI
- Weekly review meetings
- Quarterly target reset
- Public dashboard for top 10 (transparency)

---

## 17. Reporting System

### 17.1 Report Types

| Type | Frequency | Audience | Format |
|---|---|---|---|
| Operational | Daily | Ops team | Email + dashboard |
| Financial | Weekly + Monthly | Finance + Founder | PDF + dashboard |
| Compliance | Monthly | Compliance + Regulators | PDF formal |
| Clinical Quality | Monthly | Medical Director | PDF + dashboard |
| Franchise | Monthly | Franchise owners | Custom per-franchise |
| Investor/Board | Quarterly | Board | Slide deck + dashboard link |
| Annual | Yearly | All stakeholders | Annual report PDF |

### 17.2 Auto-generation
- Templates predefined
- Data auto-populated from gold layer
- Founder reviews + approves before external release
- Version controlled

### 17.3 Custom Reports
- Self-service report builder for L5+ STL users
- Drag-drop interface
- Saved reports + scheduling

---

## 18. Analytics Infrastructure

### 18.1 Tech Stack

| Layer | Tool |
|---|---|
| Event streaming | Apache Kafka |
| Stream processing | Apache Flink |
| Batch ETL | Apache Spark |
| OLAP DB | ClickHouse + Apache Druid |
| Operational DB | MongoDB |
| Data warehouse | Snowflake (Year 2+) |
| BI / dashboards | Grafana + custom React |
| ML platform | MLflow + Kubeflow |
| Data catalog | Apache Atlas |
| Data quality | Great Expectations |

### 18.2 Performance Targets
- Dashboard load: <2s (p95)
- Real-time alert: <5s end-to-end
- Batch ETL: completes within SLA window
- Query p95: <1s for pre-aggregated views

### 18.3 Data Retention
- Hot (real-time queries): 90 days
- Warm (recent history): 1 year
- Cold (archive): 7 years (regulatory)
- Audit logs: 10 years

### 18.4 Cost Management
- Tiered storage (hot SSD → warm HDD → cold S3 Glacier)
- Query cost monitoring per user/team
- Budget alerts

---

## 19. Open Questions

| # | Question | Owner | Priority |
|---|---|---|---|
| 1 | Which BI tool primary — Grafana or build custom? | CTO | Medium |
| 2 | Should patients see anonymized peer comparison? | Product + Ethics | Medium |
| 3 | Real-time analytics SLA for franchises — same as HQ? | Ops | Low |
| 4 | Data sharing with insurance partners — what level of detail? | Legal + Compliance | High |
| 5 | Public transparency dashboard — what to expose externally? | Founder + PR | Medium |
| 6 | AI model versioning in dashboards — show or hide? | AI team | Low |

---

## 📌 Document Metadata

```yaml
module: WMS
phase: 11
phase_name: Analytics & Dashboards
status: LOCKED
locked_date: 2026-05-07
canonical_facts_used:
  - STL formula PSS×0.4 + CRB×0.3 + DMO×0.3
  - Commission split 85/10/5
  - Franchise tiers: Global/Master/Sub/Agent (40/30/20/10)
  - Pakistan HQ effective take 6.5%
  - 5 AI modules (Symptom/Emergency/Routing/Report/Fraud)
  - Governance bodies (EGCF/AAMPE/ERFIS/UATIG/SITES)
dashboards_count: 12 primary + 1 executive
KPIs_count: 10 primary + 40 secondary + 200+ operational
tech_stack: Kafka + Flink + Spark + ClickHouse + MongoDB + Grafana
related_phases: [Phase 7 AI, Phase 8 Governance, Phase 9 API, Phase 13 Franchise]
```

---

**End of Phase 11 Deliverable** · WMS Analytics & Dashboards System v1.0 · 🔒 LOCKED 2026-05-07
