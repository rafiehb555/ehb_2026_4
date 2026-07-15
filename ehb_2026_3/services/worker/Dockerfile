# EHB Worker — BullMQ queue consumer · 4 queues
FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY services/worker/package.json services/worker/
COPY services/ai-core/package.json services/ai-core/
RUN pnpm install --filter @ehb/worker... --frozen-lockfile

FROM node:20-alpine AS runtime
RUN apk add --no-cache tini && addgroup -S ehb && adduser -S ehb -G ehb
WORKDIR /app

ENV NODE_ENV=production
ENV NODE_OPTIONS="--enable-source-maps --max-old-space-size=512"

COPY --from=deps --chown=ehb:ehb /app/node_modules ./node_modules
COPY --from=deps --chown=ehb:ehb /app/services/worker/node_modules ./services/worker/node_modules
COPY --chown=ehb:ehb services/worker ./services/worker
COPY --chown=ehb:ehb services/ai-core ./services/ai-core
COPY --chown=ehb:ehb pnpm-workspace.yaml package.json ./

USER ehb

# Worker has no HTTP port — health via Redis ping
HEALTHCHECK --interval=60s --timeout=10s --retries=3 \
  CMD node -e "import('ioredis').then(({default:R})=>{const r=new R(process.env.REDIS_URL||'redis://localhost:6379');r.ping().then(()=>process.exit(0)).catch(()=>process.exit(1))})"

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "services/worker/index.js"]
