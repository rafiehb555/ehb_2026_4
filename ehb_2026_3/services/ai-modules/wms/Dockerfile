# WMS Health & Diagnosis — standalone microservice
# Phase 4 split sample. Repeat pattern for OLS, HPS, JPS, GSM, FRX.
FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY services/ai-modules/package.json services/ai-modules/
RUN pnpm install --filter @ehb/ai-modules... --frozen-lockfile

FROM node:20-alpine AS runtime
RUN apk add --no-cache tini && addgroup -S ehb && adduser -S ehb -G ehb
WORKDIR /app
ENV NODE_ENV=production
ENV WMS_PORT=9101
ENV NODE_OPTIONS="--enable-source-maps --max-old-space-size=512"

COPY --from=deps --chown=ehb:ehb /app/node_modules ./node_modules
COPY --chown=ehb:ehb services/ai-modules ./services/ai-modules

USER ehb
EXPOSE 9101
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget --quiet --spider http://localhost:9101/health || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "services/ai-modules/wms/server.js"]
