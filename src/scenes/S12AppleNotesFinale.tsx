import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MixedMediaPreset } from '../types';
import {
  HandDrawnCircle,
  PaperBackdrop,
  PolaroidCard,
  RecHud,
  StardustField,
} from '../components/SharedChrome';
import { EASE_OUT, sCurve, settle } from '../components/motion';

// 50.85s - 58.20s (7.35s local): "You... I'm nothing without you" -> Soft Whispered Outro!
// Part A (0.00s - 3.65s): SIGNATURE APPLE NOTES (`< All iCloud`) iPhone Screen + Poetic Body Text + Hand-Drawn Red Circle on "you" (Ref Video #2 00:19-00:22!)
// Part B (3.65s - 7.35s): HERO FINALE MONOCHROME POLAROID (FAVORITE PHOTO #2 juun-2-wide) + Editorial Credits Roll + Cinema Fade to Black!
export const S12AppleNotesFinale: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  // PART A: Apple Notes typing ("i'm nothing without you") + red circle on "you"
  const noteTitle = "i'm nothing without ";
  const titleChars = Math.floor(
    interpolate(t, [0.15, 1.95], [0, noteTitle.length], {
      easing: EASE_OUT,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const showYouWord = t >= 1.9;
  const youWordIn = spring({
    frame: Math.max(0, frame - Math.round(1.9 * fps)),
    fps,
    config: { damping: 28, stiffness: 165 },
  });
  const bodyFull =
    "I keep searching through every memory, every screen, every quiet night — and every road still leads right back to you.";
  const bodyChars = Math.floor(
    interpolate(t, [0.65, 2.85], [0, bodyFull.length], {
      easing: EASE_OUT,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const noteCircle = sCurve(t, 2.25, 3.05);

  // CALM, AUTHENTIC APPLE NOTES + PEACEFUL GROUNDED FINALE POLAROID!
  const notePanX = 0;
  const notePanY = 0;
  const noteRotY = 0;
  const noteRotZ = 0;
  const noteZoom = 1.0 + 0.04 * sCurve(t, 1.8, 3.3);

  const toFinale = sCurve(t, 3.45, 3.95);

  const monoProgress = sCurve(t, 5.15, 6.0);
  const finalUnderline = sCurve(t, 5.45, 6.15);
  const creditsIn = sCurve(t, 5.35, 6.05);
  const finaleRotY = 0;
  const finaleRotX = 0;
  const finaleScale = 1.0;
  const imgBreath = 1.0 + 0.055 * settle(t, 3.6, 7.35);
  const fadeToBlack = sCurve(t, 6.35, 7.32);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
      {/* PART A: Authentic Apple Notes (`< All iCloud`) Screen (Ref Video #2 00:19-00:22!) */}
      {t < 4.02 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            opacity: 1 - toFinale,
            transform: `perspective(1200px) rotateY(${noteRotY.toFixed(2)}deg) rotateZ(${noteRotZ.toFixed(2)}deg) translate3d(${notePanX.toFixed(1)}px, ${notePanY.toFixed(1)}px, 0) scale(${(noteZoom + toFinale * 0.1).toFixed(4)})`,
            willChange: 'transform, opacity',
          }}
        >
          {/* Authentic iPhone Status Bar + Dynamic Island */}
          <div
            style={{
              height: 92,
              padding: '26px 54px 0 54px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span className="font-sans" style={{ fontSize: 28, fontWeight: 700, color: '#111111' }}>
              8:00
            </span>
            <div style={{ width: 210, height: 48, borderRadius: 999, backgroundColor: '#0A0A0C' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#111111', fontSize: 20, fontWeight: 700 }}>
              <span>•••</span>
              <span>5G</span>
              <div style={{ width: 42, height: 22, borderRadius: 6, border: '2px solid #111', padding: 2 }}>
                <div style={{ width: '82%', height: '100%', backgroundColor: '#111', borderRadius: 2 }} />
              </div>
            </div>
          </div>

          {/* Apple Notes Golden Navigation Bar */}
          <div
            style={{
              padding: '28px 54px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#D89E00',
              fontSize: 28,
              fontWeight: 500,
            }}
          >
            <div className="font-sans" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 38, lineHeight: 1 }}>‹</span>
              <span>All iCloud</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 28 }}>
              <span>↑</span>
              <span>⋯</span>
              <span className="font-sans" style={{ fontWeight: 700 }}>Done</span>
            </div>
          </div>

          {/* Note Content Body */}
          <div style={{ padding: '74px 74px 0 74px' }}>
            <div className="font-mono" style={{ fontSize: 16, color: '#8E8E93', marginBottom: 24, textAlign: 'center' }}>
              December 3 · 20:28 · {subjectName} Archive
            </div>

            {/* Giant Bold Note Title with Hand-Drawn Red Oval circling "you" */}
            <div
              className="font-sans"
              style={{
                fontSize: 78,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: '#111113',
                lineHeight: 1.12,
              }}
            >
              <span>{noteTitle.slice(0, titleChars)}</span>
              {showYouWord && (
                <span style={{ position: 'relative', display: 'inline-block', opacity: youWordIn, color: palette.ink }}>
                  you
                  <HandDrawnCircle
                    progress={noteCircle}
                    color={palette.accent}
                    width={195}
                    height={92}
                    strokeWidth={5.5}
                    style={{ left: -24, top: 0 }}
                  />
                </span>
              )}
              {!showYouWord && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 4,
                    height: 68,
                    backgroundColor: '#D89E00',
                    marginLeft: 4,
                    verticalAlign: 'middle',
                  }}
                />
              )}
            </div>

            {/* Poetic secondary paragraph typing smoothly beneath */}
            <div
              className="font-sans"
              style={{
                marginTop: 42,
                fontSize: 32,
                fontWeight: 400,
                color: '#48484A',
                lineHeight: 1.55,
                maxWidth: 880,
              }}
            >
              {bodyFull.slice(0, bodyChars)}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PART B: HERO FINALE MONOCHROME POLAROID + EDITORIAL CREDITS */}
      {t >= 3.4 && (
        <AbsoluteFill style={{ opacity: toFinale, willChange: 'opacity' }}>
          <PaperBackdrop tint={palette.cream}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255,253,248,0.68) 0%, rgba(190,178,160,0.34) 72%, rgba(120,110,96,0.46) 100%)',
                pointerEvents: 'none',
              }}
            />

            <StardustField t={t} opacity={monoProgress * 0.45 * (1 - fadeToBlack)} />

            <RecHud
              label={`FINALE · ${preset.title.toUpperCase()} · ${preset.artist.toUpperCase()}`}
              accent={palette.accent}
              globalFrameOffset={Math.round(50.85 * fps)}
              style={{ position: 'absolute', top: 42, left: 48, opacity: 0.72 }}
            />

            <AbsoluteFill
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingBottom: 38,
                transform: `perspective(1250px) rotateX(${finaleRotX.toFixed(2)}deg) rotateY(${finaleRotY.toFixed(2)}deg) scale(${finaleScale.toFixed(4)})`,
                willChange: 'transform',
              }}
            >
              <PolaroidCard
                src={photos.heroWide}
                monoSrc={photos.heroMonoWide}
                monoOpacity={monoProgress}
                width={700}
                aspect="4:3"
                leftCaption={`${subjectName.toUpperCase()} · ${subjectGroup.toUpperCase()}`}
                rightCaption="02 / 02 ♥"
                accent={palette.accent}
                imgScale={imgBreath}
                style={{
                  transform: `scale(${interpolate(toFinale, [0, 1], [0.92, 1]).toFixed(4)}) translateZ(0)`,
                }}
              />

              {/* Final Lyric + Mirrored Reflection */}
              <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <span className="font-sans" style={{ fontSize: 60, fontWeight: 800, letterSpacing: '-0.04em', color: palette.ink }}>
                    nothing without
                  </span>
                  <span className="font-serif" style={{ fontSize: 78, fontStyle: 'italic', color: palette.accent, position: 'relative' }}>
                    you!
                    <svg width="138" height="18" viewBox="0 0 138 18" fill="none" style={{ position: 'absolute', left: -6, bottom: -2 }}>
                      <path
                        d="M 4 11 C 44 6, 94 6, 134 12"
                        stroke={palette.accent}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray="145"
                        strokeDashoffset={145 * (1 - finalUnderline)}
                      />
                    </svg>
                  </span>
                </div>

                {/* Minimalist Editorial Credits Footer (inspired by Hindia 00:37-00:39!) */}
                <div
                  className="font-mono"
                  style={{
                    marginTop: 18,
                    display: 'flex',
                    gap: 18,
                    fontSize: 13,
                    letterSpacing: '0.16em',
                    color: 'rgba(22,20,18,0.5)',
                    opacity: creditsIn,
                  }}
                >
                  <span>FEAT. {subjectName.toUpperCase()} ({subjectGroup.toUpperCase()})</span>
                  <span>·</span>
                  <span>MUSIC: {preset.title.toUpperCase()} — {preset.artist.toUpperCase()}</span>
                </div>
              </div>
            </AbsoluteFill>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#050506',
                opacity: fadeToBlack,
                pointerEvents: 'none',
                zIndex: 80,
              }}
            />
          </PaperBackdrop>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
