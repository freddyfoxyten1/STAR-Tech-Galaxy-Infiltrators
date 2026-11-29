# STAR-Tech: Galaxy Infiltrators

Squad FPS infiltration game — command, infiltrate, neutralize. Play in the browser or as a desktop app.

Originally exported from Tesana (`game-20260927-0ba5db69`). This repo adds a working Electron desktop build (Windows `.exe` and Linux AppImage).

## Play now (browser)

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:45173** — click the title screen, then **PLAY** or **MISSION SELECT**.

Training mission (`00 Star-Tech Academy`) is a good first run.

### Controls

| Key | Action |
|-----|--------|
| WASD | Move |
| Shift | Sprint |
| Ctrl / C | Crouch |
| Mouse | Look (click to capture) |
| L-Click | Fire |
| R-Click | Aim |
| R | Reload |
| 1 / 2 / 3 / Wheel | Switch weapon |
| V | Melee |
| G / T | Gadgets |
| Q | Ability |
| E | Use / hack |
| F | Flashlight |
| Tab | Map |
| Esc | Pause |
| F11 | Fullscreen (desktop) |

## Windows executable

Build a portable Windows exe (no installer — double-click to run):

```bash
npm install
npm run dist:win
```

Output:

`release/STAR-Tech-Galaxy-Infiltrators-1.0.0-portable.exe`

Copy that file to a Windows PC and run it. Windows SmartScreen may warn because the build is unsigned — choose **More info → Run anyway**.

Unpacked folder (same game): `release/win-unpacked/STAR-Tech Galaxy Infiltrators.exe`

## Linux desktop

```bash
npm run dist:linux
```

Then run `release/STAR-Tech-Galaxy-Infiltrators-1.0.0.AppImage`, or:

```bash
./release/linux-unpacked/star-tech-galaxy-infiltrators
```

## Dev / build scripts

| Command | What it does |
|---------|----------------|
| `npm run dev` | Vite web game on port 45173 |
| `npm run build` | Static site → `dist/` |
| `npm run desktop` | Build + open Electron window |
| `npm run dist:win` | Windows portable `.exe` |
| `npm run dist:linux` | Linux AppImage |
| `npm run dist` | Both Windows + Linux packages |

## Notes

- The game generates levels and models in code (Three.js). UI art lives under `assets/ui/`.
- Cloud saves / Tesana shop work when online; offline play is fully supported.
- Desktop packaging uses Electron; the game files ship next to the exe under `resources/game/`.
