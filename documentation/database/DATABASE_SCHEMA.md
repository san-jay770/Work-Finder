# WorkApp Database Architecture & Schema Reference

Engineered for **PostgreSQL 16** with **PostGIS** geospatial indexing and **UUID** primary keys.

## Core Relational Tables

### 1. Identity & Permissions
- `users`: Core identity holding `id`, `mobile`, `email`, `full_name`, `avatar_url`, and audit timestamps.
- `user_roles`: Multi-role junction table enabling a user to hold `WORKER`, `OWNER`, and `ADMIN` simultaneously.
- `user_sessions`: Secure session store with device fingerprinting and expiration.

### 2. Employer & Businesses
- `businesses`: Store / company profile holding address, category, business type, contact numbers, and PostGIS location geometry (`geom GEOMETRY(Point, 4326)`).
- Verification state: `PENDING`, `VERIFIED`, `REJECTED` with document type tracking (`FSSAI`, `GST`, `UDYAM`, `TRADE_LICENSE`).

### 3. Worker Profiles & Preferences
- `worker_profiles`: Comprehensive profile accommodating:
  - Full-time professionals: degree, university, graduation year, experience years, current role, notice period, portfolio.
  - Part-time shift workers: student enrollment status, shifts (`Morning`, `Afternoon`, `Evening`, `Night`), days of week, expected daily wage.
  - Spatial point `geom` for proximity searches.
- `worker_skills`: Normalized skill records linked to worker profiles.

### 4. Jobs & Vacancies
- `jobs`: Stores vacancy details supporting both **Mode A** (local small business quick posting) and **Mode B** (corporate advanced hiring).
- Indexed with GiST on `geom` for spatial distance queries:
  ```sql
  CREATE INDEX idx_jobs_geom ON jobs USING GIST (geom);
  ```
- Full-text search index via GIN on `title` and `description`:
  ```sql
  CREATE INDEX idx_jobs_title_trgm ON jobs USING gin (to_tsvector('english', title || ' ' || description));
  ```

### 5. Application Lifecycle & Status History
- `applications`: Junction connecting candidate worker and employer job vacancy. Unique constraint `(job_id, worker_id)` prevents duplicate applications.
- `application_events`: Immutable event log recording every status transition (`APPLIED` -> `VIEWED` -> `SHORTLISTED` -> `INTERVIEW` -> `SELECTED` / `REJECTED`) with timestamps and notes.
- `interviews`: Scheduled meeting details, dates, modes (`IN_PERSON`, `VIDEO_CALL`, `PHONE`), and candidate responses.

### 6. Messaging & Communications
- `conversations`: Grouping between worker, employer, and contextual job reference.
- `messages`: Real-time chat messages with delivery timestamps and read receipts.
- `notifications`: Push and in-app alert records.

### 7. Governance, Audit & Trust
- `reports`: Flagged suspicious employers or deceptive postings.
- `audit_logs`: Immutable security audit log tracking operator actions and IP addresses.
