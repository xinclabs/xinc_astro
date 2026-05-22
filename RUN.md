# XINC ASTRO — run in Expo Go

A real React Native / Expo app rebuilt from the web prototype.

## Start it

```powershell
cd "C:\Users\akana\OneDrive\Desktop\ASTRO XINC\XINCAstroApp"
npx expo start --tunnel
```

A **QR code** prints in the terminal. On your phone:

1. Install **Expo Go** (App Store / Play Store).
2. Android: scan the QR with Expo Go. iOS: scan with the Camera app → open in Expo Go.
3. First load downloads the JS bundle + NASA planet images (give it ~30s on first launch).

`--tunnel` works on any network. If your phone and PC are on the **same Wi-Fi**, plain
`npx expo start` is faster (press `s` is not needed; just scan the LAN QR).

Press `r` in the terminal to reload, `j` to open the debugger.

## What's inside

- Native splash (your logo) → animated in-app splash ("Explore Beyond" + Powered by XINC LABS)
- Bottom tabs: Home · Explore · Sites · Pricing · Account
- Realistic NASA planet imagery (Moon, Mars, Jupiter, Saturn w/ rings, Earth, Andromeda, Carina)
- Sign up / sign in (on-device), full booking flow, generated boarding-pass ticket + QR
- All state persists on the device (AsyncStorage) — kill & reopen, tickets remain

Mock data only (no backend/payments yet); all booking/auth logic lives behind
`src/services/store.tsx` so a real API can replace it without touching screens.

## Verified

`npx tsc --noEmit`, `npx expo-doctor` (17/17), and a full `expo export` Android bundle
all pass clean.
