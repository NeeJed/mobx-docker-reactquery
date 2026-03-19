FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
RUN npm list --depth=0
RUN npm audit --audit-level=high
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

RUN adduser -D appuser
USER appuser

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
ENV NODE_ENV=production
ENV PORT=3000
LABEL maintainer="belugin-denis2@rambler.ru" version="1.0"
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 CMD curl -f http://localhost:${PORT} || exit 1
EXPOSE 3000
ENTRYPOINT ["npm", "start"]
CMD []