# Security, Privacy & Legal Compliance

WorkApp implements strict technical and statutory safeguards in alignment with the Indian Digital Personal Data Protection (DPDP) Act, Child Labour (Prohibition and Regulation) Amendment Act, and industry standards.

## 1. Zero Application Fee Policy (Strictly Enforced)
- **Rule**: No employer, shop owner, recruiter, or agency may charge workers or job seekers any application fee, registration charge, training deposit, or security deposit.
- **Enforcement**:
  - Automated keyword scanner on all job descriptions (flags terms such as "deposit", "registration fee", "processing charges").
  - Instant account suspension and reporting mechanism for non-compliant employers.
  - Public banner and candidate warning on every job detail screen.

## 2. Minor Work & Student Eligibility Restrictions
- **Age Verification**: All workers must state age during registration. Minimum work eligibility age is 15 years for non-hazardous family-assisted occupations, and 18 for general adult shifts.
- **Under 18 Restrictions**:
  - Night shifts (10:00 PM – 6:00 AM) are strictly prohibited and blocked in the UI.
  - Working hours are capped to statutory guidelines (max 5 hours daily, with mandatory rest interval).
  - Prohibited in hazardous categories (chemical, machinery, heavy transport).

## 3. Data Privacy & Candidate Anonymity (DPDP Act)
- Candidate contact details (phone, private email) are masked until the candidate formally applies for a vacancy or initiates communication.
- Private resume documents are stored in private cloud buckets using time-limited presigned URLs (60-minute expiry).
- Candidates have full self-service rights to review, update, export, and delete their profile and associated applications.

## 4. Employer Document Verification
- Local vendors (tea stalls, bakeries, grocery stores) can be verified via local licenses (FSSAI, trade license, municipal tax receipts, electricity bills) without demanding corporate registrar certificates.
- Tech firms, startups, and recruitment agencies verify via GSTIN, PAN, and corporate incorporation records.
- All verification documents are audited through the private Admin Web Dashboard.

## 5. Session Security & Rate Limiting
- Mandatory rate-limiting on SMS OTP endpoints to prevent SMS flooding and brute-force attacks.
- JWT signatures with cryptographic secrets, 30-day token lifetime, and invalidation on logout.
- Multi-Factor Authentication (MFA) required for all Admin Web Dashboard operators.
