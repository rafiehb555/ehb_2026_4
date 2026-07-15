# 🏗️ WMS Infrastructure & DevOps Architecture

**Module:** WMS (World Medical Services) — EHB Industry Code 9101
**Phase:** 12 of 14 — Infrastructure, DevOps, Cloud, Scaling
**Status:** 🔒 LOCKED — 2026-05-07
**Audience:** DevOps Engineers · SRE Team · Cloud Architects · Founder · Security Team

---

## 🎯 Golden Rule

> **"Infrastructure invisible hona chahiye — patient/doctor ko sirf service dikhe, system kabhi nahi."**
>
> Healthcare infra ke 5 non-negotiables: **Availability (99.95%+), Latency (<200ms p95), Security (HIPAA-grade), Auditability (full chain), Recoverability (RTO < 1hr, RPO < 5min).**

---

## 📑 Table of Contents

1. [Infrastructure Overview](#1-infrastructure-overview)
2. [Cloud Architecture](#2-cloud-architecture)
3. [Microservices Topology](#3-microservices-topology)
4. [Server & Compute](#4-server--compute)
5. [Database Infrastructure](#5-database-infrastructure)
6. [AI Infrastructure](#6-ai-infrastructure)
7. [Networking & CDN](#7-networking--cdn)
8. [DevOps Pipeline (CI/CD)](#8-devops-pipeline)
9. [Monitoring & Observability](#9-monitoring--observability)
10. [Backup & Storage Strategy](#10-backup--storage-strategy)
11. [Security Infrastructure](#11-security-infrastructure)
12. [Scaling Architecture](#12-scaling-architecture)
13. [Multi-Country Deployment](#13-multi-country-deployment)
14. [Disaster Recovery](#14-disaster-recovery)
15. [Cost Management](#15-cost-management)
16. [Open Questions](#16-open-questions)

---

## 1. Infrastructure Overview

### 1.1 Design Principles
- **Cloud-native:** Kubernetes-first, container-based
- **Multi-region active-active** for critical services
- **Zero-trust networking**
- **Infrastructure as Code (IaC)** — everything in Git
- **Immutable infrastructure** — no SSH-ing into prod
- **Cost-aware engineering** — every service has budget

### 1.2 Environment Topology

| Env | Purpose | Refresh | Data |
|---|---|---|---|
| **dev** | Developer experimentation | On demand | Synthetic |
| **staging** | Pre-prod integration testing | Daily | Anonymized prod subset |
| **uat** | User acceptance | Weekly | Anonymized prod subset |
| **prod** | Live system | N/A | Real (encrypted) |
| **dr** | Disaster recovery | Real-time replica | Real (encrypted, mirrored) |

### 1.3 Core Numbers (Year 2 Target Capacity)

| Metric | Target |
|---|---|
| Concurrent users | 100K |
| API requests/sec (peak) | 50K |
| Patients DB size | 50M records |
| Daily transactions | 5M |
| Daily AI inferences | 5M |
| Storage total | 500 TB |

---

## 2. Cloud Architecture

### 2.1 Primary Cloud Provider Strategy

**Multi-cloud with primary + DR:**
- **Primary:** AWS (most regions, most healthcare compliance certs)
- **Secondary/DR:** Google Cloud Platform (different geography, blast-radius isolation)
- **Edge/CDN:** Cloudflare (global low-latency)

### 2.2 AWS Service Mapping

| Need | Service |
|---|---|
| Compute | EKS (Kubernetes) + EC2 + Fargate |
| Database | RDS (PostgreSQL backup), DocumentDB (MongoDB-compatible) |
| Object storage | S3 (reports, images, audit logs) |
| Caching | ElastiCache Redis |
| Streaming | MSK (Managed Kafka) |
| AI/ML | SageMaker + Bedrock + custom GPU instances |
| Edge | CloudFront |
| DNS | Route 53 |
| Identity | IAM + Cognito |
| Secrets | Secrets Manager + KMS |
| Monitoring | CloudWatch + X-Ray |
| Backup | AWS Backup + S3 Glacier |

### 2.3 Region Strategy

| Region | Role | Workload |
|---|---|---|
| ap-south-1 (Mumbai) | Primary for Pakistan/Asia | All services |
| me-central-1 (UAE) | Primary for ME | Future expansion |
| us-east-1 (Virginia) | Primary for Americas | Future expansion |
| eu-west-1 (Ireland) | Primary for EU | Future expansion |
| GCP asia-southeast1 | DR for Pakistan | Replicated |

---

## 3. Microservices Topology

### 3.1 Service Catalog (Core 18)

| Service | Port | Tech | Owner |
|---|---|---|---|
| wms-gateway | 5000 | Node.js + Express | Platform |
| wms-auth | 5001 | Node.js + JWT | Security |
| wms-patient | 5002 | Node.js | Clinical |
| wms-doctor | 5003 | Node.js | Clinical |
| wms-appointment | 5004 | Node.js | Booking |
| wms-prescription | 5005 | Node.js | Pharmacy |
| wms-lab | 5006 | Node.js | Lab |
| wms-emergency | 5007 | Node.js | Emergency |
| wms-payment | 5008 | Node.js | Finance |
| wms-wallet | 5009 | Node.js | Finance |
| wms-notification | 5010 | Node.js | Comms |
| wms-rating | 5011 | Node.js | Trust |
| wms-stl | 5012 | Node.js | Trust |
| wms-ai-symptom | 8081 | Python FastAPI | AI |
| wms-ai-emergency | 8082 | Python FastAPI | AI |
| wms-ai-routing | 8083 | Python FastAPI | AI |
| wms-ai-report | 8084 | Python FastAPI | AI |
| wms-ai-fraud | 8085 | Python FastAPI | AI |

> **Module port:** WMS umbrella = 9101 (per canonical EHB spec)

### 3.2 Service Communication

- **Sync:** REST + GraphQL (gateway), gRPC (inter-service)
- **Async:** Kafka topics + Redis pub/sub
- **Service mesh:** Istio (mTLS, traffic management, observability)

### 3.3 Container Strategy
- Base image: distroless or Alpine
- Multi-stage builds
- Image scanning (Trivy)
- Image signing (Cosign)
- Registry: AWS ECR (private)

---

## 4. Server & Compute

### 4.1 Kubernetes Cluster Setup

| Cluster | Purpose | Node Count | Node Type |
|---|---|---|---|
| wms-prod-primary | Production | 30+ (auto-scale to 100) | m6i.2xlarge |
| wms-prod-ai | AI inference | 8 (auto-scale to 30) | g5.2xlarge (GPU) |
| wms-prod-data | Data services | 12 | r6i.4xlarge (memory-optimized) |
| wms-staging | Staging | 6 | m6i.large |
| wms-dev | Development | 3 | t3.medium |

### 4.2 Pod Resource Defaults

| Service Type | CPU req | CPU lim | Mem req | Mem lim |
|---|---|---|---|---|
| API service | 500m | 2000m | 512Mi | 2Gi |
| Worker | 250m | 1000m | 256Mi | 1Gi |
| AI inference | 2000m | 4000m | 4Gi | 8Gi (+ GPU) |
| Database | 1000m | 4000m | 4Gi | 16Gi |

### 4.3 Auto-scaling
- **HPA (horizontal):** Based on CPU + custom metrics (req/s, latency)
- **VPA (vertical):** For memory-bound workloads
- **Cluster autoscaler:** Adds/removes nodes
- **KEDA:** Event-driven scaling for queue workers

---

## 5. Database Infrastructure

### 5.1 Database Map

| DB | Use Case | Tech | Size Y2 |
|---|---|---|---|
| Operational | Patient/doctor/transactions | MongoDB (via DocumentDB) | 200 TB |
| Cache | Sessions, hot data | Redis (ElastiCache) | 50 GB RAM |
| OLAP/Analytics | Dashboards, reports | ClickHouse | 100 TB |
| Search | Doctor/service search | Elasticsearch | 10 TB |
| Time-series | Metrics, logs | Prometheus + InfluxDB | 50 TB |
| Object | Reports, images | S3 | Unlimited |
| Blockchain | CRB ledger | BSC + Mosaic | Linear |

### 5.2 Replication & HA

- **MongoDB:** 3-node replica set per region + cross-region replica
- **Redis:** Cluster mode with replicas, automatic failover
- **ClickHouse:** Replicated MergeTree, ZooKeeper for coordination
- **Elasticsearch:** Primary + replica shards across AZs

### 5.3 Database Operations

- **Migrations:** Versioned, reviewed, tested in staging first
- **Schema changes:** Zero-downtime (expand-contract pattern)
- **Backups:** Continuous (PITR) + daily full + weekly archive
- **Connection pooling:** PgBouncer / built-in pooling

---

## 6. AI Infrastructure

### 6.1 Inference Stack

| Component | Tool |
|---|---|
| Model serving | NVIDIA Triton + TorchServe |
| Model registry | MLflow |
| Feature store | Feast |
| Vector DB | Pinecone or pgvector |
| Workflow orchestration | Kubeflow + Airflow |
| Experiment tracking | Weights & Biases |

### 6.2 GPU Strategy
- **Inference:** g5.2xlarge instances (NVIDIA A10G)
- **Training (occasional):** p4d.24xlarge (8× A100)
- **GPU sharing:** Time-sliced + MIG for smaller models
- **Cost optimization:** Spot instances for training, on-demand for inference

### 6.3 Model Lifecycle
- Training in dev, validation in staging, deployment to prod
- Canary rollout: 5% → 25% → 100%
- A/B testing infrastructure
- Auto-rollback on accuracy drop

### 6.4 LLM/External AI
- For symptom checker enhancements: Anthropic Claude API + OpenAI as backup
- Self-hosted models (Llama, etc.) for cost-sensitive workloads
- Strict patient data masking before any external API call

---

## 7. Networking & CDN

### 7.1 Network Architecture

```
Internet
   │
   ▼
[Cloudflare CDN + WAF + DDoS]
   │
   ▼
[AWS Route 53 → ALB]
   │
   ▼
[Istio Ingress Gateway]
   │
   ▼
[Kubernetes Services / Pods]
   │
   ▼
[Internal Services + DBs (private subnets)]
```

### 7.2 VPC Design
- **Public subnets:** Load balancers, NAT gateways only
- **Private subnets:** All compute, databases
- **Isolated subnets:** Sensitive workloads (payments, audit)
- **VPC peering:** For DR region replication
- **Transit Gateway:** For multi-region

### 7.3 CDN Strategy
- **Static assets** (images, JS, CSS): Cloudflare
- **API caching:** Selective (public endpoints only)
- **Images:** On-the-fly resize via Cloudflare Images
- **Video:** Cloudflare Stream (for telehealth recordings)

### 7.4 DNS
- Route 53 primary
- Health-check-based routing
- Geo-routing for region selection
- Failover routing for DR

---

## 8. DevOps Pipeline

### 8.1 CI/CD Stack

| Stage | Tool |
|---|---|
| Source control | GitHub |
| CI | GitHub Actions |
| Container build | Docker BuildKit + BuildX |
| Image scan | Trivy + Snyk |
| Image registry | AWS ECR |
| GitOps | ArgoCD |
| IaC | Terraform + Helm |
| Secrets | External Secrets Operator + AWS Secrets Manager |
| Policy enforcement | OPA Gatekeeper |

### 8.2 Pipeline Stages

```
PR opened
  ↓
Lint + Unit tests + SAST
  ↓
Build container + scan
  ↓
Push to ECR (PR tag)
  ↓
Deploy to ephemeral env (review app)
  ↓
Integration tests
  ↓
PR merged → main
  ↓
Tag release (semver)
  ↓
ArgoCD detects change
  ↓
Deploy to staging
  ↓
Smoke tests + E2E
  ↓
Manual approval (for prod)
  ↓
Canary deploy to prod (5%)
  ↓
Monitor metrics 30 min
  ↓
Progressive rollout (25% → 50% → 100%)
  ↓
Auto-rollback on alert
```

### 8.3 Branching Strategy
- **Trunk-based development**
- **main** = always deployable
- Feature branches short-lived (<3 days)
- Tags for releases (semver)

### 8.4 Release Cadence
- **Patch:** Anytime (with canary)
- **Minor:** Twice weekly
- **Major:** Monthly with announcement

---

## 9. Monitoring & Observability

### 9.1 Three Pillars

| Pillar | Tool |
|---|---|
| **Metrics** | Prometheus + Grafana |
| **Logs** | Loki / OpenSearch + Fluent Bit |
| **Traces** | Jaeger / AWS X-Ray (OpenTelemetry) |

### 9.2 SLI/SLO Framework

| Service | SLI | SLO |
|---|---|---|
| API gateway | Availability | 99.95% |
| Patient API | p95 latency | <200ms |
| Doctor API | p95 latency | <300ms |
| Emergency dispatch | p99 latency | <1s |
| AI symptom checker | Availability | 99.9% |
| Payment | Success rate | >99.9% |

### 9.3 Alerting

- **PagerDuty** for on-call rotation
- **Slack** for non-critical alerts
- **Email** for daily summaries
- **SMS** for critical (founder + ops manager)

Alert hygiene rules:
- No noisy alerts (must be actionable)
- Runbook linked for every alert
- Weekly review of alert volume

### 9.4 Synthetic Monitoring
- **Datadog Synthetic** for end-to-end user journeys
- Critical paths tested every 5 min
- Multi-region probes

---

## 10. Backup & Storage Strategy

### 10.1 Backup Tiers

| Tier | Frequency | Retention | Storage |
|---|---|---|---|
| **Hot** (continuous) | Real-time WAL | 7 days | RDS PITR / DocumentDB PITR |
| **Daily snapshot** | Daily | 30 days | S3 |
| **Weekly archive** | Weekly | 1 year | S3 Standard-IA |
| **Monthly archive** | Monthly | 7 years | S3 Glacier |
| **Audit logs** | Real-time | 10 years | S3 Glacier Deep Archive (immutable) |

### 10.2 Backup Testing
- **Weekly** restore drill (random DB)
- **Monthly** full DR restore test
- **Quarterly** end-to-end DR drill (full failover)

### 10.3 Object Storage Classes
- **Reports/images** (frequent access): S3 Standard
- **Reports >90 days old**: S3 IA (auto-tiered)
- **Audit/compliance**: Glacier Deep Archive (immutable, cheaper)

---

## 11. Security Infrastructure

> **Cross-reference:** Phase 10 Security & Compliance for detailed security policies.

### 11.1 Network Security
- **WAF:** Cloudflare + AWS WAF
- **DDoS:** Cloudflare + AWS Shield Advanced
- **Bastion:** SSM Session Manager (no SSH)
- **VPN:** AWS Client VPN for staff access

### 11.2 Identity & Access
- **Workforce:** AWS SSO + Okta
- **Customers:** Cognito + custom JWT
- **Service-to-service:** mTLS via Istio
- **Secrets:** Secrets Manager + automatic rotation

### 11.3 Encryption
- **At rest:** AES-256 (KMS-managed keys)
- **In transit:** TLS 1.3 only
- **Field-level:** PHI fields encrypted with separate keys
- **Backups:** Encrypted with separate KMS key

### 11.4 Compliance Tooling
- **Cloud security posture:** AWS Security Hub + Wiz
- **Container security:** Falco
- **Audit:** CloudTrail (immutable, separate account)
- **Data classification:** Macie for S3

---

## 12. Scaling Architecture

### 12.1 Scaling Dimensions

| Dimension | Strategy |
|---|---|
| **Vertical** | Larger instances (DBs primarily) |
| **Horizontal** | More pods/nodes (stateless services) |
| **Sharding** | DB partitioning by tenant/region |
| **Read replicas** | For read-heavy workloads |
| **Caching** | Multi-tier (CDN → Redis → app cache) |

### 12.2 Bottleneck Anticipation

| Component | Bottleneck | Mitigation |
|---|---|---|
| MongoDB writes | Single-master writes | Sharding by patient_id ranges |
| AI inference | GPU saturation | Batch inference + autoscale |
| Notification | Throughput | Queue + worker pool scale |
| Payment | Bank API rate limit | Multiple payment gateways |
| Search | Elasticsearch indexing | Async indexing pipeline |

### 12.3 Load Testing
- **k6** for synthetic load tests
- **Pre-launch:** Test 3× expected peak
- **Quarterly:** Re-test for capacity planning

---

## 13. Multi-Country Deployment

### 13.1 Country Rollout Sequence

| Wave | Countries | Year |
|---|---|---|
| 1 | Pakistan | 2026 (current) |
| 2 | UAE, Saudi Arabia | 2027 |
| 3 | Bangladesh, Indonesia, Malaysia | 2027-28 |
| 4 | UK, USA | 2028 |
| 5 | EU expansion | 2029+ |

### 13.2 Per-Country Customization

| Aspect | Customization |
|---|---|
| Data residency | Country-specific region (regulatory) |
| Language | Localization layer |
| Payment methods | Local gateways (e.g., JazzCash for PK, Stripe for US) |
| Regulatory | Country-specific compliance modules |
| Currency | Multi-currency wallet |
| Tax | Country tax engine |

### 13.3 Data Sovereignty
- Patient PHI stays in country of origin (regulatory compliance)
- Aggregate/anonymized data can cross borders
- HQ access via federated query (data-in-place)

---

## 14. Disaster Recovery

### 14.1 RTO/RPO Targets

| Tier | RTO | RPO | Examples |
|---|---|---|---|
| **Tier 1 (Critical)** | 1 hour | 5 min | Payment, Emergency, Patient records |
| **Tier 2 (Important)** | 4 hours | 1 hour | Appointments, Notifications |
| **Tier 3 (Standard)** | 24 hours | 4 hours | Reports, Analytics |
| **Tier 4 (Bulk)** | 72 hours | 24 hours | Archives |

### 14.2 DR Scenarios Planned For

| Scenario | Response |
|---|---|
| Single AZ failure | Auto-failover (AWS multi-AZ) |
| Single region failure | Manual failover to GCP DR (1 hr) |
| Database corruption | PITR restore |
| Cyberattack/ransomware | Restore from immutable backups |
| Data center fire | Region failover |
| Cloud provider outage | Multi-cloud failover |

### 14.3 DR Drills
- **Tabletop:** Monthly
- **Partial:** Quarterly (one service)
- **Full:** Semi-annually (region failover)
- **Surprise:** Annually (chaos engineering)

### 14.4 Communication During DR
- Status page (status.ehb.health)
- SMS to ops team
- Customer notification protocol
- Regulator notification (if PHI affected)

---

## 15. Cost Management

### 15.1 Budget Allocation (Y2 estimate)

| Category | Monthly $ | % |
|---|---|---|
| Compute (EKS, EC2) | 25K | 30% |
| Storage (S3, EBS) | 10K | 12% |
| Database (RDS, DocDB) | 15K | 18% |
| AI/GPU | 12K | 14% |
| Networking (CDN, transfer) | 8K | 10% |
| Monitoring/Security | 5K | 6% |
| Other (DR, backups) | 8K | 10% |
| **Total** | **~83K** | **100%** |

### 15.2 Cost Optimization Tactics
- Spot/Savings Plans/Reserved Instances (target 70% non-on-demand)
- Right-sizing reviews monthly
- Unused resource cleanup automation
- S3 lifecycle policies
- AI inference batching
- CDN cache hit rate optimization

### 15.3 Cost Allocation (Showback)
- Tag everything: `service`, `team`, `environment`, `franchise_region`
- Per-team monthly cost report
- Per-franchise infra cost (for accurate revenue split calculation)

---

## 16. Open Questions

| # | Question | Owner | Priority |
|---|---|---|---|
| 1 | AWS vs GCP primary — finalize choice | CTO + Founder | High |
| 2 | Multi-cloud or single-cloud — cost vs resilience tradeoff | CTO | High |
| 3 | Self-host LLMs or rely on APIs | AI lead | Medium |
| 4 | Service mesh — Istio or Linkerd | Platform | Medium |
| 5 | DR cloud — GCP confirmed or alternatives? | CTO | Medium |
| 6 | Pakistan-specific data residency — local DC needed? | Legal | High |
| 7 | Edge computing for emergency dispatch (lower latency)? | Architecture | Low |

---

## 📌 Document Metadata

```yaml
module: WMS
phase: 12
phase_name: Infrastructure & DevOps
status: LOCKED
locked_date: 2026-05-07
canonical_facts_used:
  - WMS umbrella port 9101
  - Microservice port pattern (Web 3000, API 5000, AI 8080)
  - Mongo 27017, Redis 6379
  - 5 AI modules (need GPU infra)
  - Blockchain BSC → Mosaic → Polkadot (ledger infra)
cloud_strategy: AWS primary + GCP DR + Cloudflare edge
microservices_count: 18 core
SLO_target: 99.95% availability
RTO_target: 1 hour (Tier 1)
RPO_target: 5 min (Tier 1)
related_phases: [Phase 6 Database, Phase 7 AI, Phase 9 API, Phase 10 Security, Phase 14 Deployment]
```

---

**End of Phase 12 Deliverable** · WMS Infrastructure & DevOps Architecture v1.0 · 🔒 LOCKED 2026-05-07
