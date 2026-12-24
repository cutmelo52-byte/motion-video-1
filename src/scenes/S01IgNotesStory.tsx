import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MixedMediaPreset } from '../types';
import { LightLeakFlash, MaskedReveal } from '../components/SharedChrome';
import { EASE_IN, EASE_OUT, bellPulse, sCurve, settle } from '../components/motion';

// 0.00s - 5.55s:
// Part A (0.00s - 2.48s): Instagram Notes Avatar Row Horizontal Pan ("'cause" -> "you're" -> "the one" -> "I needed")
// Part B (2.48s - 5.55s): Instagram Story Editor Full-Bleed UI ("this whole time." + Favorite Hero Photo #2 + Light Leak Drop!)
export const S01IgNotesStory: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectHandle } = preset;

  const noteItems = [
    { word: "'cause", handle: 'juun.01', photo: photos.gallery[0], at: 0.04 },
    { word: "you're", handle: 'juun.02', photo: photos.hero, at: 0.35 },
    { word: 'the one', handle: 'juun.03', photo: photos.gallery[2], at: 0.85 },
    { word: 'I needed', handle: subjectHandle, photo: photos.gallery[4], at: 1.42 },
  ];

  // ACTIVE FOLLOWING CAMERA: Actively glides from avatar 1 -> 2 -> 3 -> 4 in synced steps with 3D bank!
  const step1 = sCurve(t, 0.25, 0.72);
  const step2 = sCurve(t, 0.78, 1.25);
  const step3 = sCurve(t, 1.32, 1.85);
  const rowPanX = 270 - 328 * step1 - 328 * step2 - 328 * step3 - 35 * t;
  const panBank =
    (bellPulse(t, 0.25, 0.72) + bellPulse(t, 0.78, 1.25) + bellPulse(t, 1.32, 1.85)) * 6.5;
  const notesCamScale = 1.06 - panBank * 0.01 + 0.08 * sCurve(t, 1.85, 2.5);

  // Smooth crossfade + dive into IG Story Editor (2.32s -> 2.62s)
  const storyEnter = sCurve(t, 2.32, 2.62);
  const heroBlend = sCurve(t, 3.25, 3.62);

  const wholeIn = spring({
    frame: Math.max(0, frame - Math.round(2.5 * fps)),
    fps,
    config: { damping: 28, stiffness: 155 },
  });
  const timeIn = spring({
    frame: Math.max(0, frame - Math.round(3.3 * fps)),
    fps,
    config: { damping: 28, stiffness: 155 },
  });

  const dropZoom = sCurve(t, 4.7, 5.55);
  const dropFade = interpolate(t, [4.75, 5.45], [0, 0.78], {
    easing: EASE_IN,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dropLeak = bellPulse(t, 5.05, 5.55);

  // Calm, crisp IG Story framing (just a subtle slow push-in, zero Dutch tilt!)
  const storyPhotoScale = 1.02 + 0.05 * settle(t, 2.4, 4.9) + dropZoom * 0.14;
  const storyRotZ = 0;
  const storyPanY = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
      {/* PART A: Instagram Notes Avatar Row (Ref Video #2 signature opener!) */}
      {t < 2.68 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FBFBFD',
            opacity: 1 - storyEnter,
            transform: `perspective(1250px) rotateY(${panBank.toFixed(2)}deg) scale(${(notesCamScale + storyEnter * 0.1).toFixed(4)}) translateZ(0)`,
            willChange: 'transform, opacity',
          }}
        >
          {/* Authentic IG DM Search Header Bar */}
          <div
            style={{
              position: 'absolute',
              top: 165,
              left: 84,
              right: 84,
              height: 62,
              borderRadius: 18,
              backgroundColor: '#EFEFF4',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
              gap: 14,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#8E8E93" strokeWidth="2.4" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="#8E8E93" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <span className="font-sans" style={{ fontSize: 22, color: '#8E8E93', fontWeight: 500 }}>
              Search · {preset.title} — {preset.artist}
            </span>
          </div>

          {/* Horizontal Scrolling IG Notes Avatars */}
          <div
            style={{
              position: 'absolute',
              top: 390,
              left: 0,
              display: 'flex',
              alignItems: 'flex-end',
              gap: 88,
              paddingLeft: 140,
              transform: `translate3d(${rowPanX.toFixed(1)}px, 0, 0)`,
              willChange: 'transform',
            }}
          >
            {noteItems.map((item, idx) => {
              const pop = spring({
                frame: Math.max(0, frame - Math.round(item.at * fps)),
                fps,
                config: { damping: 28, stiffness: 175 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: 240,
                    position: 'relative',
                  }}
                >
                  {/* Floating IG Note Speech Bubble */}
                  <div
                    style={{
                      position: 'relative',
                      backgroundColor: '#FFFFFF',
                      borderRadius: 28,
                      padding: '18px 34px',
                      boxShadow: '0 14px 36px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(0,0,0,0.06)',
                      marginBottom: -22,
                      zIndex: 5,
                      opacity: pop,
                      transform: `translate3d(0, ${interpolate(pop, [0, 1], [24, 0]).toFixed(1)}px, 0) scale(${interpolate(pop, [0, 1], [0.82, 1]).toFixed(4)})`,
                    }}
                  >
                    <span
                      className="font-sans"
                      style={{
                        fontSize: 44,
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        color: idx === 2 ? palette.accent : '#111113',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.word}
                    </span>
                    {/* IG Note double thought-dots tail */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -10,
                        left: 42,
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -20,
                        left: 52,
                        width: 9,
                        height: 9,
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>

                  {/* Circular Avatar with subtle IG ring */}
                  <div
                    style={{
                      width: 224,
                      height: 224,
                      borderRadius: '50%',
                      padding: 6,
                      background:
                        idx === 1
                          ? `linear-gradient(135deg, ${palette.accent}, #FF7A59)`
                          : 'linear-gradient(135deg, #D8D8DF, #ECECF0)',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '4px solid #FFFFFF',
                      }}
                    >
                      <Img src={item.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>

                  <span
                    className="font-sans"
                    style={{ marginTop: 18, fontSize: 22, color: '#6E6E73', fontWeight: 500 }}
                  >
                    {item.handle}
                  </span>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* PART B: Full-Bleed Instagram Story Editor UI (Ref Video #1 signature opener!) */}
      {t >= 2.28 && (
        <AbsoluteFill
          style={{
            backgroundColor: palette.obsidian,
            opacity: storyEnter,
            willChange: 'opacity',
          }}
        >
          {/* Smooth photo crossfade juun-5 -> FAVORITE HERO juun-2 */}
          {heroBlend < 0.99 && (
            <Img
              src={photos.gallery[4]}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `translate3d(0, ${storyPanY.toFixed(1)}px, 0) rotateZ(${storyRotZ.toFixed(2)}deg) scale(${storyPhotoScale.toFixed(4)})`,
              }}
            />
          )}
          {heroBlend > 0.01 && (
            <Img
              src={photos.hero}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: heroBlend,
                transform: `translate3d(0, ${storyPanY.toFixed(1)}px, 0) rotateZ(${storyRotZ.toFixed(2)}deg) scale(${storyPhotoScale.toFixed(4)})`,
              }}
            />
          )}

          {/* Subtle legibility gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.58) 100%)',
            }}
          />

          {/* Top-left X Close Button */}
          <div
            style={{
              position: 'absolute',
              top: 46,
              left: 46,
              width: 54,
              height: 54,
              borderRadius: '50%',
              backgroundColor: 'rgba(0,0,0,0.42)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 400,
            }}
          >
            ✕
          </div>

          {/* Right Vertical IG Story Tool Stack (Aa / Sticker / Music / Audio / Sparkles) */}
          <div
            style={{
              position: 'absolute',
              top: 46,
              right: 42,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {['Aa', '☺', '♪', '✦', '⋯'].map((icon, i) => (
              <div
                key={i}
                className="font-sans"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0,0,0,0.44)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: i === 0 ? 22 : 24,
                  fontWeight: 700,
                }}
              >
                {icon}
              </div>
            ))}
          </div>

          {/* Center-bottom Bold IG Story Lyric Overlay */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 120,
              bottom: 185,
              opacity: 1 - dropFade,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap' }}>
              <MaskedReveal progress={wholeIn}>
                <span
                  className="font-sans"
                  style={{
                    fontSize: 82,
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    color: '#FFFFFF',
                    textShadow: '0 8px 28px rgba(0,0,0,0.65)',
                    display: 'inline-block',
                  }}
                >
                  this whole
                </span>
              </MaskedReveal>
              <MaskedReveal progress={timeIn}>
                <span
                  className="font-serif"
                  style={{
                    fontSize: 98,
                    fontStyle: 'italic',
                    color: '#FFFFFF',
                    textShadow: '0 8px 28px rgba(0,0,0,0.65)',
                    display: 'inline-block',
                  }}
                >
                  time<span style={{ color: palette.accentBright }}>.</span>
                </span>
              </MaskedReveal>
            </div>
            <div
              className="font-mono"
              style={{
                marginTop: 10,
                display: 'inline-block',
                backgroundColor: 'rgba(18,18,22,0.72)',
                color: '#FFFFFF',
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 15,
                letterSpacing: '0.08em',
              }}
            >
              ♪ {preset.title} · {preset.artist}
            </div>
          </div>

          {/* Bottom IG Story Action Bar ("Your Story" | "Close Friend" | →) */}
          <div
            style={{
              position: 'absolute',
              left: 46,
              right: 46,
              bottom: 74,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              opacity: 1 - dropFade,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 58,
                borderRadius: 999,
                backgroundColor: 'rgba(24,24,28,0.78)',
                border: '1px solid rgba(255,255,255,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', border: '2px solid #FFF' }}>
                <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="font-sans">Your Story</span>
            </div>

            <div
              style={{
                flex: 1,
                height: 58,
                borderRadius: 999,
                backgroundColor: 'rgba(24,24,28,0.78)',
                border: '1px solid rgba(255,255,255,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: '#22C55E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                }}
              >
                ★
              </span>
              <span className="font-sans">Close Friends</span>
            </div>

            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                color: '#111111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              →
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: palette.obsidian,
              opacity: dropFade,
              pointerEvents: 'none',
            }}
          />
          <LightLeakFlash intensity={dropLeak} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
