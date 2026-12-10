# Open World — Expo app (Android)
Bundles the full game offline inside a WebView (fonts included), fullscreen, auto-rotate, keep-awake, mic permission for voice chat, Back = pause.

## Run
    npm install
    npx expo start --android        # dev client / Expo prebuild; plain Expo Go may work for a quick look
## Build an installable APK
    npm i -g eas-cli && eas login
    eas build -p android --profile preview
## Multiplayer
Set GAME_SERVER in App.js (e.g. "wss://YOUR-APP.onrender.com/ws"), or type it once on the Online screen.
## Updating the game
Replace assets/game.html with a newer single-file build.
