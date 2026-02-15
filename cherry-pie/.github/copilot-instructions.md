# AI Coding Instructions for cherry-pie

## Project Overview
This is a live-coding visual art project using Hydra Synth for generative graphics, controlled by MediaPipe hand tracking. The core logic resides in `index.html` with inline JavaScript.

## Architecture
- **Main Entry**: `index.html` - Loads external scripts (Hydra, MediaPipe) and contains all runtime logic.
- **Visual Pipeline**: Webcam → MediaPipe Hands → Canvas drawing → Hydra input → Modulated output.
- **Modulation**: Hand landmark positions (e.g., `landmarks[0]`) control Hydra parameters like `osc()` frequency.
- **Unused Code**: `src/main.js` contains Three.js shader experiments not currently integrated.

## Key Patterns
- **Hydra Usage**: Global `hydra` instance; chain operations like `src(s0).modulate(osc(() => modVal)).out(o0)`.
- **MediaPipe Integration**: `Hands` object with `onResults` callback; update global `landmarks` array and `modVal`.
- **State Management**: Global variables (`landmarks`, `modVal`) shared between MediaPipe and Hydra.
- **Canvas Feeding**: `s0.init({src: canvasElement})` to feed processed video into Hydra.

## Development Workflow
- **Run Dev Server**: `npm run dev` (Vite), but serves `index.html` directly.
- **Debugging**: Console logs in `onResults` and `updateLandmarks` for hand data; Hydra renders live.
- **Testing Changes**: Reload page; no build step for HTML changes.

## Conventions
- **Script Loading**: CDN links in `<head>` for Hydra and MediaPipe libraries.
- **Hand Options**: `maxNumHands: 2`, `modelComplexity: 1`, `minDetectionConfidence: 0.5`.
- **Hydra Init**: `new Hydra({ detectAudio: false })`; no audio detection.
- **Modulation Example**: `modulate(osc(() => modVal))` where `modVal` is derived from hand x-position.

## Dependencies
- External: Hydra Synth, MediaPipe Hands (CDN).
- Local: Vite for dev server; Three.js in `src/` (unused).

Reference `index.html` for integration examples; avoid modularizing into separate files unless migrating to Vite build.