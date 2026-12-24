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
import { MaskedReveal, PaperBackdrop, RecHud } from '../components/SharedChrome';
import { EASE_IO, sCurve, settle } from '../components/motion';

// 10.15s - 15.10s (4.95s local): "You're my ocean, painted blue"
// Magazine Depth Cutout ("OCEAN" BEHIND Juun's sunlit hair) + H2H Ocean Blue Brushstroke Wash (100% pure GPU!)
export const S04OceanDepth: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette } = preset;

  const youreMyIn = spring({
    frame: Math.max(0, frame - Math.round(0.08 * fps)),
    fps,
    config: { damping: 28, stiffness: 135 },
  });
  const oceanWordIn = spring({
    frame: Math.max(0, frame - Math.round(0.82 * fps)),
    fps,
    config: { damping: 28, stiffness: 145 },
  });
  const paintedIn = spring({
    frame: Math.max(0, frame - Math.round(2.25 * fps)),
    fps,
    config: { damping: 28, stiffness: 140 },
  });
  const blueWordIn = spring({
    frame: Math.max(0, frame - Math.round(3.15 * fps)),
    fps,
    config: { damping: 28, stiffness: 145 },
  });

  const paintSweep = sCurve(t, 2.25, 3.75);
  const wave2Sweep = sCurve(t, 2.42, 3.88);
  const wave3Sweep = sCurve(t, 2.6, 4.0);

  // CALM & CRISP GALLERY CAMERA: Steady editorial framing so eyes focus on Magazine Depth & Ocean Blue brush!
  const rotY = interpolate(t, [0, 4.95], [2.2, -2.2], { easing: EASE_IO });
  const rotX = 0;
  const rotZ = 0;
  const camPanX = 0;
  const camScale = 1.0;
  const photoZoom = 1.02 + 0.06 * settle(t, 0, 4.95);
  const magTextX = interpolate(sCurve(t, 0.65, 3.8), [0, 1], [-48, 22]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <PaperBackdrop tint={palette.cream}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(125deg, rgba(58, 155, 255, 0.34) 0%, rgba(123, 201, 255, 0.28) 45%, rgba(20, 62, 128, 0.16) 100%)',
            transformOrigin: 'left center',
            transform: `scaleX(${paintSweep.toFixed(4)})`,
            opacity: paintSweep > 0.005 ? 1 : 0,
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />

        <svg
          width="1080"
          height="1080"
          viewBox="0 0 1080 1080"
          fill="none"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <path
            d="M -60 420 C 180 300, 420 550, 720 410 C 900 325, 1020 380, 1150 330"
            stroke={palette.secondary}
            strokeWidth="136"
            strokeLinecap="round"
            opacity="0.22"
            strokeDasharray="1550"
            strokeDashoffset={1550 * (1 - paintSweep)}
          />
          <path
            d="M -80 650 C 210 740, 520 530, 820 660 C 960 720, 1060 660, 1160 620"
            stroke={palette.secondaryLight}
            strokeWidth="96"
            strokeLinecap="round"
            opacity="0.3"
            strokeDasharray="1550"
            strokeDashoffset={1550 * (1 - wave2Sweep)}
          />
          <path
            d="M -50 545 C 240 465, 510 640, 840 520 C 970 475, 1070 525, 1160 490"
            stroke="#FFFFFF"
            strokeWidth="26"
            strokeLinecap="round"
            opacity="0.34"
            strokeDasharray="1550"
            strokeDashoffset={1550 * (1 - wave3Sweep)}
          />
        </svg>

        <RecHud
          label="COLOR STUDY · H2H SKY BLUE"
          accent={palette.accent}
          globalFrameOffset={Math.round(10.15 * fps)}
          style={{ position: 'absolute', top: 44, left: 48 }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) translate3d(${camPanX.toFixed(1)}px, 0, 0) scale(${camScale.toFixed(4)})`,
            willChange: 'transform',
          }}
        >
          <div style={{ marginBottom: 24, display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <MaskedReveal progress={youreMyIn}>
              <span className="font-serif" style={{ fontSize: 66, fontStyle: 'italic', color: palette.inkSoft, display: 'inline-block' }}>
                you’re my
              </span>
            </MaskedReveal>
            <MaskedReveal progress={oceanWordIn}>
              <span className="font-sans" style={{ fontSize: 82, fontWeight: 800, letterSpacing: '-0.04em', color: palette.ink, display: 'inline-block' }}>
                ocean,
              </span>
            </MaskedReveal>
          </div>

          <div
            style={{
              position: 'relative',
              width: 560,
              height: 560,
              borderRadius: 14,
              padding: 16,
              backgroundColor: '#FAF8F3',
              boxShadow: '0 24px 52px rgba(14, 28, 56, 0.24)',
              transform: `scale(${interpolate(youreMyIn, [0, 1], [0.92, 1]).toFixed(4)}) translateZ(0)`,
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 6, backgroundColor: '#141315' }}>
              {paintSweep < 0.99 && (
                <Img
                  src={photos.heroBw}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${photoZoom.toFixed(4)}) translateZ(0)` }}
                />
              )}
              {paintSweep > 0.01 && (
                <Img
                  src={photos.hero}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${photoZoom.toFixed(4)}) translateZ(0)`, opacity: paintSweep }}
                />
              )}
              {paintSweep > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(58,155,255,0.22) 0%, transparent 55%, rgba(123,201,255,0.18) 100%)',
                    opacity: paintSweep,
                    pointerEvents: 'none',
                  }}
                />
              )}

              {/* Magazine Depth Text BEHIND Juun's sunlit hair! */}
              <div
                className="font-sans"
                style={{
                  position: 'absolute',
                  top: 36,
                  left: -20,
                  right: -20,
                  textAlign: 'center',
                  fontSize: 154,
                  fontWeight: 800,
                  letterSpacing: '-0.055em',
                  lineHeight: 0.9,
                  color: paintSweep > 0.4 ? palette.secondaryLight : 'rgba(255,255,255,0.9)',
                  opacity: interpolate(oceanWordIn, [0, 1], [0, 0.94]),
                  transform: `translate3d(${magTextX.toFixed(1)}px, 0, 0)`,
                  pointerEvents: 'none',
                }}
              >
                OCEAN
              </div>

              {paintSweep < 0.99 && (
                <Img
                  src={photos.heroCutoutBw}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${photoZoom.toFixed(4)}) translateZ(0)`, opacity: 1 - paintSweep }}
                />
              )}
              {paintSweep > 0.01 && (
                <Img
                  src={photos.heroCutout}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${photoZoom.toFixed(4)}) translateZ(0)`, opacity: paintSweep }}
                />
              )}

              {paintSweep > 0.01 && paintSweep < 0.99 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: 8,
                    backgroundColor: palette.secondaryLight,
                    transform: `translate3d(${(paintSweep * 528).toFixed(1)}px, 0, 0)`,
                    opacity: 0.85,
                  }}
                />
              )}
            </div>

            <div
              style={{
                position: 'absolute',
                right: -84,
                bottom: 32,
                width: 176,
                backgroundColor: '#FFFFFF',
                borderRadius: 10,
                padding: 10,
                boxShadow: '0 16px 34px rgba(14, 24, 48, 0.22)',
                transform: `rotate(6deg) translate3d(0, ${interpolate(blueWordIn, [0, 1], [30, 0]).toFixed(1)}px, 0) scale(${interpolate(blueWordIn, [0, 1], [0.8, 1]).toFixed(4)})`,
                opacity: blueWordIn,
              }}
            >
              <div style={{ height: 88, borderRadius: 6, background: `linear-gradient(135deg, ${palette.secondary}, ${palette.secondaryLight})`, marginBottom: 8 }} />
              <div className="font-sans" style={{ fontSize: 14, fontWeight: 800, color: palette.ink }}>OCEAN BLUE</div>
              <div className="font-mono" style={{ fontSize: 11, color: palette.inkSoft, marginTop: 2 }}>H2H · #5BB5FF</div>
            </div>
          </div>

          <div style={{ marginTop: 28, position: 'relative', display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <MaskedReveal progress={paintedIn}>
              <span className="font-sans" style={{ fontSize: 74, fontWeight: 800, letterSpacing: '-0.04em', color: palette.ink, display: 'inline-block' }}>
                painted
              </span>
            </MaskedReveal>
            <span
              className="font-serif"
              style={{
                fontSize: 94,
                fontStyle: 'italic',
                color: palette.secondary,
                position: 'relative',
                opacity: blueWordIn,
                transform: `translate3d(0, ${interpolate(blueWordIn, [0, 1], [20, 0]).toFixed(1)}px, 0)`,
                display: 'inline-block',
              }}
            >
              blue.
              <svg width="200" height="24" viewBox="0 0 200 24" fill="none" style={{ position: 'absolute', left: -8, bottom: -6 }}>
                <path
                  d="M 6 15 C 62 7, 134 6, 194 13"
                  stroke={palette.secondary}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="210"
                  strokeDashoffset={210 * (1 - sCurve(t, 3.15, 3.85))}
                />
              </svg>
            </span>
          </div>
        </div>
      </PaperBackdrop>
    </AbsoluteFill>
  );
};
