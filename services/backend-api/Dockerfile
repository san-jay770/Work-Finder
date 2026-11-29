FROM node:20-alpine AS builder

WORKDIR /app

# Copy root manifest and workspaces
COPY package*.json ./
COPY services/backend-api/package*.json ./services/backend-api/
COPY packages/shared-types ./packages/shared-types/

RUN npm install --workspace=services/backend-api --legacy-peer-deps

COPY services/backend-api ./services/backend-api/

RUN cd services/backend-api && npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
COPY services/backend-api/package*.json ./services/backend-api/
RUN npm install --workspace=services/backend-api --omit=dev --legacy-peer-deps

COPY --from=builder /app/services/backend-api/dist ./services/backend-api/dist
COPY --from=builder /app/services/backend-api/src ./services/backend-api/src

EXPOSE 4000

CMD ["node", "services/backend-api/dist/index.js"]
