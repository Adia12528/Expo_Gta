# Sunport: Open World

Sunport: Open World is an Expo SDK 58 Android application that runs the game
from `assets/game.html` in a WebView. The repository also contains a separate,
native Android Gradle project in `app/` for APK builds.

## Prerequisites

- Node.js and npm
- Android Studio/Android SDK (for Android builds)
- Expo CLI is provided through the project dependencies (`npx expo`)

## Expo development

```powershell
npm install
npx expo start
npx expo start --android
```

For an Expo Application Services production build:

```powershell
npx eas-cli build -p android --profile production
```

Run project diagnostics with:

```powershell
npm run doctor
```

## Native Android debug build

The native project uses the Gradle wrapper:

```powershell
.\gradlew.bat assembleDebug
```

Optional multiplayer server:

```powershell
.\gradlew.bat assembleDebug "-PGAME_SERVER=https://your-server.example"
```

The debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Game asset updates

Keep `assets/game.html` and `app/src/main/assets/game.html` synchronized. Expo
loads the first file, while the native wrapper loads the second. Update both
copies when changing the embedded game.

To configure the Expo multiplayer server, set `GAME_SERVER` in `App.js`.
Native builds receive the server through `-PGAME_SERVER=...`.

## Repository layout

- `App.js` — Expo application and WebView wrapper
- `assets/game.html` — game bundled by Expo
- `app/` — native Android wrapper and native game asset
- `app.json` / `eas.json` — Expo and EAS configuration
