# Where Is My Bus — Android APK Build Guide

## 1. App Icon Already Configured
The exact BSRTC Splash logo (`BSRTCLogoIcon`) has been generated as the Android APK launcher icon across:
- `android/app/src/main/res/mipmap-mdpi/ic_launcher.png` & `ic_launcher_round.png`
- `android/app/src/main/res/mipmap-hdpi/ic_launcher.png` & `ic_launcher_round.png`
- `android/app/src/main/res/mipmap-xhdpi/ic_launcher.png` & `ic_launcher_round.png`
- `android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png` & `ic_launcher_round.png`
- `android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png` & `ic_launcher_round.png`
- Adaptive icons in `mipmap-anydpi-v26/` + `drawable/ic_launcher_foreground.xml`

## 2. Build APK on Your PC (Windows / Mac / Linux)
Prerequisites: **Node.js 18+**, **Java JDK 17**, and **Android Studio (Android SDK 35)**.

```bash
cd mobile-rn
npm install

# Generate Gradle wrapper once (if ./gradlew is not present yet)
cd android
gradle wrapper --gradle-version 8.8
cd ..

# Build Release APK (signed with debug keystore for physical phone testing)
npm run build:apk
```

Your installable APK will be created at:
`mobile-rn/android/app/build/outputs/apk/release/app-release.apk`

To install directly onto your physical Android phone via USB (with USB Debugging enabled):
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```
Or copy `app-release.apk` to your phone and tap to install.

## 3. Cloud Build Without Android Studio (GitHub Actions)
Push this repository to GitHub — the included workflow `.github/workflows/build-android-apk.yml` builds both `app-release.apk` and `app-debug.apk` automatically so you can download the `.apk` directly from the GitHub Actions tab.
