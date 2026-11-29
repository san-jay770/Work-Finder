# 🚀 JobNest — Production Deployment, Architecture & Operations Guide

## 1. High-Level System Architecture

```mermaid
flowchart TD
    ClientWeb["Public Web App (React + Vite)\n[Port 3000]"]
    ClientMobile["Mobile App (Expo / React Native)"]
    AdminWeb["Admin Portal\n[Private Subdomain]"]

    Gateway["JobNest Core API (Node / NestJS)\n[Port 4000]"]
    WS["WebSocket Gateway\n[/ws/chat]"]

    Postgres[("PostgreSQL 16 + PostGIS\n[Port 5432]")]
    Redis[("Redis 7 + BullMQ\n[Port 6379]")]
    FastAPI["Python FastAPI AI Service\n[Port 8000]"]

    SMS["SMS Gateway (Fast2SMS/MSG91/Twilio)"]
    Payment["Payment Gateway (Razorpay)"]
    Storage["Private S3 Object Storage"]
    FCM["Firebase Cloud Messaging"]

    ClientWeb -->|HTTPS REST| Gateway
    ClientWeb -->|WSS Realtime| WS
    ClientMobile -->|HTTPS REST| Gateway
    ClientMobile -->|WSS Realtime| WS
    AdminWeb -->|HTTPS REST| Gateway

    Gateway --> Postgres
    Gateway --> Redis
    Gateway --> FastAPI
    Gateway --> SMS
    Gateway --> Payment
    Gateway --> Storage
    Gateway --> FCM
    WS --> Gateway
```

---

## 2. Quickstart: Local Development via Docker Compose

To start the full stack including PostgreSQL with PostGIS, Redis, the Core API, and the FastAPI AI service:

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Start all services in detached mode
cd infrastructure/docker
docker-compose up -d

# 3. Verify health status
curl http://localhost:4000/health/ready
```

---

## 3. Database Migration & Seeding Procedures

```bash
# Apply Phase 10 Complete Schema Migration
psql -U postgres -d jobnest_db -f infrastructure/database/migrations/001_complete_jobnest_schema.sql

# Seed Initial Development Data (Tamil Nadu + IT/Retail jobs & users)
psql -U postgres -d jobnest_db -f infrastructure/database/seed.sql
```

---

## 4. External Service Configuration Matrix

| Service | Provider Candidate | Integration Status | Configuration Requirements |
| :--- | :--- | :--- | :--- |
| **Authentication / SMS** | Fast2SMS / MSG91 / Twilio | **IMPLEMENTED** | Set `SMS_PROVIDER_API_KEY` and `SMS_PROVIDER_SENDER_ID`. In dev, `DevelopmentMockSMSProvider` logs OTP to console. |
| **Payment Gateway** | Razorpay | **IMPLEMENTED** | Set `PAYMENT_KEY_ID` and `PAYMENT_KEY_SECRET`. In dev, `DemoGatewayProvider` simulates test flows. |
| **Geospatial Discovery** | PostGIS (DB) + Leaflet (UI) | **IMPLEMENTED** | PostGIS enables `ST_DWithin`. When DB is offline, mathematical Haversine calculation runs. |
| **Private Object Storage** | AWS S3 / Cloudflare R2 | **IMPLEMENTED** | Generates short-lived 15-minute presigned upload and download URLs. Validates MIME type and 10MB limit. |
| **Push Notifications** | Firebase Cloud Messaging | **IMPLEMENTED** | Set `FCM_PROJECT_ID` and `FCM_SERVICE_ACCOUNT_PATH`. Client device token registration is active. |
| **AI Intelligence** | Python FastAPI / Gemini | **IMPLEMENTED** | FastAPI runs on port 8000. Core API proxies requests and provides local deterministic scoring fallback. |

---

## 5. Security & Privacy Hardening (DPDP Act Compliance Readiness)

1. **Worker Free Access Guarantee**: Workers have zero fees, no paywalls, and no deductions.
2. **Cryptographic OTP**: Codes are hashed with SHA-256 HMAC before database storage; raw OTPs are never stored or logged in production.
3. **Attempt & Rate Limits**: 3 incorrect verification attempts locks the challenge; 60s cooldown prevents rapid OTP dispatch; IP rate limit prevents automated flooding.
4. **Token Security**: Short-lived (1h) Access JWTs paired with rotating (7d) Refresh Tokens.
5. **Private Storage**: Resumes and business verification documents are stored in private buckets and accessed strictly via authenticated short-lived signed URLs.
6. **Log Redaction**: Automatic sanitization filters out OTPs, passwords, JWT tokens, CVVs, and credit card numbers from application logs.

---

## 6. Backup, Recovery & Rollback

### Automated Database Backup
```bash
# Daily compressed dump
pg_dump -U postgres -Fc jobnest_db > /backups/jobnest_$(date +%Y%m%d_%H%M%S).dump
```

### Database Restoration
```bash
pg_restore -U postgres -d jobnest_db -c /backups/jobnest_20261129_060000.dump
```
