---
name: mixed-media-lyric-video
description: >-
  Create viral Mixed-Media Digital OS & Analog Scrapbook lyric videos (1:1, 4:3, or 9:16 at 60fps
  in Remotion) from user photos and an audio track using the modular studio at
  D:\Projects\mixed-media-lyric-studio. Use when the user wants an aesthetic mixed-media fan edit,
  scrapbook/polaroid edit, Google Search / Apple Notes / IG Notes / Spotify / Pinterest / Google
  Maps / Photobooth / Magazine Depth cutout lyric video, or wants to add a new preset or render an MP4.
---

# Mixed-Media Lyric Video Studio Skill

Use the pre-built modular Remotion studio at `D:\Projects\mixed-media-lyric-studio` directly. Reuse and compose from the 14 existing scene modules in `src/scenes/` rather than rebuilding from scratch.

## Fixed Project Paths & Helpers

- **Project root:** `D:\Projects\mixed-media-lyric-studio`
- **Remotion entry & Root:** `src/index.ts`, `src/Root.tsx`
- **Core types & dimensions:** `src/types.ts` (`1:1` 1080×1080, `4:3` 1440×1080, `9:16` 1080×1920)
- **Presets directory:** `src/presets/` (reference: `src/presets/juunYouLany.ts`)
- **Shared GPU-safe chrome & easing:** `src/components/SharedChrome.tsx`, `src/components/motion.ts`
- **Photo prep helper:** `scripts/prepare-photos.py`
- **Audio energy helper:** `scripts/extract-audio-energy.py`
- **Assets & outputs:** `public/photos/`, `public/audio/`, `out/`

## Modular Scene Library (14 Blocks in `src/scenes/`)

Pick and sequence scenes that match each lyric's literal metaphor and emotional arc:

1. `S01IgNotesStory.tsx` — IG Notes avatar pan (one word per avatar) → IG Story Editor UI.
2. `S02SunMoonScrapbook.tsx` — 3-layer 3D parallax notebook scrapbook wall (Polaroids + red thread + warm/cool lighting shift).
3. `S02MacDesktopFigma.tsx` — macOS desktop folders (`memories`/`moments`) + `.jpeg` files + Figma bounding-box resize cursor.
4. `S03SpinningClock.tsx` — Spinning iOS Clock widget + curved `<textPath>` rim lyrics + floating digital time pills (best for time/night lyrics).
5. `S04OceanDepth.tsx` — Magazine Depth cutout (giant typography behind subject's hair) + paint-stroke color reveal + Pantone swatch.
6. `S05PuzzleGoogle.tsx` — 4×3 `PUZZLE LOCKER 12/12` → 3D tile shatter → Dark-Mode Google Search typing & centered button click.
7. `S06GoogleSerpFlash.tsx` — Custom Dark-Mode Google SERP + Knowledge Panel (`Match: 100%`) → match-cut zoom into full-bleed flash/stardust photo.
8. `S07ArrowChat.tsx` — Heartbeat EKG line + diagonal vector arrow + iOS push banner + 3D tilted iPhone chat UI.
9. `S07GoogleMapsStreet.tsx` — Google Maps street-name lyrics + sliding Place Card (`★ 5.0`) photo carousel (great for yearbook/travel/place lyrics).
10. `S08SpotifyHighlight.tsx` — Spotify Desktop fullscreen lyrics + animated blue OS text-selection highlight drag.
11. `S09FloatingIMessage.tsx` — Floating 3D iMessage bubbles with bubble-to-bubble camera focus tracking.
12. `S10PinterestMasonry.tsx` — 3D tilted dark-mode Pinterest 3-column photo masonry board.
13. `S11PhotoboothMat.tsx` — Green gridded cutting mat + vintage newspaper + dual 4-frame Photobooth strips.
14. `S12AppleNotesFinale.tsx` — Apple Notes (`< All iCloud`) + hand-drawn red oval → Monochrome Finale Polaroid + subtle credits + fade to black.

## Locked Quality & Motion Craft Rules

Always follow these rules unless the user explicitly overrides them:

- **Default format:** `1:1` (`1080×1080`), **60 fps**, `showWaveform: false` (keep bottom frame clean).
- **Zero vibration / zero overshoot:** Use critically damped springs (`damping: 28`) and smooth C2 cubic-bezier curves (`sCurve`, `settle`, `bellPulse` from `src/components/motion.ts`). Never attach twitchy `onset` bumps, camera recoil shakes, or oscillating `Math.sin` camera wobble.
- **Balanced camera rhythm (Active vs. Calm):**
  - Keep **active moving/tracking cameras** strictly on spatial/multi-object scenes (`S01` IG Notes row, `S02` 3D Scrapbook, `S06` SERP match-cut zoom, `S09` Floating iMessage focus-follow, `S10` 3D Pinterest Masonry).
  - Keep **clean UI & intimate scenes calm and grounded** (`S04` Ocean Depth, `S05` Puzzle/Google Search, `S07` EKG Arrow/iPhone Chat, `S08` Spotify Lyrics, `S11` Photobooth Mat, `S12` Apple Notes & Finale Polaroid).
- **100% Pure GPU 60fps:** Never use SVG `<feTurbulence>`, per-frame CSS `filter: grayscale()/blur()`, `backdropFilter`, `mixBlendMode: 'screen'` over 1080p frames, or `left`/`top` layout animations. Always pre-render static B&W/monochrome/dark photo variants via `scripts/prepare-photos.py` and transition via GPU `opacity` and `translate3d`.
- **Face-centered framing:** After running `scripts/prepare-photos.py`, visually inspect the cropped `1:1` and `4:3` hero photos with `read_file` to guarantee faces are never clipped.
- **Subject cutout (for Magazine Depth):** When using `S04OceanDepth`, generate a pixel-aligned binary black/white segmentation mask of the hero `1:1` photo (via `image-generator`) and apply it as the alpha channel onto the **unmodified original** `1:1` photo so the real face is never altered. Visually verify alignment on a bright test band via `read_file`.

## Step-by-Step Workflow

### 1. Prepare Media & Verify Exact Vocal Timestamps

1. Copy the user's audio file into `D:\Projects\mixed-media-lyric-studio\public\audio\<slug>.mp3`.
2. Slice focused 10–15s MP3 clips around the target chorus/bridge and listen directly with `read_file` to lock every scene boundary and key word to ~0.05–0.1s precision.
3. Run photo prep (and inspect cropped outputs with `read_file`):
   ```powershell
   Set-Location 'D:\Projects\mixed-media-lyric-studio'; python scripts/prepare-photos.py <slug> <heroIdx> "<img1>" "<img2>" ...
   ```
4. If waveform/audio envelope is needed, run:
   ```powershell
   Set-Location 'D:\Projects\mixed-media-lyric-studio'; python scripts/extract-audio-energy.py "public/audio/<slug>.mp3" <startSec> <durationSec>
   ```

### 2. Create Preset & Register Composition

1. Derive the color palette from the user's photos (e.g., dominant outfit/scarf color as `palette.accent`) plus warm cream `#F3EFE6` and obsidian `#0B0B0D`.
2. Add a new preset file `src/presets/<slug>.ts`, wire selected scene modules in a composition, and register `<Composition id="<PascalName>" ... />` in `src/Root.tsx`.
3. Verify zero TypeScript errors:
   ```powershell
   Set-Location 'D:\Projects\mixed-media-lyric-studio'; npm run typecheck
   ```

### 3. Preview First, Then Render Full Quality

- **Default to preview-first:** Let the user review in Remotion Studio (`npm run start`) or inspect verification stills (`npx remotion still ... --frame=N`) before rendering the full MP4, especially for cursor positions and Magazine Depth alignment.
- When the user approves rendering, export full-quality H.264 MP4:
  ```powershell
  Set-Location 'D:\Projects\mixed-media-lyric-studio'; npx remotion render src/index.ts <PascalName> out/<slug>-1x1.mp4 --codec=h264 --pixel-format=yuv420p --crf=15 --jpeg-quality=96
  ```
- Inspect the rendered MP4 or key frames with `read_file` and return a clickable `file:///` link (plus posting captions/hashtags if requested).
