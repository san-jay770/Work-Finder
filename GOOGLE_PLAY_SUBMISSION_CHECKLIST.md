# Work Finder — Google Play Store Submission Checklist
**Package ID:** `in.Work Finder.app` | **Target SDK:** 36 (Android 16) | **Policy Compliance Level:** High

---

## 1. Google Play Console Account & App Creation

- [ ] **Developer Account Active:** Registered at [play.google.com/console](https://play.google.com/console).
- [ ] **Create New App:**
  - App Name: `Work Finder`
  - Default Language: `English (India) — en-IN`
  - App or Game: `App`
  - Free or Paid: `Free`
- [ ] **Declarations:**
  - [x] Accept Developer Program Policies
  - [x] Accept US Export Laws

---

## 2. Store Listing Assets & Metadata

- [ ] **Short Description (max 80 chars):**
  > Find local part-time & full-time jobs. Verified employers & instant hiring.
- [ ] **Full Description (max 4000 chars):**
  > Work Finder connects job seekers with trusted local employers across Tamil Nadu and India. Whether you are a college student looking for evening shifts, a fresher seeking an entry-level career, or an employer looking to hire staff within minutes, Work Finder provides fast, verified employment solutions.
  >
  > Key Features:
  > • Verified Businesses: Safe hiring with GST and business-verified employers.
  > • Part-Time & Full-Time: Choose shifts that fit your schedule.
  > • Nearby Radar: Find vacancies within walking distance or your daily commute.
  > • 100% Free for Job Seekers: Zero application fees.
  > • Direct Communication: Built-in messaging and interview scheduler.
- [ ] **App Icon:** 512 x 512 px PNG (32-bit with alpha, max 1024 KB).
- [ ] **Feature Graphic:** 1024 x 500 px JPG or PNG (no transparency).
- [ ] **Screenshots:**
  - Minimum 4 screenshots (Worker Home, Nearby Map, Quick Apply, Owner Dashboard).
  - Phone screenshots (16:9 or 18:9 aspect ratio, min 1080px wide).
  - Optional: 7-inch and 10-inch tablet screenshots.

---

## 3. Mandatory Policy & Privacy Declarations

- [x] **Privacy Policy URL:**
  `https://Work Finder.in/privacy-policy`
- [x] **Account Deletion Web URL (Mandatory Play Store Rule):**
  `https://Work Finder.in/delete-account`
  *(Must allow users to initiate permanent account deletion without logging in or reinstalling the app).*
- [x] **Target Audience & Content:**
  - Target Age: 18 and older.
  - Ads: Declare **"No, my app does not contain ads"**.
- [x] **App Access (Reviewer Credentials):**
  - Worker Test Account: Phone `9876543210` | OTP `1234`
  - Employer Test Account: Phone `9876543212` | OTP `1234`

---

## 4. Google Play Data Safety Form Questionnaire

Fill out the Data Safety form as follows:

| Data Type | Collected? | Shared? | Purpose | Ephemeral? | Required/Optional |
|---|---|---|---|---|---|
| **Approximate Location** | Yes | No | App functionality (Nearby job search) | Yes | Optional |
| **Precise Location** | Yes | No | App functionality (Map radius calculation) | Yes | Optional |
| **Name** | Yes | No | Account management, Job applications | No | Required |
| **Phone Number** | Yes | No | Account authentication, Fraud prevention | No | Required |
| **Photos / Docs** | Yes | No | Resume & Business verification uploads | No | Optional |
| **Device / Other IDs** | Yes | No | Push notifications (FCM tokens) | No | Required |

- [x] **Data Security:** All data transmitted over encrypted HTTPS (TLS 1.3).
- [x] **Deletion Mechanism:** User can delete account in-app or via web URL.

---

## 5. Track Progression & Launch Steps

1. **Internal Testing Track:**
   - Upload `app-release.aab`.
   - Add internal testers (Owner, Core Team).
   - Test on physical Android devices running Android 10 through 16.
2. **Closed Testing (20 Testers for 14 Days):**
   - Required for personal Google Play developer accounts created after Nov 2023.
   - Run closed test campaign with 20 opt-in testers continuously for 14 days.
3. **Production Release:**
   - Request production access in Google Play Console.
   - Submit production release bundle for review.
