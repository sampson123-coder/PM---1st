# Gym Reminder App

A React Native mobile app that sends daily notifications to remind you to hit the gym.

## Features

- Set a daily reminder time for your gym session
- Receive push notifications at your chosen time
- Test notifications instantly
- Persistent storage - your reminder survives app restarts
- Dark themed UI

## Quick Start

### Prerequisites

- Node.js 18+ installed
- Expo Go app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Run the App

1. **Install dependencies:**
   ```bash
   cd gym-reminder
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Open on your phone:**
   - Scan the QR code with your phone's camera (iOS) or Expo Go app (Android)
   - The app will load on your device

### Build APK (Android)

To build a standalone APK:

```bash
# Generate native Android project
npx expo prebuild --platform android

# Build with Gradle
cd android
./gradlew assembleRelease

# APK location: android/app/build/outputs/apk/release/app-release.apk
```

### Build for iOS

```bash
npx expo prebuild --platform ios
cd ios
pod install
# Open .xcworkspace in Xcode and build
```

## Usage

1. Open the app
2. Tap "Set Reminder Time"
3. Choose your preferred workout time
4. You'll receive a notification at that time every day

## Tech Stack

- React Native with Expo
- expo-notifications for push notifications
- AsyncStorage for persistence
- DateTimePicker for time selection
