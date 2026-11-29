# Work Finder — Privacy, Data Safety & DPDP Compliance Checklist
**Applicable Regulations:** Digital Personal Data Protection (DPDP) Act 2023 (India) & Google Play Data Safety Policy

---

## 1. Statutory Compliance Overview

Work Finder handles personal data for job seekers (Workers) and employers (Owners). To ensure full statutory compliance under Indian law and mobile app store mandates, the following safeguards are implemented:

- **Data Fiduciary:** Work Finder Technologies India.
- **Grievance Redressal Officer:** Designated contact at `grievance@Work Finder.in`.
- **Primary Data Region:** Data center located within India (AWS `ap-south-1` Mumbai / GCP `asia-south1`).

---

## 2. DPDP Act (India) Implementation Checklist

| Legal Requirement | Description | Work Finder Implementation |
|---|---|---|
| **Explicit Consent** | Notice given before collection of personal data | Multi-lingual consent banner at login & registration screens |
| **Purpose Limitation** | Data used only for job discovery and hiring | Stated clearly in `/privacy-policy`; no secondary advertising sale |
| **Data Erasure (Right to be Forgotten)** | Users must have the ability to withdraw consent and delete their data | Dual deletion workflow: In-App (`/worker/settings`, `/owner/settings`) and Standalone Web (`https://Work Finder.in/delete-account`) |
| **Grievance Redressal** | Formal grievance mechanism with response within 7 working days | Dedicated Grievance Officer channel published in Privacy Policy |
| **Child Data Protection** | Verification that users are at least 18 years old | Age confirmation required during worker onboarding |

---

## 3. Account & Data Deletion Verification Matrix

Google Play requires that apps offering account creation must allow users to delete their account and associated data both inside the app and through a publicly accessible web page.

### A. In-App Deletion Path
- **Worker:** Tap `Settings` (Bottom Navigation) -> Scroll to Danger Zone -> Click `Delete My Account` -> Type `DELETE` confirmation.
- **Owner:** Tap `Settings` (Bottom Navigation) -> Scroll to Danger Zone -> Click `Delete Business Account` -> Type `DELETE` confirmation.
- **Action:** User is immediately signed out; JWT tokens revoked; profile marked `SCHEDULED_FOR_DELETION`.

### B. Public Web Deletion Path
- **Public URL:** `https://Work Finder.in/delete-account`
- **Method:** User enters registered mobile number + OTP verification without requiring app download or password.
- **Processing Time:** Data scrubbed within 30 days; immediate freeze on recruitment matching.

---

## 4. Play Store Data Safety Questionnaire Mapping

```json
{
  "DataCollected": [
    {
      "Type": "Phone Number",
      "Purpose": "Account authentication & job application contact",
      "SharedWithThirdParties": false,
      "EncryptedInTransit": true
    },
    {
      "Type": "Name & Profile Details",
      "Purpose": "Job application presentation to prospective employers",
      "SharedWithThirdParties": false,
      "EncryptedInTransit": true
    },
    {
      "Type": "Location (Precise & Coarse)",
      "Purpose": "Radius-based nearby job discovery (Haversine/PostGIS)",
      "SharedWithThirdParties": false,
      "Ephemeral": true
    },
    {
      "Type": "Resumes / Business Documents",
      "Purpose": "Hiring qualification & business legitimacy verification",
      "SharedWithThirdParties": false,
      "EncryptedInTransit": true
    }
  ]
}
```
