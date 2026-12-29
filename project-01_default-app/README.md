# Project 1 - Default App

## First time setup

Install Node.js 22.11 or newer, Android Studio, Android SDK Platform-Tools and CMake 4.1.2 (Android Studio > SDK Manager > SDK Tools > Show Package Details). This project uses CMake 4.1.2 for Windows path support. Enable USB debugging on your Android phone and authorize the computer.

From this folder, install the locked dependencies:

```powershell
npm ci
```

Confirm the phone appears as `device`:

```powershell
adb devices
```

## Run on a physical Android phone

Open two terminals in this project folder.

Terminal 1:

```powershell
npm start
```

Terminal 2:

```powershell
npm run android
```

Keep Metro running while using the app. Stop it with Ctrl+C when finished.
