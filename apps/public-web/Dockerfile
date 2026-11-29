FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY apps/public-web/package*.json ./apps/public-web/
COPY packages/shared-types ./packages/shared-types/

RUN npm install --workspace=apps/public-web --legacy-peer-deps

COPY apps/public-web ./apps/public-web/

RUN cd apps/public-web && npm run build

FROM nginx:alpine AS runner

COPY --from=builder /app/apps/public-web/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
