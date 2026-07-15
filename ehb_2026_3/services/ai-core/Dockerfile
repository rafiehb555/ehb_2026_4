# EHB AI Core service — handles all LLM routing + agent mode
FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY services/ai-core/package.json services/ai-core/
COPY services/ai-modules/package.json services/ai-modules/
RUN pnpm install --filter @ehb/ai-core... --frozen-lockfile

FROM node:20-alpine AS runtime
RUN apk add --no-cache tini && addgroup -S ehb && adduser -S ehb -G ehb
WORKDIR /app

ENV NODE_ENV=production
ENV AI_CORE_PORT=8080
ENV NODE_OPTIONS="--enable-source-maps --max-old-space-size=1024"

COPY --from=deps --chown=ehb:ehb /app/node_modules ./node_modules
COPY --from=deps --chown=ehb:ehb /app/services/ai-core/node_modules ./services/ai-core/node_modules
COPY --chown=ehb:ehb services/ai-core ./services/ai-core
COPY --chown=ehb:ehb services/ai-modules ./services/ai-modules
COPY --chown=ehb:ehb pnpm-workspace.yaml package.json ./

USER ehb
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget --quiet --spider http://localhost:8080/health || exit 1

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "services/ai-core/index.js"]
