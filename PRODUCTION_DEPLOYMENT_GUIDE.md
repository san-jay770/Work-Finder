# Work Finder — Production Server & Cloud Deployment Guide
**Architecture:** Distributed Microservices / Monorepo Containerization | **Release Target:** v1.0.0

---

## 1. Production Topology & Stack

The Work Finder backend infrastructure consists of three containerized services and a spatial database:
- **Web Frontend (`apps/public-web`):** Static SPA hosted on Cloudflare Pages, AWS CloudFront + S3, or Nginx.
- **Core Backend API (`services/backend-api`):** Express + TypeScript runtime on Port 4000.
- **AI Intelligence Service (`services/ai-service`):** Python 3.11 + FastAPI runtime on Port 8000.
- **Database:** PostgreSQL 16 with PostGIS extension enabled.

---

## 2. Infrastructure Setup: PostgreSQL + PostGIS

### Step 2.1: Provision Managed Database (AWS RDS / GCP Cloud SQL / Supabase)
Ensure the database has PostGIS extensions installed:
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
```

### Step 2.2: Apply Production Migrations
Run from `services/backend-api`:
```bash
# Using Prisma Migrate
npx prisma migrate deploy

# Or directly applying the complete schema
psql -h <DB_HOST> -U <DB_USER> -d <DB_NAME> -f ../../infrastructure/database/migrations/001_complete_Work Finder_schema.sql
```

---

## 3. Docker Compose Production Deployment

The repository includes a production multi-container setup in `infrastructure/docker/docker-compose.yml`.

### Step 3.1: Environment File (`.env.production`)
Create `.env.production` at the project root:
```env
NODE_ENV=production
PORT=4000
DATABASE_URL="postgresql://Work Finder_admin:STRONG_PASSWORD@db:5432/Work Finder_db?schema=public"
JWT_SECRET="YOUR_CRYPTOGRAPHICALLY_SECURE_JWT_SECRET_MIN_64_CHARS"
SMS_PROVIDER="msg91"
MSG91_AUTH_KEY="YOUR_MSG91_KEY"
RAZORPAY_KEY_ID="rzp_live_XXXXXXXXXXXX"
RAZORPAY_KEY_SECRET="YOUR_RAZORPAY_SECRET"
AWS_S3_BUCKET="Work Finder-production-uploads"
AWS_ACCESS_KEY_ID="YOUR_AWS_KEY"
AWS_SECRET_ACCESS_KEY="YOUR_AWS_SECRET"
AWS_REGION="ap-south-1"
CORS_ORIGIN="https://Work Finder.in,https://admin.Work Finder.in"
```

### Step 3.2: Build and Launch Containers
```bash
cd infrastructure/docker
docker compose -f docker-compose.yml --env-file ../../.env.production up -d --build
```

### Step 3.3: Verify Container Health
```bash
docker compose ps
curl -I http://localhost:4000/health
```
Response must return `HTTP/1.1 200 OK` with JSON `{"status":"OK","database":"connected","timestamp":"..."}`.

---

## 4. Reverse Proxy & Domain SSL Configuration (Nginx)

Place behind Nginx with Let's Encrypt SSL:

```nginx
server {
    server_name api.Work Finder.in;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_cache_bypass $http_upgrade;
    }

    listen 443 ssl http2;
    ssl_certificate /etc/letsencrypt/live/api.Work Finder.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.Work Finder.in/privkey.pem;
}
```

---

## 5. Continuous Deployment (CI/CD)

The GitHub Actions workflow in `.github/workflows/ci.yml` triggers automated linting, test suites, and Docker image builds on every push to `main`.
