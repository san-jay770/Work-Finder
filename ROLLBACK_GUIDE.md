# Work Finder — Production Rollback & Incident Response Runbook
**Target Audience:** Release Engineers, DevOps & On-Call Architects | **Version:** 1.0.0

---

## 1. Google Play Store Mobile Release Rollback

Google Play Console does not support deleting a live release once published. However, multiple rapid rollback options exist:

### Strategy 1: Staged Rollout Halt (Recommended for New Releases)
1. Go to **Google Play Console** -> **Production** -> **Releases**.
2. If the update is currently rolling out (e.g., at 10%, 20%, or 50%):
   - Click **Halt Rollout**.
   - This immediately stops updates to new users while leaving existing users on their current stable version.

### Strategy 2: Emergency Hotfix Release (Version Code Increment)
If a critical defect is identified after 100% rollout:
1. Revert the problematic commit in git.
2. Increment `versionCode` in `apps/public-web/android/app/build.gradle` (e.g., from `1` to `2`).
3. Set `versionName` to `1.0.1`.
4. Re-run release build:
   ```powershell
   npm --workspace=apps/public-web run build
   cd apps/public-web; npx cap sync android
   cd android; .\gradlew bundleRelease
   ```
5. Submit the hotfix bundle directly to the Production track with a critical release note.

---

## 2. Production Backend API & Docker Rollback

If the backend API or microservices encounter severe runtime failures or regressions:

### Step 2.1: Revert Container to Previous Stable Image
If deploying using Docker Compose:
```bash
# Roll back to the tagged previous release
docker compose pull backend:v1.0.0-stable
docker compose up -d --no-deps backend
```

### Step 2.2: Database Schema & Migration Rollback
If a schema migration failed or caused locked tables:
```bash
# In services/backend-api:
npx prisma migrate resolve --rolled-back <MIGRATION_NAME>

# Or restore pre-deployment database backup:
pg_restore -h <DB_HOST> -U <DB_USER> -d Work Finder_db -c /backups/Work Finder_pre_deploy.dump
```

---

## 3. Static Web Frontend Rollback (SPA)

If web assets deployed to CDN (Cloudflare Pages, AWS CloudFront, or Nginx) introduce issues:
1. **Cloudflare Pages / Vercel:** Open project dashboard -> Select previous successful deployment -> Click **Rollback to this deployment** (instant cutover in < 5 seconds).
2. **AWS S3 + CloudFront:** Sync previous `dist/` directory from the release artifact repository and execute CloudFront invalidation:
   ```bash
   aws cloudfront create-invalidation --distribution-id <DIST_ID> --paths "/*"
   ```

---

## 4. Incident Response Escalation Matrix

| Severity Level | Response Time | Action Required | Escalation Lead |
|---|---|---|---|
| **P0 — Critical** (App crashes on open, payments failing, data breach) | < 15 minutes | Halt Play Store rollout; trigger hotfix build or rollback backend | Principal Architect & Release Manager |
| **P1 — High** (Nearby search down, SMS OTP delay > 2 mins) | < 1 hour | Switch SMS failover provider; verify PostGIS spatial indices | Backend Lead & DevOps |
| **P2 — Medium** (UI rendering glitch, non-blocking bug) | < 24 hours | Schedule patch in upcoming point release (v1.0.1) | Frontend Lead |
