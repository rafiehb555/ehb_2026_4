# EHB API service — Phase 4 production image
# Multi-stage build · pnpm workspace-aware · ~120MB final
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate

# Copy workspace manifests (api + shared packages it imports)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY services/api/package.json services/api/
COPY services/ai-modules/package.json services/ai-modules/

# Install only api workspace + its peer deps
RUN pnpm install --filter @ehb/api... --frozen-lockfile

# ---------- runtime ----------
FROM node:20-alpine AS runtime
RUN apk add --no-cache tini && addgroup -S ehb && adduser -S ehb -G ehb
WORKDIR /app

ENV NODE_ENV=production
ENV API_PORT=5000
ENV NODE_OPTIONS="--enable-source-maps --max-old-space-size=512"

COPY --from=deps --chown=ehb:ehb /app/node_modules ./node_modules
COPY --from=deps --chown=ehb:ehb /app/services/api/node_modules ./services/api/node_modules
COPY --chown=ehb:ehb services/api ./services/api
COPY --chown=ehb:ehb services/ai-modules ./services/ai-modules
COPY --chown=ehb:ehb pnpm-workspace.yaml package.json ./

USER ehb
EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget --quiet --spider http://localhost:5000/api/health || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "services/api/src/index.js"]
