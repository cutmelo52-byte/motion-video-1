import { staticFile } from 'remotion';
import { MixedMediaPreset } from '../types';

export const JUUN_YOU_LANY_PRESET: MixedMediaPreset = {
  id: 'JuunUltimateShowcase',
  title: 'you!',
  artist: 'LANY',
  subjectName: 'Juun',
  subjectGroup: 'Hearts2Hearts',
  subjectHandle: 'juun.h2h',
  archiveDomain: 'juun.h2h.archive',
  aspect: '1:1',
  fps: 60,
  audioSrc: staticFile('audio/you-lany.mp3'),
  audioStartSec: 114.9,
  durationSec: 58.2,
  showWaveform: false, // Disabled per user request for a cleaner frame!
  palette: {
    cream: '#F3EFE6',
    creamLine: 'rgba(22, 20, 18, 0.068)',
    ink: '#161412',
    inkSoft: '#4A453F',
    obsidian: '#0B0B0D',
    accent: '#D61F3C',
    accentBright: '#F0294B',
    secondary: '#3A9BFF',
    secondaryLight: '#7BC9FF',
    googleBg: '#1F1F23',
    googleCard: '#28292E',
    googleBlue: '#8AB4F8',
  },
  photos: {
    hero: staticFile('photos/juun-2.jpg'),
    heroWide: staticFile('photos/juun-2-wide.jpg'),
    heroBw: staticFile('photos/juun-2-bw.jpg'),
    heroDark: staticFile('photos/juun-2-dark.jpg'),
    heroMonoWide: staticFile('photos/juun-2-wide-mono.jpg'),
    heroCutout: staticFile('photos/juun-2-cutout.png'),
    heroCutoutBw: staticFile('photos/juun-2-cutout-bw.png'),
    flash: staticFile('photos/juun-4.jpg'),
    flashWide: staticFile('photos/juun-4-wide.jpg'),
    gallery: [
      staticFile('photos/juun-1.jpg'),
      staticFile('photos/juun-2.jpg'),
      staticFile('photos/juun-3.jpg'),
      staticFile('photos/juun-4.jpg'),
      staticFile('photos/juun-5.jpg'),
    ],
    galleryWide: [
      staticFile('photos/juun-1-wide.jpg'),
      staticFile('photos/juun-2-wide.jpg'),
      staticFile('photos/juun-3-wide.jpg'),
      staticFile('photos/juun-4-wide.jpg'),
      staticFile('photos/juun-5-wide.jpg'),
    ],
  },
};

// Curated 11-Scene Active-Camera Showcase Timeline (relative to audioStartSec = 114.9s)
// Restores beloved 3D Sun-to-Moon Scrapbook + EKG Arrow & 3D iPhone Chat while keeping all new OS/Scrapbook highlights!
export const SHOWCASE_TIMELINE = {
  s01IgNotesStory: { start: 0.0, end: 5.55 }, // "'cause you're the one I needed this whole time"
  s02SunMoonScrapbook: { start: 5.55, end: 10.15 }, // "You're the sun to the moon" (RESTORED!)
  s04OceanDepth: { start: 10.15, end: 15.1 }, // "You're my ocean, painted blue"
  s05PuzzleGoogle: { start: 15.1, end: 25.35 }, // "You, I'm nothing without you (Without you, without you)"
  s06GoogleSerpFlash: { start: 25.35, end: 30.35 }, // "You're the light in the dark"
  s07ArrowChat: { start: 30.35, end: 35.3 }, // "You're the arrow through my heart" (RESTORED!)
  s08SpotifyHighlight: { start: 35.3, end: 39.85 }, // "You, I'm nothing without you"
  s09FloatingIMessage: { start: 39.85, end: 44.2 }, // "(Oh, oh) I'm nothing without you"
  s10PinterestMasonry: { start: 44.2, end: 47.7 }, // "(Oh, oh) I'm nothing"
  s11PhotoboothMat: { start: 47.7, end: 50.85 }, // "without you"
  s12AppleNotesFinale: { start: 50.85, end: 58.2 }, // "You... I'm nothing without you" -> Monochrome Polaroid + Credits
} as const;
