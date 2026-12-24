import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MixedMediaPreset } from './types';
import { SHOWCASE_TIMELINE } from './presets/juunYouLany';
import { FilmOverlay, MiniWaveformBar } from './components/SharedChrome';
import { EASE_OUT } from './components/motion';
import { S01IgNotesStory } from './scenes/S01IgNotesStory';
import { S02SunMoonScrapbook } from './scenes/S02SunMoonScrapbook';
import { S04OceanDepth } from './scenes/S04OceanDepth';
import { S05PuzzleGoogle } from './scenes/S05PuzzleGoogle';
import { S06GoogleSerpFlash } from './scenes/S06GoogleSerpFlash';
import { S07ArrowChat } from './scenes/S07ArrowChat';
import { S08SpotifyHighlight } from './scenes/S08SpotifyHighlight';
import { S09FloatingIMessage } from './scenes/S09FloatingIMessage';
import { S10PinterestMasonry } from './scenes/S10PinterestMasonry';
import { S11PhotoboothMat } from './scenes/S11PhotoboothMat';
import { S12AppleNotesFinale } from './scenes/S12AppleNotesFinale';

const OVERLAP = 10;

const SmoothSceneWrap: React.FC<{
  fadeInFrames?: number;
  children: React.ReactNode;
}> = ({ fadeInFrames = OVERLAP, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fin =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          easing: EASE_OUT,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  const opacity = frame < durationInFrames ? fin : 0;

  return <AbsoluteFill style={{ opacity, willChange: 'opacity' }}>{children}</AbsoluteFill>;
};

export const MixedMediaShowcase: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const sec = (s: number) => Math.round(s * fps);
  const range = (w: { start: number; end: number }, tail = OVERLAP) => ({
    from: sec(w.start),
    durationInFrames: Math.max(1, sec(w.end) - sec(w.start) + tail),
  });

  const t = frame / fps;
  const isDarkBottom =
    (t >= 2.4 && t < 5.55) ||
    (t >= 20.8 && t < 30.35) ||
    (t >= 35.3 && t < 39.85) ||
    (t >= 44.2 && t < 50.85);
  const waveformFadeOut = interpolate(frame, [durationInFrames - 75, durationInFrames - 20], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const r1 = range(SHOWCASE_TIMELINE.s01IgNotesStory);
  const r2 = range(SHOWCASE_TIMELINE.s02SunMoonScrapbook);
  const r4 = range(SHOWCASE_TIMELINE.s04OceanDepth);
  const r5 = range(SHOWCASE_TIMELINE.s05PuzzleGoogle);
  const r6 = range(SHOWCASE_TIMELINE.s06GoogleSerpFlash);
  const r7 = range(SHOWCASE_TIMELINE.s07ArrowChat);
  const r8 = range(SHOWCASE_TIMELINE.s08SpotifyHighlight);
  const r9 = range(SHOWCASE_TIMELINE.s09FloatingIMessage);
  const r10 = range(SHOWCASE_TIMELINE.s10PinterestMasonry);
  const r11 = range(SHOWCASE_TIMELINE.s11PhotoboothMat);
  const r12 = {
    from: sec(SHOWCASE_TIMELINE.s12AppleNotesFinale.start),
    durationInFrames: durationInFrames - sec(SHOWCASE_TIMELINE.s12AppleNotesFinale.start),
  };

  return (
    <AbsoluteFill style={{ backgroundColor: preset.palette.obsidian }}>
      <Audio
        src={preset.audioSrc}
        startFrom={sec(preset.audioStartSec)}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const fadeOut = interpolate(f, [durationInFrames - 65, durationInFrames], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return 0.96 * fadeIn * fadeOut;
        }}
      />

      <Sequence from={r1.from} durationInFrames={r1.durationInFrames} name="01 IG Notes Pan + IG Story Editor">
        <SmoothSceneWrap fadeInFrames={0}>
          <S01IgNotesStory preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r2.from} durationInFrames={r2.durationInFrames} name="02 Sun to the Moon (3D Gimbal Scrapbook)">
        <SmoothSceneWrap fadeInFrames={8}>
          <S02SunMoonScrapbook preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r4.from} durationInFrames={r4.durationInFrames} name="03 Ocean Blue Magazine Depth (Orbiting 3D)">
        <SmoothSceneWrap fadeInFrames={10}>
          <S04OceanDepth preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r5.from} durationInFrames={r5.durationInFrames} name="04 Puzzle Locker 12/12 + Tracking Google Search">
        <SmoothSceneWrap fadeInFrames={10}>
          <S05PuzzleGoogle preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r6.from} durationInFrames={r6.durationInFrames} name="05 Google SERP + Crane Starlight Flash">
        <SmoothSceneWrap fadeInFrames={8}>
          <S06GoogleSerpFlash preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r7.from} durationInFrames={r7.durationInFrames} name="06 EKG Arrow + iOS Banner + Orbiting iPhone Chat">
        <SmoothSceneWrap fadeInFrames={10}>
          <S07ArrowChat preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r8.from} durationInFrames={r8.durationInFrames} name="07 Spotify Lyrics + Active Highlight Tracking">
        <SmoothSceneWrap fadeInFrames={10}>
          <S08SpotifyHighlight preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r9.from} durationInFrames={r9.durationInFrames} name="08 Floating 3D iMessage (Bubble-to-Bubble Follow)">
        <SmoothSceneWrap fadeInFrames={8}>
          <S09FloatingIMessage preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r10.from} durationInFrames={r10.durationInFrames} name="09 3D Sweeping Pinterest Masonry Feed">
        <SmoothSceneWrap fadeInFrames={10}>
          <S10PinterestMasonry preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r11.from} durationInFrames={r11.durationInFrames} name="10 Tabletop Crane Photobooth Strips">
        <SmoothSceneWrap fadeInFrames={10}>
          <S11PhotoboothMat preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      <Sequence from={r12.from} durationInFrames={r12.durationInFrames} name="11 Apple Notes Tracking + Finale Monochrome Polaroid">
        <SmoothSceneWrap fadeInFrames={10}>
          <S12AppleNotesFinale preset={preset} />
        </SmoothSceneWrap>
      </Sequence>

      {/* Optional mini waveform (disabled by default in preset per user request) */}
      {preset.showWaveform && <MiniWaveformBar darkBg={isDarkBottom} opacity={0.78 * waveformFadeOut} />}

      <FilmOverlay />
    </AbsoluteFill>
  );
};
