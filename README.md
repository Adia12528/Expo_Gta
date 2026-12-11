# Sunport: Open World — Expo (SDK 58) Android app

See ../PLAY_STORE_GUIDE.md for the full publishing steps.

Quick start:
```
npm install
npx expo install --fix
npx expo start --android      # dev
eas build -p android --profile production   # .aab for Google Play
```
Set your Render server in App.js (GAME_SERVER). Replace assets/game.html after each game update.

## GitHub Android releases

The `release-android.yml` workflow builds an internal-test APK and a production AAB for the Google Play internal track. Add an `EXPO_TOKEN` Actions secret in the repository. For automatic Play submission, configure the Android Google Service Account key in EAS with `npx eas-cli@latest credentials --platform android` and select the `production` profile.
