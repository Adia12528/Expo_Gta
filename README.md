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
