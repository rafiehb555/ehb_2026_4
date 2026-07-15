# GitHub Org + DigitalOcean Setup Guide · v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Owner:** Founder (Muhammad Rafi)
> **Time:** 60-90 minutes total
> **Deadline:** Before W1 starts (May 7) — TODAY
> **Use:** Step-by-step founder execution

---

## ⏱ TOTAL TIME · ~90 minutes

| Step | Time |
|------|:----:|
| 1. GitHub Org create | 10 min |
| 2. GitHub Org settings | 15 min |
| 3. 4 repos create | 15 min |
| 4. Branch protection | 10 min |
| 5. DigitalOcean account | 10 min |
| 6. DO droplet create | 15 min |
| 7. DO Spaces (storage) | 5 min |
| 8. DO firewall | 10 min |
| **TOTAL** | **90 min** |

---

# 🐙 PART 1 · GITHUB ORGANIZATION SETUP

## Step 1.1 · Create GitHub Org (10 min)

1. Go to **https://github.com/account/organizations/new**
2. Choose: **Free plan** (sufficient for Phase 1 · upgrade Phase 2 to Team plan when team grows)
3. Organization account name: **`ehb-tech`**
4. Contact email: **`ehb.rafi.mr@gmail.com`**
5. This organization belongs to: **My personal account** (founder owned)
6. Click **Next** · skip optional Q&A · **Submit**

✅ **Output:** GitHub Org `https://github.com/ehb-tech` exists

---

## Step 1.2 · Org Settings (15 min)

Navigate to: `https://github.com/ehb-tech/settings`

### Profile
- [ ] **Logo:** Upload EHB logo (or placeholder for now)
- [ ] **Description:** "EHB Technologies · AI-Native Multi-Industry Super-App · Pakistan"
- [ ] **URL:** `https://ehb-tech.com` (placeholder · update when domain ready)
- [ ] **Location:** "Pakistan"
- [ ] **Email (public):** Leave empty for now

### Member privileges
- [ ] **Base permissions:** Read (devs get explicit repo access)
- [ ] **Repository creation:** Members allowed (so devs can spin up branches)
- [ ] **Repository forking:** Disabled (security)
- [ ] **Default repository permission:** Read

### Security
- [ ] Enable **2FA enforcement** for org (security · founder + devs use 2FA)
- [ ] **Verified domains:** Skip Phase 1 (do Phase 2 when ehb-tech.com live)

### Audit Log
- [ ] **Enable audit log** (track all org changes)

---

## Step 1.3 · Create 4 Repositories (15 min)

For each repo · go to: `https://github.com/organizations/ehb-tech/repositories/new`

### Repo 1 · `ehb-monorepo` (main project)

```
Name: ehb-monorepo
Description: EHB Technologies super-app · Phase 1 monorepo
Visibility: 🔒 Private
Initialize with:
  ✅ README.md
  ✅ .gitignore (Node template)
  ✅ License: Proprietary (custom)
Default branch: main
```

### Repo 2 · `ehb-infra` (DevOps + cloud configs)

```
Name: ehb-infra
Description: EHB infrastructure · Docker · CI/CD · DO configs · scripts
Visibility: 🔒 Private
Initialize with: README · .gitignore (None)
Default branch: main
```

### Repo 3 · `ehb-docs` (founder docs · canonicals · public-facing)

```
Name: ehb-docs
Description: EHB canonical documentation · investor materials · legal
Visibility: 🔒 Private (Phase 2 may publish parts)
Initialize with: README · .gitignore (None)
Default branch: main
```

### Repo 4 · `ehb-mobile` (Phase 2 React Native · placeholder)

```
Name: ehb-mobile
Description: EHB Mobile App · React Native · Phase 2 build
Visibility: 🔒 Private
Initialize with: README
Default branch: main
```

---

## Step 1.4 · Branch Protection (10 min)

For `ehb-monorepo` and `ehb-infra` — go to: 
`https://github.com/ehb-tech/<repo>/settings/branches`

### Add Rule for `main` branch:
- [ ] **Require pull request reviews before merging**
  - Required approvals: **1**
  - Dismiss stale approvals on new push: ✅
- [ ] **Require status checks to pass**
  - Require branches up to date: ✅
  - Status checks (add when CI live): `tests` · `lint` · `build`
- [ ] **Require conversation resolution before merging:** ✅
- [ ] **Require signed commits:** Skip Phase 1 (Phase 2 add)
- [ ] **Include administrators:** ✅ (founder also follows rules)
- [ ] **Allow force pushes:** ❌ (NEVER)
- [ ] **Allow deletions:** ❌ (NEVER)

---

## Step 1.5 · CODEOWNERS File (5 min · in ehb-monorepo)

After repo created · add `.github/CODEOWNERS`:

```
# EHB CODEOWNERS · who reviews what
# Format: <pattern> @username

# Default · all PRs need founder review (Phase 1)
* @rafi-ehb

# Backend (Phase 2 · when backend dev added)
# /services/api/ @backend-dev-username

# Frontend (Phase 2 · when frontend dev added)
# /apps/web/ @frontend-dev-username

# Critical files · ALWAYS founder review
/services/api/src/services/stlService.js @rafi-ehb
/services/api/src/services/settlementService.js @rafi-ehb
/ehb-info/0-index/CHANGE-LOG.md @rafi-ehb
/ehb-info/0-index/EHB-MASTER-MISSION-LOCK-V1.md @rafi-ehb
/CLAUDE.md @rafi-ehb
```

⚠ Replace `@rafi-ehb` with your actual GitHub username after Org creation.

---

## Step 1.6 · Invite Devs (when hired)

When 3 devs hired · go to: `https://github.com/orgs/ehb-tech/people`

For each dev:
- [ ] Click **Invite member**
- [ ] Email or GitHub username
- [ ] Role: **Member** (not Owner)
- [ ] Send invitation

After devs accept:
- [ ] Add each to relevant repo as **Write** access (NOT admin)
- [ ] Update CODEOWNERS file
- [ ] Backend Dev → ehb-monorepo + ehb-infra
- [ ] Frontend Dev → ehb-monorepo
- [ ] UI/UX Designer → ehb-docs (read · upload Figma exports)

---

# ☁️ PART 2 · DIGITALOCEAN SETUP

## Step 2.1 · Create DigitalOcean Account (10 min)

1. Go to **https://www.digitalocean.com/**
2. Click **Sign Up** · use `ehb.rafi.mr@gmail.com`
3. Verify email
4. Add payment method (credit card or PayPal)
5. **Referral bonus:** If anyone refers you · USD 200 free credit (60 days)

✅ **Output:** DO account active

---

## Step 2.2 · Create Production Droplet (15 min)

Go to: `https://cloud.digitalocean.com/droplets/new`

### Configuration

| Setting | Value |
|---------|-------|
| **Region** | Bangalore (closest to Pakistan · ~50ms latency) OR Frankfurt (EU backup) |
| **Image** | Ubuntu 24.04 (LTS) x64 |
| **Plan** | Basic · Shared CPU |
| **CPU options** | Regular (Intel/AMD) |
| **Size** | $48/mo · 4 vCPU · 8 GB RAM · 160 GB SSD · 5 TB bandwidth |
| **Authentication** | SSH Key (NOT password · more secure) |
| **Hostname** | `ehb-prod-pk-1` |
| **Tags** | `production`, `pakistan`, `phase-1` |
| **Backups** | ✅ Enable (USD 9.60/mo · highly recommended) |
| **Monitoring** | ✅ Enable (free) |
| **IPv6** | ✅ Enable |

### SSH Key Setup
On your local computer (founder's laptop):
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "ehb-founder@ehb-tech.com"

# Display public key
cat ~/.ssh/id_ed25519.pub
# Copy this entire string starting with "ssh-ed25519 AAAA..."
```

Paste into DO **Add SSH Key** field · name it `ehb-founder-laptop`.

### Click **Create Droplet**

✅ **Output:**
- Droplet IP: `<x.x.x.x>` (note this · need for next steps)
- SSH login: `ssh root@<droplet-ip>`

---

## Step 2.3 · Create DO Spaces (Object Storage) (5 min)

Go to: `https://cloud.digitalocean.com/spaces/new`

| Setting | Value |
|---------|-------|
| **Region** | Bangalore (same as droplet) |
| **Space Name** | `ehb-prod-uploads` |
| **CDN** | ✅ Enable (free) |
| **File Listing** | Restrict (only via API) |
| **Cost** | USD 5/mo · 250 GB · 1 TB outbound |

### Create Spaces Access Key
Go to: `https://cloud.digitalocean.com/account/api/spaces`
- Click **Generate New Key**
- Name: `ehb-prod-spaces`
- Permissions: Full access (or read-write to specific Space)
- Save **Access Key + Secret** · paste into `.env` later

✅ **Output:** Spaces bucket `ehb-prod-uploads` ready · keys stored

---

## Step 2.4 · DO Firewall (10 min)

Go to: `https://cloud.digitalocean.com/networking/firewalls/new`

### Configuration

**Name:** `ehb-prod-firewall`

**Inbound Rules:**

| Type | Protocol | Port Range | Sources |
|------|----------|------------|---------|
| HTTP | TCP | 80 | All IPv4 + IPv6 |
| HTTPS | TCP | 443 | All IPv4 + IPv6 |
| SSH | TCP | 22 | Your IP only (look up your IP at whatismyip.com) |
| Custom (Postgres) | TCP | 5432 | Droplet IP only (loopback) |
| Custom (Redis) | TCP | 6379 | Droplet IP only |

**Outbound Rules:** Allow all (default)

**Applied to:** Droplet `ehb-prod-pk-1`

### ⚠ IMPORTANT · SSH IP rule

Currently SSH allows ONLY your home/office IP. If you change network (cafe · travel · phone hotspot) · update this rule OR you'll lock yourself out.

For mobile founders: consider **DO API key for emergency SSH unblocking**.

---

## Step 2.5 · Initial Droplet Setup (run via SSH)

On your local computer:

```bash
# SSH into droplet
ssh root@<droplet-ip>

# Update OS
apt update && apt upgrade -y

# Set hostname
hostnamectl set-hostname ehb-prod-pk-1

# Create non-root user (Backend Dev will use this)
adduser ehb-deploy
usermod -aG sudo ehb-deploy

# Setup SSH for ehb-deploy
mkdir -p /home/ehb-deploy/.ssh
cp ~/.ssh/authorized_keys /home/ehb-deploy/.ssh/
chown -R ehb-deploy:ehb-deploy /home/ehb-deploy/.ssh
chmod 700 /home/ehb-deploy/.ssh
chmod 600 /home/ehb-deploy/.ssh/authorized_keys

# Disable root SSH (security)
sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
systemctl restart sshd

# Logout · re-login as ehb-deploy
exit
ssh ehb-deploy@<droplet-ip>
```

The full automation script (Node 20 · PostgreSQL · Redis · Nginx · PM2) is in:
`/sessions/jolly-charming-dirac/mnt/ehb_2026_3/ehb-info/11-franchise/_planning/DO-CLOUD-INIT-SCRIPT.md`

(See Item #6 · Backend Dev W1 day-1)

---

# 🔑 PART 3 · CREDENTIALS VAULT

Save these credentials in a SAFE place (1Password · Bitwarden · or encrypted notes):

```
GitHub Org:
  Username: <your GH username>
  Password: <strong>
  2FA: Enabled
  Personal Access Token: Generate after Org created (for CI/CD)

DigitalOcean:
  Email: ehb.rafi.mr@gmail.com
  Password: <strong>
  2FA: Enabled
  API Token: Generate · save · used by deploy scripts
  Spaces Access Key: <generated>
  Spaces Secret Key: <generated>

Droplet:
  IP: <x.x.x.x>
  Root password: (not used · SSH key only)
  ehb-deploy user: SSH key auth
  Backup retention: 7 days (auto)
```

⚠ **NEVER commit these to GitHub** · use `.env` files (gitignored) · or DO Secrets · or 1Password.

---

# ✅ COMPLETION CHECKLIST

After 90 minutes you should have:

- [ ] GitHub Org `ehb-tech` created
- [ ] 4 repos created (`ehb-monorepo` · `ehb-infra` · `ehb-docs` · `ehb-mobile`)
- [ ] Branch protection on `main`
- [ ] CODEOWNERS file in `ehb-monorepo`
- [ ] DigitalOcean account active
- [ ] Production droplet running (`ehb-prod-pk-1` · 4vCPU · 8GB · 160GB · Ubuntu 24)
- [ ] DO Spaces bucket `ehb-prod-uploads` ready
- [ ] DO Firewall configured
- [ ] SSH access working as `ehb-deploy` user
- [ ] All credentials saved in vault
- [ ] **Estimated cost:** ~USD 65/month (droplet $48 + Spaces $5 + backups $9.60 + monitoring $0)

---

# 🚀 NEXT STEP

Once setup is done · share these with Backend Dev (when hired):

1. GitHub Org invite (Backend Dev as Member)
2. Droplet IP (for them to test SSH)
3. Spaces access keys (paste into `.env`)
4. Domain name when ready (Phase 2)

Backend Dev W1-T01 (repo bootstrap) starts on this infrastructure.

---

# 🆘 TROUBLESHOOTING

### "GitHub Org name `ehb-tech` is taken"
Try: `ehb-technologies` · `ehb-tech-pk` · `ehb-pk` · `ehbofficial`

### "DO charging too much"
Phase 1 budget: ~USD 65/mo
- Skip backups initially (save $9.60/mo · risk)
- Smaller droplet ($24/mo · 2vCPU · 4GB · slower but works)
- Monitor in $/CPU usage

### "SSH locked out (changed network)"
Use DO web console:
1. Login DO dashboard
2. Click droplet · Console
3. Login as ehb-deploy via password (need to set one as backup)
4. Update firewall to add new IP

### "Droplet down · pilot at risk"
- DO has 99.99% SLA
- Backups enabled (1-click restore)
- Phase 2: Add load balancer + 2nd droplet (HA)

---

## 🔗 BINDING REFERENCES

- `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section J (DO architecture)
- `EHB-PRIORITY-BUILD-ORDER.md` v1.0 (W1 setup)
- `EHB-INTEGRATIONS.md` (Round 16 · DO + AWS SES + Local SMS)
- `_planning/W1-FOUNDATION-TICKETS.md` (W1-T01 first task uses this infra)
- `_planning/DO-CLOUD-INIT-SCRIPT.md` (Item #6 · automated provisioning)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.1 · Item #4)** — Created. GitHub Org · 4 repos · branch protection · CODEOWNERS · DigitalOcean account · droplet · Spaces · firewall · SSH · credentials vault · troubleshooting.

---

*GitHub + DO Setup Guide · LOCKED 2026-05-08 · "90 minutes to production-ready infrastructure."*
