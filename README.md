# Work Finder — Android Build & Release Engineering Guide

This guide documents the procedures for compiling, testing, and packaging the native Android application for **Work Finder** (`in.Work Finder.app`).

---

## 1. Prerequisites & Environment Setup

- **Operating System:** Windows 10/11, macOS, or Linux.
- **Node.js:** v20.x or higher.
- **Java Development Kit (JDK):** JDK 21 (or Android Studio JBR: `C:\Program Files\Android\Android Studio\jbr`).
- **Android SDK:**
  - `compileSdkVersion`: **36** (Android 16)
  - `targetSdkVersion`: **36** (Google Play Store 2025/2026 requirement)
  - `minSdkVersion`: **24** (Android 7.0 Nougat+)
- **Build Tools:** Android SDK Build-Tools 36.x or compatible.
- **Capacitor CLI:** v8.x (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli`).

---

## 2. Directory Structure

```
apps/public-web/
├── android/                             # Native Android Studio Project
│   ├── app/
│   │   ├── build.gradle                 # App-level gradle (SDK 36, signing configs)
│   │   └── src/main/
│   │       ├── AndroidManifest.xml      # Permissions, deep links, splash
│   │       ├── res/values/strings.xml   # App display name & metadata
│   │       └── assets/public/           # Bundled web assets from Vite
│   ├── build.gradle                     # Project-level gradle
│   ├── settings.gradle                  # Gradle plugins & Foojay toolchain resolver
│   ├── variables.gradle                 # SDK 36 definitions
│   └── gradlew / gradlew.bat            # Gradle wrapper
├── capacitor.config.ts                  # Capacitor runtime configuration
├── dist/                                # Vite web output directory
└── src/                                 # React 18 application source
```

---

## 3. Step-by-Step Compilation & Packaging

### Step 3.1: Build Web Distribution
Run from the workspace root:
```bash
npm --workspace=apps/public-web run build
```
This runs `tsc && vite build`, creating the minified production assets in `apps/public-web/dist`.

### Step 3.2: Sync Web Assets to Android Shell
From the `apps/public-web` directory:
```bash
npx cap sync android
```
This copies `dist/` into `android/app/src/main/assets/public` and updates native plugin bridges.

### Step 3.3: Build Debug APK for Local Testing
To generate the local debug APK:
```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
cd "apps/public-web/android"
.\gradlew assembleDebug
```
**Output Artifact:**
```
apps/public-web/android/app/build/outputs/apk/debug/app-debug.apk
```
This APK can be directly sideloaded onto physical Android test devices or emulators using `adb install app-debug.apk`.

### Step 3.4: Build Release Android App Bundle (.aab) for Google Play
Google Play requires an `.aab` (Android App Bundle) format for production distribution:
```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
cd "apps/public-web/android"
.\gradlew bundleRelease
```
**Output Artifact:**
```
apps/public-web/android/app/build/outputs/bundle/release/app-release.aab
```

---

## 4. Keystore Generation & Production Code Signing

For production release, Google Play Console requires all bundles to be cryptographically signed.

### Step 4.1: Generate Production Keystore
Execute in a secure terminal (save passwords in a 1Password/Vault):
```bash
keytool -genkeypair -v -keystore Work Finder-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias Work Finder -storetype JKS
```

### Step 4.2: Automated Environment Variable Signing
The `app/build.gradle` is configured to read the following environment variables:
```powershell
$env:KEYSTORE_PATH = "C:\path\to\Work Finder-release-key.jks"
$env:KEYSTORE_PASSWORD = "YourKeystorePassword"
$env:KEY_ALIAS = "Work Finder"
$env:KEY_PASSWORD = "YourKeyPassword"
```
When these variables are present, running `.\gradlew bundleRelease` will automatically output a fully signed production `.aab` ready for Google Play upload.

---

## 5. Clean Builds & Troubleshooting

If you encounter Gradle cache issues:
```bash
cd apps/public-web/android
.\gradlew clean
```
To refresh dependencies:
```bash
.\gradlew --refresh-dependencies
```
