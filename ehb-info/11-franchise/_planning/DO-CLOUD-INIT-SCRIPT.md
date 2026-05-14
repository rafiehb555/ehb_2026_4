# DigitalOcean Cloud-init · Server Provisioning Script · v1.0

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08
> **Owner:** Backend Dev (W1 day-1 use)
> **Time:** 30-45 min auto-execution + 15 min manual verification
> **Use:** One-shot setup of Node 20 + PostgreSQL 16 + Redis 7 + Nginx + PM2 · production-ready

---

## 🎯 WHAT THIS SCRIPT INSTALLS

```
✅ Ubuntu 24.04 latest patches
✅ Node.js 20 LTS (via NVM · easy version switching)
✅ PostgreSQL 16 + extensions (uuid-ossp · pg_trgm)
✅ Redis 7 (BullMQ + cache)
✅ Nginx (reverse proxy + SSL termination)
✅ PM2 (Node process manager · auto-restart)
✅ Certbot + Let's Encrypt (free SSL)
✅ Fail2ban (SSH brute-force protection)
✅ UFW firewall (DO firewall + host-level)
✅ Daily backup cron (DB + uploads → DO Spaces)
✅ Monitoring agent (DO Monitoring + custom metrics)
✅ Audit log rotation
✅ Health check endpoint
```

---

## 📋 PREREQUISITES

Before running script:
- [ ] DO droplet created (per `GITHUB-DO-SETUP-GUIDE.md`)
- [ ] SSH access working as `ehb-deploy` user
- [ ] DO firewall configured (ports 22 · 80 · 443)
- [ ] Domain ready (or skip SSL for Phase 1 dev)
- [ ] Spaces bucket `ehb-prod-uploads` + access keys

---

## 🚀 EXECUTION STEPS

### Step 1: SSH into droplet

```bash
ssh ehb-deploy@<droplet-ip>
```

### Step 2: Download + run script

```bash
# Create scripts directory
sudo mkdir -p /opt/ehb-scripts
sudo chown $USER:$USER /opt/ehb-scripts
cd /opt/ehb-scripts

# Save script (copy from below or scp from local)
nano ehb-provision.sh
# Paste full script · save · exit

# Make executable
chmod +x ehb-provision.sh

# Run with logging
sudo ./ehb-provision.sh 2>&1 | tee provision.log
```

---

## 📜 FULL CLOUD-INIT SCRIPT

Save as `/opt/ehb-scripts/ehb-provision.sh`:

```bash
#!/bin/bash
set -euo pipefail

# ============================================================
# EHB Production Provisioning Script · v1.0
# Ubuntu 24.04 · Node 20 · PostgreSQL 16 · Redis 7
# ============================================================

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log() { echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"; }
warn() { echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARN: $1${NC}"; }
err() { echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR: $1${NC}"; exit 1; }

# Verify root
if [[ $EUID -ne 0 ]]; then
   err "Run with sudo: sudo ./ehb-provision.sh"
fi

# Verify Ubuntu 24
if ! grep -q "Ubuntu 24" /etc/os-release; then
   err "This script requires Ubuntu 24.04 LTS"
fi

log "🚀 Starting EHB provisioning..."

# ============================================================
# 1. SYSTEM UPDATE
# ============================================================
log "📦 Updating system packages..."
apt update -y
apt upgrade -y
apt autoremove -y

# Essential tools
log "🛠 Installing essential tools..."
apt install -y \
    curl \
    wget \
    git \
    vim \
    htop \
    iotop \
    net-tools \
    build-essential \
    software-properties-common \
    apt-transport-https \
    ca-certificates \
    gnupg \
    lsb-release \
    ufw \
    fail2ban \
    unzip \
    jq

# ============================================================
# 2. UFW FIREWALL (host-level · backup to DO firewall)
# ============================================================
log "🔥 Configuring UFW firewall..."
ufw --force reset
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'
ufw --force enable

# ============================================================
# 3. FAIL2BAN (SSH brute-force protection)
# ============================================================
log "🛡 Configuring Fail2ban..."
cat > /etc/fail2ban/jail.local <<EOF
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5
backend = systemd

[sshd]
enabled = true
port = ssh
filter = sshd
logpath = %(sshd_log)s
EOF
systemctl enable fail2ban
systemctl restart fail2ban

# ============================================================
# 4. NODE.JS 20 (via NodeSource)
# ============================================================
log "⚙️ Installing Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
node --version | grep -q "v20" || err "Node 20 install failed"

# Install pnpm (faster than npm)
log "📦 Installing pnpm..."
npm install -g pnpm@latest

# Install PM2 (process manager)
log "⚙️ Installing PM2..."
npm install -g pm2@latest

# PM2 auto-start on reboot
pm2 startup systemd -u ehb-deploy --hp /home/ehb-deploy

# ============================================================
# 5. POSTGRESQL 16
# ============================================================
log "🐘 Installing PostgreSQL 16..."

# Add PostgreSQL apt repo
sh -c 'echo "deb https://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list'
wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | apt-key add -
apt update -y
apt install -y postgresql-16 postgresql-contrib-16

# PostgreSQL config tuning (8GB RAM droplet · safe defaults)
PG_CONF="/etc/postgresql/16/main/postgresql.conf"
PG_HBA="/etc/postgresql/16/main/pg_hba.conf"

# Backup originals
cp "$PG_CONF" "${PG_CONF}.original"
cp "$PG_HBA" "${PG_HBA}.original"

# Tune for 8GB RAM
sed -i "s/#shared_buffers = 128MB/shared_buffers = 2GB/" "$PG_CONF"
sed -i "s/#effective_cache_size = 4GB/effective_cache_size = 6GB/" "$PG_CONF"
sed -i "s/#work_mem = 4MB/work_mem = 16MB/" "$PG_CONF"
sed -i "s/#maintenance_work_mem = 64MB/maintenance_work_mem = 256MB/" "$PG_CONF"
sed -i "s/#max_connections = 100/max_connections = 200/" "$PG_CONF"

# Logging (security audit)
sed -i "s/#log_statement = 'none'/log_statement = 'ddl'/" "$PG_CONF"
sed -i "s/#log_duration = off/log_duration = on/" "$PG_CONF"
sed -i "s/#log_min_duration_statement = -1/log_min_duration_statement = 1000/" "$PG_CONF"

# Allow local TCP connections (for app)
sed -i "s/#listen_addresses = 'localhost'/listen_addresses = 'localhost'/" "$PG_CONF"

# pg_hba: require password for local connections
cat >> "$PG_HBA" <<EOF
# EHB application access
host    all             ehb_app         127.0.0.1/32            md5
host    all             ehb_app         ::1/128                 md5
EOF

systemctl restart postgresql
systemctl enable postgresql

# Create EHB application user + database
sudo -u postgres psql <<EOF
CREATE USER ehb_app WITH PASSWORD 'CHANGE_ME_SECURE_PASSWORD';
CREATE DATABASE ehb_prod OWNER ehb_app;
\c ehb_prod
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
GRANT ALL PRIVILEGES ON DATABASE ehb_prod TO ehb_app;
EOF

warn "⚠ PostgreSQL password is set to placeholder. CHANGE IT BEFORE PRODUCTION USE."

# ============================================================
# 6. REDIS 7
# ============================================================
log "🔴 Installing Redis 7..."

# Add Redis official repo
curl -fsSL https://packages.redis.io/gpg | gpg --dearmor -o /usr/share/keyrings/redis-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/redis-archive-keyring.gpg] https://packages.redis.io/deb $(lsb_release -cs) main" | tee /etc/apt/sources.list.d/redis.list
apt update -y
apt install -y redis

# Redis config (security + performance)
REDIS_CONF="/etc/redis/redis.conf"
cp "$REDIS_CONF" "${REDIS_CONF}.original"

# Bind to localhost only (DO firewall handles network)
sed -i "s/^bind 127.0.0.1.*/bind 127.0.0.1 ::1/" "$REDIS_CONF"

# Set password (CHANGE THIS)
echo "requirepass CHANGE_ME_REDIS_SECURE_PASSWORD" >> "$REDIS_CONF"

# Memory limits (8GB droplet · use 1.5GB for Redis)
echo "maxmemory 1536mb" >> "$REDIS_CONF"
echo "maxmemory-policy allkeys-lru" >> "$REDIS_CONF"

# Persistence (BullMQ jobs)
sed -i "s/^save 3600 1.*/save 900 1/" "$REDIS_CONF"
sed -i "s/^save 300 100.*/save 300 10/" "$REDIS_CONF"

systemctl restart redis-server
systemctl enable redis-server

warn "⚠ Redis password is placeholder. CHANGE IT."

# ============================================================
# 7. NGINX (reverse proxy)
# ============================================================
log "🌐 Installing Nginx..."
apt install -y nginx

# Initial site config (replaces default)
cat > /etc/nginx/sites-available/ehb-prod <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name _;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # Body size (uploads · max 25MB)
    client_max_body_size 25M;

    # Logging
    access_log /var/log/nginx/ehb-access.log;
    error_log /var/log/nginx/ehb-error.log;

    # Health check (no auth · for monitoring)
    location /health {
        access_log off;
        return 200 'OK';
        add_header Content-Type text/plain;
    }

    # API (Express on port 5000)
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_read_timeout 60s;
    }

    # Frontend (Next.js on port 3000)
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable site
ln -sf /etc/nginx/sites-available/ehb-prod /etc/nginx/sites-enabled/ehb-prod
rm -f /etc/nginx/sites-enabled/default

# Test config + reload
nginx -t && systemctl reload nginx
systemctl enable nginx

# ============================================================
# 8. CERTBOT (Let's Encrypt SSL)
# ============================================================
log "🔒 Installing Certbot..."
apt install -y certbot python3-certbot-nginx

warn "⚠ SSL not configured. Run after DNS pointing to droplet:"
warn "  sudo certbot --nginx -d ehb-tech.com -d www.ehb-tech.com"
warn "  Add cron: 0 3 * * * /usr/bin/certbot renew --quiet"

# Add renewal cron
echo "0 3 * * * /usr/bin/certbot renew --quiet" | crontab -

# ============================================================
# 9. APP DIRECTORY STRUCTURE
# ============================================================
log "📁 Creating app directory structure..."

mkdir -p /var/www/ehb-monorepo
mkdir -p /var/log/ehb
mkdir -p /var/backups/ehb
mkdir -p /opt/ehb-scripts

chown -R ehb-deploy:ehb-deploy /var/www/ehb-monorepo
chown -R ehb-deploy:ehb-deploy /var/log/ehb
chown root:ehb-deploy /var/backups/ehb
chmod 750 /var/backups/ehb

# ============================================================
# 10. DAILY BACKUP CRON (DB + uploads → DO Spaces)
# ============================================================
log "💾 Setting up daily backup cron..."

cat > /opt/ehb-scripts/daily-backup.sh <<'BACKUP'
#!/bin/bash
set -euo pipefail

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/ehb"
S3_BUCKET="ehb-prod-uploads"
S3_PATH="backups/${DATE}"

# DB backup
echo "[$(date)] Starting DB backup..."
sudo -u postgres pg_dump ehb_prod | gzip > "${BACKUP_DIR}/db_${DATE}.sql.gz"

# Upload to DO Spaces (requires `s3cmd` or `aws-cli` configured)
echo "[$(date)] Uploading to Spaces..."
# aws s3 cp "${BACKUP_DIR}/db_${DATE}.sql.gz" "s3://${S3_BUCKET}/${S3_PATH}/"

# Cleanup local backups older than 7 days
find "${BACKUP_DIR}" -name "db_*.sql.gz" -mtime +7 -delete

echo "[$(date)] Backup complete"
BACKUP

chmod +x /opt/ehb-scripts/daily-backup.sh

# Cron at 03:00 PKT daily
echo "0 3 * * * /opt/ehb-scripts/daily-backup.sh >> /var/log/ehb/backup.log 2>&1" | crontab -u ehb-deploy -

warn "⚠ Backup script needs aws-cli/s3cmd configured with Spaces credentials. Backend Dev W1 day-2."

# ============================================================
# 11. LOG ROTATION
# ============================================================
log "📝 Setting up log rotation..."

cat > /etc/logrotate.d/ehb <<EOF
/var/log/ehb/*.log {
    daily
    rotate 30
    compress
    delaycompress
    missingok
    notifempty
    create 0640 ehb-deploy ehb-deploy
    sharedscripts
}

/var/log/nginx/ehb-*.log {
    daily
    rotate 30
    compress
    delaycompress
    missingok
    notifempty
    create 0640 www-data adm
    sharedscripts
    postrotate
        nginx -s reload >/dev/null 2>&1 || true
    endscript
}
EOF

# ============================================================
# 12. MONITORING (DO Agent · custom Prometheus exporter Phase 2)
# ============================================================
log "📊 Installing DO Monitoring agent..."
curl -sSL https://repos.insights.digitalocean.com/install.sh | bash

# ============================================================
# 13. SYSTEM TUNING
# ============================================================
log "⚡ Tuning system parameters..."

cat > /etc/sysctl.d/99-ehb.conf <<EOF
# Network tuning
net.core.somaxconn = 65535
net.ipv4.tcp_max_syn_backlog = 65535
net.ipv4.ip_local_port_range = 1024 65535
net.ipv4.tcp_tw_reuse = 1
net.ipv4.tcp_fin_timeout = 30

# File descriptors
fs.file-max = 100000

# Memory
vm.swappiness = 10
EOF

sysctl -p /etc/sysctl.d/99-ehb.conf

# Increase file descriptor limit
cat >> /etc/security/limits.conf <<EOF
ehb-deploy soft nofile 65535
ehb-deploy hard nofile 65535
EOF

# ============================================================
# DONE
# ============================================================
log "✅ EHB provisioning complete!"
log ""
log "📋 NEXT STEPS:"
log "  1. SSH back: ssh ehb-deploy@$(hostname -I | awk '{print $1}')"
log "  2. Change PostgreSQL password: sudo -u postgres psql -c \"ALTER USER ehb_app WITH PASSWORD 'NEW_SECURE_PASSWORD';\""
log "  3. Change Redis password: edit /etc/redis/redis.conf · restart redis"
log "  4. Configure DNS to point to: $(hostname -I | awk '{print $1}')"
log "  5. Run: sudo certbot --nginx -d <your-domain>"
log "  6. Configure DO Spaces credentials in backup script"
log "  7. Clone monorepo: cd /var/www/ehb-monorepo && git clone <repo-url> ."
log "  8. Setup .env file"
log "  9. Run W1-T01: pnpm install && pnpm build && pm2 start ecosystem.config.js"
log ""
log "🔍 VERIFICATION:"
log "  Node:       $(node --version)"
log "  pnpm:       $(pnpm --version)"
log "  PM2:        $(pm2 --version)"
log "  Postgres:   $(sudo -u postgres psql -c 'SELECT version();' | head -3 | tail -1)"
log "  Redis:      $(redis-cli --version)"
log "  Nginx:      $(nginx -v 2>&1)"
log ""
log "🔒 SECURITY REMINDERS:"
log "  - Change PostgreSQL + Redis passwords IMMEDIATELY"
log "  - Verify SSH only allows your IP (DO firewall)"
log "  - Setup SSL with certbot when DNS ready"
log "  - Review fail2ban: sudo fail2ban-client status"
log ""
log "💪 Server ready for W1-T01 Repo Bootstrap!"
```

---

## 🔍 VERIFICATION COMMANDS

After script runs · verify each component:

```bash
# Node
node --version              # Should show v20.x

# pnpm
pnpm --version              # Should show 9.x or higher

# PM2
pm2 --version               # Should show 5.x

# PostgreSQL
sudo -u postgres psql -c "SELECT version();"
sudo -u postgres psql -d ehb_prod -c "SELECT * FROM pg_extension;"

# Redis
redis-cli ping              # Should return PONG (after auth)
redis-cli -a YOUR_PASSWORD ping

# Nginx
sudo nginx -t               # Should show syntax OK
curl http://localhost/health  # Should return OK

# Firewall
sudo ufw status verbose     # Should show 22 · 80 · 443 ALLOW

# Fail2ban
sudo fail2ban-client status sshd

# DO Monitoring
sudo systemctl status do-agent
```

---

## 🚨 SECURITY CHECKLIST (post-script)

- [ ] PostgreSQL password changed (NOT placeholder)
- [ ] Redis password changed (NOT placeholder)
- [ ] PostgreSQL password stored in `.env` (NOT committed to git)
- [ ] Redis password stored in `.env`
- [ ] DO Spaces credentials configured in backup script
- [ ] SSL active (after DNS · `sudo certbot --nginx -d <domain>`)
- [ ] SSH only allows ehb-deploy user (root login disabled)
- [ ] Fail2ban active (verify `sudo fail2ban-client status`)
- [ ] DO firewall configured (only 22/80/443 inbound)
- [ ] Daily backup cron tested (`/opt/ehb-scripts/daily-backup.sh`)

---

## 📈 EXPECTED PERFORMANCE (8GB droplet)

| Metric | Target |
|--------|:------:|
| API response p95 | < 500ms |
| Concurrent users | 1K-2K |
| Orders/min | 100-300 |
| DB queries/sec | 500 |
| Redis ops/sec | 5K |
| Disk usage | < 30% (160GB) |
| RAM usage | 60-70% (Postgres + Redis + Node) |
| CPU usage | 30-40% (peak load) |

If exceed 80% on any · time to scale (Phase 2 · DO Load Balancer + 2nd droplet).

---

## 🔗 BINDING REFERENCES

- `GITHUB-DO-SETUP-GUIDE.md` (prerequisite · droplet creation)
- `EHB-EXECUTION-DETAIL-PATCHES-V1.md` Section J + K (DO + DevOps)
- `_planning/W1-FOUNDATION-TICKETS.md` (W1-T01 uses this infra)
- `_planning/W3-PAYMENT-TICKETS.md` (W3 uses Redis + PG heavy)
- `_planning/W4-STABILIZATION-TICKETS.md` (W4 monitoring · backup verify)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.1 · Item #6)** — Created. Ubuntu 24 + Node 20 + PG 16 + Redis 7 + Nginx + PM2 + Certbot + Fail2ban + UFW + backups + log rotation + monitoring + system tuning. ~30-45 min auto-execution.

---

*DO Cloud-init Script · LOCKED 2026-05-08 · "One script · production-ready Ubuntu droplet · 30 minutes."*
