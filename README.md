# Worlds Unbound for Android

Worlds Unbound is an Expo app that bundles the game for offline play in a fullscreen WebView. The Android launcher and splash screen use a custom globe-and-mountain logo.

## Recent changes

- Renamed the Android app and game title to **Worlds Unbound**.
- Added custom app, adaptive, and splash-screen branding.
- Added the Expo SDK 52-compatible `expo-file-system` native module required by `expo-asset` when downloading the bundled game.
- Added EAS profiles for preview APKs, downloadable production APKs, and Google Play App Bundles.
- Added a GitHub Actions workflow to build an APK and submit a production App Bundle when changes are pushed to `main`.
- Added v78 gameplay cheat codes, accessible by keyboard or through the pause menu.

## Run locally

```powershell
npm ci
npx expo start
```

For direct USB installation, connect an Android device with USB debugging enabled:

```powershell
npx expo run:android
```

## Build Android releases

Build an installable APK:

```powershell
npx eas-cli build --platform android --profile production-apk
```

Build an Android App Bundle and submit it to the Google Play production track:

```powershell
npx eas-cli build --platform android --profile production --auto-submit-with-profile production
```

The APK download is available from the completed EAS build page. Changes to native modules, app icons, or other native configuration require a new build and reinstall; they cannot be delivered as an over-the-air update.

## Automatic production releases

The workflow at `.github/workflows/release-android.yml` runs on every push to `main` and can also be started manually. It builds a downloadable APK, then builds and submits an App Bundle to Google Play. EAS manages Android version codes remotely and increments them for production builds.

Before using the workflow:

1. Create an access token in your Expo account, then add it to the GitHub repository under **Settings → Secrets and variables → Actions → New repository secret**. Name it exactly `EXPO_TOKEN`. The workflow checks for this secret before starting a build and stops with an actionable error if it is missing.
2. Configure Android signing credentials and a Google Play service account with access to the app in EAS.
3. Create the Play Store app listing and complete required store, policy, and testing setup. The first App Bundle must be uploaded manually before EAS Submit can submit later releases.
4. Run the workflow from `main`.

Google Play may review releases before they become available. Updates for Play Store installations are delivered by Google Play; APK users can download new APK builds from EAS.

## Cheat codes (v78)

Enter cheats directly while playing, or use the pause menu:

- **While playing with a keyboard:** type a code directly; there is no box to open. Letters typed within about 2.5 seconds of each other are treated as one code. This shortcut is disabled while a text field is focused.
- **From the pause menu (including Android):** open **Pause → Game**, enter the code in the **Cheat code** box, and press **Enter**. The available codes are listed below the box.

### Codes

- **Money and health:** `cash` adds $10,000; `rich` adds $1,000,000; `heal` restores health and food; `god` toggles invincibility; `ammo` gives maximum ammo.
- **Police:** `clean` clears the wanted level; `wanted` sets 3 stars; `fugitive` sets 5 stars.
- **Time and weather:** `day`, `dusk`, `night`, `sun`, `storm`.
- **Movement:** `speed` toggles faster running.
- **Vehicles (spawn behind you):** `sport`, `supercar`, `jeep`, `monster`, `hotrod`, `bus`, `bike`, `boat`, `jet`, `cop`.
- **Help:** `help` lists every code.

### Test status and caveats

Headless checks confirmed that `cash` adds exactly $10,000, `wanted` sets 3 stars, unknown codes are rejected, and the game load test reports no errors. These checks have **not** been repeated on a real phone or in the Expo app.

Some effects still need confirmation in live gameplay: `ammo` does not provide a weapon; `god` also replenishes the vehicle you are driving; and `storm` depends on the weather mode names.

Cheats are local and are not disabled in online rooms, so they are currently available there too. Their behavior in multiplayer has not been validated; avoid using them in online rooms.

## Multiplayer

Set `GAME_SERVER` in `App.js` (for example, `wss://YOUR-APP.onrender.com/ws`), or enter the server address on the Online screen.

## Updating the game

Replace `assets/game.html` with an updated single-file game build and push the change to `main` to trigger the Android release workflow.
