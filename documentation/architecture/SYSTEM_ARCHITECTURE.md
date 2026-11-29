# WorkApp System Architecture

## 1. High-Level Architecture Overview

WorkApp is an employment ecosystem designed to connect workers and business owners across local businesses (tea shops, supermarkets, bakeries, delivery hubs) and corporate IT enterprises.

```
                    +------------------------------------+
                    |       WORKAPP CLIENT LAYER        |
                    +------------------------------------+
                                      |
         +----------------------------+----------------------------+
         |                            |                            |
         v                            v                            v
 [apps/mobile]               [apps/public-web]            [apps/admin-web]
  React Native + Expo         Next.js / Vite (Public)      Next.js / Vite (Admin)
  - Worker Experience         - Job Discovery Engine       - SuperAdmin & Moderation
  - Owner Portal              - Employer Acquisition       - Verification Queue
  - Unified Identity Switcher - Trust & Safety Portal      - Fraud Detection & RBAC
         |                            |                            |
         +----------------------------+----------------------------+
                                      |
                                      v
                    +------------------------------------+
                    |     API GATEWAY & CORE BACKEND     |
                    |     (services/backend-api)         |
                    |     Express / NestJS + WebSockets  |
                    +------------------------------------+
                                      |
              +-----------------------+-----------------------+
              |                                               |
              v                                               v
+-----------------------------+               +-------------------------------+
|     PERSISTENCE LAYER       |               |      AI INTELLIGENCE SERVICE  |
|  PostgreSQL 16 + PostGIS    |               |      (services/ai-service)    |
|  - Spatial distance indices |               |      Python FastAPI           |
|  - Multi-role data models   |               |      - Match Scoring Engine   |
|  - Transaction safe state   |               |      - AI Resume Parser       |
+-----------------------------+               |      - Career & Hiring Assist |
                                              +-------------------------------+
```

## 2. Multi-Role Identity Architecture

Rather than maintaining separate accounts for workers and business owners, WorkApp implements a unified account model where:
- A single user record (`users`) can possess multiple verified roles (`WORKER`, `OWNER`, `ADMIN`).
- An active role switcher allows instant role toggling without logging out.
- A business owner who also takes freelance or shift jobs retains their single identity, messaging thread, and verified phone number.
- Admin roles are strictly isolated and disallowed from public mobile onboarding.

## 3. PostGIS Geolocation Engine

- All business locations and worker preferred coordinates are indexed using PostGIS geometry points (`GEOMETRY(Point, 4326)`).
- Distance queries use spatial index checks (`ST_DWithin` / `ST_Distance`) with kilometer bounding boxes.
- Privacy safeguard: Workers are never forced to grant live GPS coordinates; manual town / pincode selection is natively supported.

## 4. Zero Application Fee & Worker Protection

- Indian employment regulations and WorkApp's Trust Charter strictly prohibit charging workers application fees, processing charges, or deposits.
- The Admin Moderation engine automatically flags suspicious postings containing deposit or fee keywords.
