# Motion Video 1 (Mixed-Media Lyric Studio)

Modular **Remotion + React + TypeScript** motion-graphics engine for creating viral **Digital OS & Analog Scrapbook** lyric edits (`1:1`, `4:3`, `9:16` · 60fps · pure GPU · zero jitter).

Built with an accompanying **Antigravity Skill** at `.agents/skills/motion-video-1/SKILL.md`.

## Included 14 Modular Scene Blocks (`src/scenes/`)

| Scene File | Visual Style |
|---|---|
| `S01IgNotesStory.tsx` | Instagram Notes horizontal avatar pan + Instagram Story Editor UI |
| `S02SunMoonScrapbook.tsx` | 3-layer 3D parallax notebook scrapbook wall with Polaroids & red thread |
| `S02MacDesktopFigma.tsx` | macOS desktop (`memories`/`moments` folders) + Figma bounding-box resize cursor |
| `S03SpinningClock.tsx` | Spinning iOS Clock widget with circular curved SVG rim lyrics & time pills |
| `S04OceanDepth.tsx` | Magazine-cover depth cutout (giant text behind subject's hair) + paint-stroke wash |
| `S05PuzzleGoogle.tsx` | 4×3 `PUZZLE LOCKER 12/12` → 3D tile shatter → Dark-Mode Google Search click |
| `S06GoogleSerpFlash.tsx` | Custom Dark-Mode Google SERP + Knowledge Panel (`Match: 100%`) → Match-cut starlight flash |
| `S07ArrowChat.tsx` | Heartbeat EKG line + crimson vector arrow + iOS push banner + 3D iPhone chat |
| `S07GoogleMapsStreet.tsx` | Google Maps street-name lyric reveal + Place Card (`★ 5.0`) photo carousel |
| `S08SpotifyHighlight.tsx` | Spotify Desktop fullscreen lyrics + animated blue OS text-selection drag |
| `S09FloatingIMessage.tsx` | Floating 3D iMessage bubbles with bubble-to-bubble camera focus tracking |
| `S10PinterestMasonry.tsx` | 3D tilted dark-mode Pinterest 3-column masonry feed |
| `S11PhotoboothMat.tsx` | Green gridded cutting mat + vintage newspaper + dual 4-frame Photobooth strips |
| `S12AppleNotesFinale.tsx` | Authentic Apple Notes (`< All iCloud`) + red circle → Monochrome Finale Polaroid + credits |

## Quick Start

```powershell
npm install
npm run start      # Open Remotion Studio preview
npm run typecheck  # Verify TypeScript
npm run render     # Render full-quality 1080x1080 60fps MP4
```

## Helper Scripts (`scripts/`)

- `scripts/prepare-photos.py` — Crops raw photos to face-centered `1:1` (`1080×1080`) & `4:3` (`960×720`) plus pre-rendered B&W/monochrome/dark static assets (eliminating runtime CSS filter lag).
- `scripts/extract-audio-energy.py` — Extracts silky Gaussian-smoothed 60fps audio envelopes into `src/audioEnergy.ts`.
