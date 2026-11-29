# Work-finder

## Work Finder — Premium AI-Powered Job Marketplace Platform

> **"One Platform. Every Opportunity. Better Careers."**

An all-in-one employment marketplace connecting workers (students, freshers, experienced professionals, shift workers) with employers (local tea shops, supermarkets, bakeries, delivery businesses, tech startups, and corporate enterprises).

---

## 🏗️ Monorepo Structure

```
work-app/
├── apps/
│   ├── mobile/             # React Native + Expo (Worker Portal + Owner Portal)
│   ├── admin-web/          # Private Admin Web Dashboard (Verification, Moderation, RBAC)
│   └── public-web/         # Public Marketing & Job Discovery Website (Zero-login search)
├── services/
│   ├── backend-api/        # Node/Express/NestJS Core API + WebSockets
│   └── ai-service/         # Python FastAPI AI Matching & Resume Extraction Service
├── packages/
│   ├── shared-types/       # Common TypeScript types, Enums, DTOs & Zod Schemas
│   └── design-system/      # Strict design tokens (Palette: White, #16A34A, #166534, #EAF7EE)
├── infrastructure/
│   └── database/           # PostgreSQL 16 + PostGIS Schema & Tamil Nadu Seed Data
├── documentation/          # Architecture, API, Database, and Security Specifications
├── package.json            # Root workspace orchestrator
└── .env.example            # Environment variables template
```

---

## 🎨 Design System & Palette

- **Primary Background**: `#FFFFFF`
- **Primary Brand Green**: `#16A34A`
- **Dark Green**: `#166534`
- **Light Green Accent**: `#EAF7EE`
- **Main Text**: `#111827`
- **Secondary Text**: `#6B7280`
- **Border**: `#E5E7EB`
- **Surface**: `#F8FAFC`
- **Card Radius**: `12px – 16px` with subtle 8-point spacing hierarchy.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v24.18.1, npm 11.16.0)
- **Python**: v3.10+ (tested on Python 3.14.6)
- **Git**: Installed

### 2. Install Dependencies
```bash
# Install all monorepo workspace dependencies
npm install --legacy-peer-deps

# Build shared packages
npm run build:packages
```

### 3. Launch Development Servers

#### A. Mobile Application (Worker & Owner Portals)
```bash
npm run dev:mobile
# Press 'w' for web preview, or scan QR code with Expo Go for iOS/Android
```

#### B. Core Backend API (REST & WebSockets)
```bash
npm run dev:api
# Running on http://localhost:4000
```

#### C. AI Intelligence Microservice (Python FastAPI)
```bash
cd services/ai-service
python -m uvicorn main:app --reload --port 8000
# Running on http://localhost:8000 (Swagger docs at /docs)
```

#### D. Private Admin Web Dashboard
```bash
npm run dev:admin
# Running on http://localhost:3001
```

#### E. Public Marketing & Job Discovery Website
```bash
npm run dev:public
# Running on http://localhost:3000
```

---

## 📱 Complete Screens Delivered

### Entry & Onboarding
- **Screen 01 — Splash Screen**: Branded minimalist logo animation with transition.
- **Screen 02 — Role Selection**: "Welcome! Who are you?" (Card 1: Worker "Find Jobs", Card 2: Owner "Hire Workers"). Single account multi-role support.
- **Screen 03 — Select Employment Type**: Full-Time, Part-Time, Internship, Freelance, Contract, Temporary.
- **Screen 04A — Full-Time Profile Setup**: Education, Experience, Skills, Notice Period, Annual CTC, Work Mode.
- **Screen 04B — Part-Time Profile Setup**: Student status, College/School, Evening/Morning Shifts, Daily Pay (₹350/day), Max travel radius, Under-18 legal safeguards.
- **Screen 05 — Profile Review**: Structured summary with section editing and validation.
- **Screen 06 — Authentication**: Mobile login with OTP verification (Demo code: `4321`).

### Worker Mobile Application
- **Screen 07 — Worker Home**: Personalized feed, recommended AI match score cards, Rasipuram evening tea shop vacancies, category pills.
- **Screen 08 & 09 — Explore Jobs & Filters**: Keyword search, filters by type, work mode, verified badge, and distance.
- **Screen 10 — Nearby Jobs**: PostGIS radius discovery (2 km to 50 km) with List/Map visual toggle.
- **Screen 11 & 12 — Job Details & Application Modal**: Complete job breakdown, perks, AI match explanation, cover note, and instant apply.
- **Screen 13 — Applications Management**: Event history timeline (`Applied` → `Viewed` → `Shortlisted` → `Interview`).
- **Screen 14 — Saved Jobs**: Bookmark and track opportunities.
- **Screen 15 — Worker Messages**: Direct chat with employers linked to job reference.
- **Screen 16 — Interview Management**: Walk-in invitations, meeting schedules, Accept/Decline actions.
- **Screen 17 — Worker Profile**: Full profile details and completion score.
- **Screen 18 — Resume Manager & AI Analyzer**: PDF/DOCX upload with AI information extraction and human confirmation.
- **Screen 19 — Settings**: Privacy, language toggle (English / Tamil), security, account deletion.

### Owner / Employer Portal
- **Screen 20 — Owner Onboarding**: Business details, category, small shop verification (FSSAI, Trade bill, GST).
- **Screen 21 — Owner Dashboard**: Active jobs, candidate applicants, interviews, and hiring funnel.
- **Screen 22 & 23 — Create Job**: Mode A (Quick posting for tea shops/supermarkets) vs Mode B (Advanced corporate posting) with transparent daily/hourly/monthly compensation.
- **Screen 24 — My Jobs**: Active, paused, closed jobs with duplicate and edit actions.
- **Screen 25 — Applicant Management**: Candidate profiles, AI Match percentages, Shortlist, Reject, and Invite actions.
- **Screen 26 — Candidate Details**: Skills, availability, and match breakdown.
- **Screen 27 — Interview Management**: Meeting creation and walk-in scheduling.
- **Screen 28 — Owner Messages**: Real-time worker chat.
- **Screen 29 — Business Profile**: Verification badges and shop details.
- **Screen 30 — Owner Analytics**: Views, application rates, time-to-fill.
- **Screen 31 — Subscriptions & Billing**: Local Shop Starter (₹0), Business Pro, and Enterprise tiers.

### Admin Web Dashboard (`apps/admin-web`)
- Overview with active cluster status.
- Business verification review queue (Approve / Reject FSSAI / GST documents).
- Job moderation & automated deposit/fraud keyword scanner.
- Audit trail log viewer with timestamped system actions.

### Public Website (`apps/public-web`)
- High-conversion responsive landing page.
- Zero-login job discovery search.
- Trust & Safety Charter (Zero Application Fee guarantee, minor protections).
- For Employers acquisition portal.

---

## 🔒 Security & Compliance

1. **Zero Worker Fee Enforced**: Automated scanner flags and blocks any job demanding registration fees, security deposits, or paid training.
2. **Minor Protection**: Statutory check restricts under-18 workers from night shifts (10 PM - 6 AM) or hazardous equipment.
3. **Privacy by Design**: Candidate personal contact details remain masked until an application is submitted or authorized.
4. **Verified Local Employers**: Small local business owners can verify through FSSAI licenses, electricity bills, or trade licenses without burdensome corporate filings.

---

## 📜 License
Proprietary & Confidential. Built for WorkApp Technologies.
