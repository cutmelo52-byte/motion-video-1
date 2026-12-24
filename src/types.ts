export type AspectPreset = '1:1' | '4:3' | '9:16';

export const ASPECT_DIMENSIONS: Record<AspectPreset, { width: number; height: number }> = {
  '1:1': { width: 1080, height: 1080 },
  '4:3': { width: 1440, height: 1080 },
  '9:16': { width: 1080, height: 1920 },
};

export interface ThemePalette {
  cream: string;
  creamLine: string;
  ink: string;
  inkSoft: string;
  obsidian: string;
  accent: string;
  accentBright: string;
  secondary: string;
  secondaryLight: string;
  googleBg: string;
  googleCard: string;
  googleBlue: string;
}

export interface PhotoBank {
  hero: string; // Primary favorite 1:1 photo (juun-2)
  heroWide: string; // Primary favorite 4:3 photo
  heroBw: string; // Pre-rendered B&W
  heroDark: string; // Pre-rendered dark moody B&W
  heroMonoWide: string; // Pre-rendered warm monochrome 4:3
  heroCutout: string; // Pixel-exact transparent subject cutout
  heroCutoutBw: string; // Pre-rendered B&W cutout
  flash: string; // Mirror flash / starlight photo (juun-4)
  flashWide: string;
  gallery: string[]; // All 1:1 photos [p1, p2, p3, p4, p5]
  galleryWide: string[]; // All 4:3 photos
}

export interface MixedMediaPreset {
  id: string;
  title: string;
  artist: string;
  subjectName: string;
  subjectGroup: string;
  subjectHandle: string;
  archiveDomain: string;
  aspect: AspectPreset;
  fps: number;
  audioSrc: string;
  audioStartSec: number;
  durationSec: number;
  showWaveform: boolean;
  palette: ThemePalette;
  photos: PhotoBank;
}

export interface SceneWindow {
  start: number;
  end: number;
}
