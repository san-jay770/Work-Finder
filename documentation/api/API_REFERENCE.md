# WorkApp Backend REST & WebSocket API Specification

## Base URL
- Local: `http://localhost:4000/api/v1`
- WebSocket Chat: `ws://localhost:4000/ws/chat`
- AI Microservice: `http://localhost:8000/api/v1`

---

## 1. Authentication & Multi-Role Endpoints

### `POST /auth/send-otp`
Sends a one-time SMS verification passcode.
- **Request Body**: `{ "mobile": "+919876543210" }`
- **Response**: `{ "success": true, "message": "OTP sent", "demoCode": "4321" }`

### `POST /auth/verify-otp`
Authenticates the user and returns a 30-day secure JWT token.
- **Request Body**: `{ "mobile": "+919876543210", "otp": "4321", "requestedRole": "WORKER" }`
- **Response**: `{ "success": true, "token": "<JWT_STRING>", "user": { ... } }`

### `POST /users/switch-role`
Switches the active role on the current account.
- **Header**: `Authorization: Bearer <TOKEN>`
- **Request Body**: `{ "newRole": "OWNER" }`
- **Response**: `{ "success": true, "user": { ... }, "token": "<UPDATED_TOKEN>" }`

---

## 2. Jobs Endpoints

### `GET /jobs`
Queries active job vacancies with full-text search, categories, and PostGIS distance matching.
- **Query Params**:
  - `q`: Search keyword (e.g. "tea shop", "developer")
  - `category`: Category name (e.g. "Tea Shop", "Supermarket")
  - `type`: `PART_TIME` or `FULL_TIME`
  - `city`: Location filter (e.g. "Rasipuram", "Chennai")
- **Response**: `{ "count": 2, "jobs": [ ... ] }`

### `POST /jobs`
Publishes a new job vacancy (Supports Mode A Quick Local Posting & Mode B Advanced Corporate Posting).
- **Header**: `Authorization: Bearer <TOKEN>`
- **Request Body (Mode A Example)**:
```json
{
  "title": "Tea Shop Assistant & Evening Service",
  "businessCategory": "Tea Shop",
  "salaryMin": 350,
  "salaryMax": 350,
  "payFrequency": "DAILY",
  "workTiming": "5:00 PM – 10:00 PM",
  "workingDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  "vacancies": 2,
  "postingMode": "QUICK",
  "city": "Rasipuram",
  "requiredSkills": ["Counter Service", "Customer Greeting"]
}
```

---

## 3. Applications & Interviews

### `POST /applications`
Submits a job application with deduplication safeguard.
- **Request Body**: `{ "jobId": "job-tea-shop-assistant", "coverNote": "Available evenings..." }`

### `PATCH /applications/:id/status`
Updates application status (`APPLIED` -> `VIEWED` -> `SHORTLISTED` -> `INTERVIEW` -> `SELECTED` / `REJECTED`).

### `POST /interviews`
Schedules an interview or in-person walk-in meeting for a shortlisted candidate.

---

## 4. AI Engine API (`localhost:8000`)

### `POST /api/v1/match`
Evaluates multi-factor candidate eligibility and calculates match percentage.
- **Request Body**: `{ "candidate": { ... }, "job": { ... } }`
- **Response**:
```json
{
  "overallScore": 96,
  "eligibilityStatus": "ELIGIBLE",
  "reasons": [
    "Matches your evening availability (5 PM - 10 PM)",
    "Located within 1 km in Rasipuram",
    "Daily payout of ₹350 meets expectation"
  ],
  "missingRequirements": [],
  "distanceKm": 0.8,
  "recommendedAction": "Highly recommended to apply and contact employer."
}
```

### `POST /api/v1/parse-resume`
Extracts structured skills, education, and credentials from uploaded document with human-in-the-loop review safeguard.
