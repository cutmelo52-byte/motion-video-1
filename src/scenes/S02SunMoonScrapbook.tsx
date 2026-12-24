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
  LightLeakFlash,
  MaskedReveal,
  PaperBackdrop,
  PolaroidCard,
  RecHud,
  StardustField,
} from '../components/SharedChrome';
import { bellPulse, sCurve, settle } from '../components/motion';

// 5.55s - 10.15s (4.60s local): "You're the sun to the moon" (RESTORED BELOVED 3D SCRAPBOOK + ACTIVE GIMBAL CAMERA!)
export const S02SunMoonScrapbook: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  const youreTheIn = spring({ frame, fps, config: { damping: 28, stiffness: 130 } });
  const sunIn = spring({
    frame: Math.max(0, frame - Math.round(0.75 * fps)),
    fps,
    config: { damping: 28, stiffness: 145 },
  });
  const moonIn = spring({
    frame: Math.max(0, frame - Math.round(1.72 * fps)),
    fps,
    config: { damping: 28, stiffness: 130 },
  });
  const moonWordIn = spring({
    frame: Math.max(0, frame - Math.round(2.3 * fps)),
    fps,
    config: { damping: 28, stiffness: 145 },
  });

  // ACTIVE CINEMA GIMBAL CAMERA:
  // Starts pushed-in on "you're the sun." + Juun #2 -> pulls slightly back & banks actively along the red thread -> sweeps & pushes onto "to the moon."!
  const panShift = sCurve(t, 1.38, 2.8);
  const exitWhip = sCurve(t, 4.18, 4.6);
  const panX = 240 - 710 * panShift - 26 * t - 260 * exitWhip;
  const panY = 38 - 72 * panShift + 24 * sCurve(t, 2.75, 4.3);

  const sweepVelocity = bellPulse(t, 1.32, 2.88) + bellPulse(t, 4.15, 4.6) * 0.9;
  const rotY = -9.5 + 19.5 * panShift + sweepVelocity * 6.5;
  const rotX = 4.2 - 7.4 * panShift;
  const rotZ = -2.4 + 4.2 * panShift - sweepVelocity * 1.4;
  // Active dolly zoom-out during fast pan, then confident push-in on Moon reveal!
  const camScale =
    1.16 -
    0.1 * settle(t, 0, 0.7) -
    0.08 * sweepVelocity +
    0.1 * sCurve(t, 2.55, 4.35);

  const dropLeakOut = (1 - settle(t, 0, 0.45)) * 0.65;
  const moonWashOpacity = sCurve(t, 1.65, 2.75) * 0.44;
  const sunGlowOpacity = (1 - sCurve(t, 1.7, 2.8)) * 0.54 * settle(t, 0, 0.45);
  const sunRaySpin = t * 18;

  const backParallaxX = panX * 0.62;
  const frontParallaxX = panX * 1.18;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: palette.cream }}>
      <PaperBackdrop lined tint={palette.cream}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 30% 34%, rgba(245, 185, 91, 0.54) 0%, rgba(245, 185, 91, 0.0) 64%)',
            opacity: sunGlowOpacity,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 72% 38%, rgba(29, 45, 86, 0.74) 0%, rgba(16, 22, 42, 0.34) 72%)',
            opacity: moonWashOpacity,
            pointerEvents: 'none',
          }}
        />

        <StardustField t={t} opacity={sCurve(t, 1.9, 2.9) * 0.58} />

        {/* DEPTH LAYER -1: Slower background watermark & celestial icons */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1920,
            height: 1120,
            marginLeft: -960,
            marginTop: -560,
            transform: `translate3d(${backParallaxX.toFixed(1)}px, ${(panY * 0.65).toFixed(1)}px, 0) rotateZ(${(rotZ * 0.45).toFixed(2)}deg) scale(${(camScale * 0.94).toFixed(4)})`,
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          <div
            className="font-serif"
            style={{
              position: 'absolute',
              top: 90,
              left: 220,
              fontSize: 280,
              fontStyle: 'italic',
              color: 'rgba(22,20,18,0.042)',
              letterSpacing: '-0.04em',
              whiteSpace: 'nowrap',
            }}
          >
            sun & moon · 12.03
          </div>
          <svg
            width="148"
            height="148"
            viewBox="0 0 120 120"
            style={{
              position: 'absolute',
              top: 155,
              left: 690,
              opacity: interpolate(sunIn, [0, 1], [0, 0.9]),
              transform: `rotate(${sunRaySpin.toFixed(2)}deg) scale(${interpolate(sunIn, [0, 1], [0.65, 1]).toFixed(4)})`,
            }}
          >
            <circle cx="60" cy="60" r="22" stroke={palette.accent} strokeWidth="2.5" fill="rgba(245,185,91,0.24)" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={60 + Math.cos(angle) * 30}
                  y1={60 + Math.sin(angle) * 30}
                  x2={60 + Math.cos(angle) * 48}
                  y2={60 + Math.sin(angle) * 48}
                  stroke={palette.accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          <svg
            width="124"
            height="124"
            viewBox="0 0 100 100"
            style={{
              position: 'absolute',
              top: 540,
              left: 1560,
              opacity: moonWordIn,
              transform: `scale(${interpolate(moonWordIn, [0, 1], [0.55, 1]).toFixed(4)})`,
            }}
          >
            <path
              d="M64 16 C40 18, 22 38, 24 62 C26 84, 46 96, 68 90 C50 86, 40 68, 44 48 C47 33, 55 22, 64 16 Z"
              fill={palette.ink}
              stroke={palette.secondaryLight}
              strokeWidth="2.5"
            />
            <circle cx="76" cy="34" r="3.5" fill={palette.accent} />
            <circle cx="84" cy="52" r="2.5" fill={palette.secondaryLight} />
          </svg>
        </div>

        {/* DEPTH LAYER 0: Active 3D Tilted Polaroid Scrapbook Wall */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1920,
            height: 1120,
            marginLeft: -960,
            marginTop: -560,
            transform: `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${camScale.toFixed(4)}) translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0)`,
            willChange: 'transform',
          }}
        >
          <RecHud
            label="PAGE #01 · SUN & MOON"
            accent={palette.accent}
            globalFrameOffset={Math.round(5.55 * fps)}
            style={{ position: 'absolute', top: 120, left: 255 }}
          />

          <PolaroidCard
            src={photos.hero}
            width={400}
            aspect="1:1"
            leftCaption={`${subjectName.toUpperCase()} · SUNLIT`}
            rightCaption="01 / 05 ♥"
            accent={palette.accent}
            style={{
              position: 'absolute',
              top: 465,
              left: 278,
              transform: `rotate(-4deg) scale(${interpolate(youreTheIn, [0, 1], [0.88, 1]).toFixed(4)})`,
            }}
          />

          <PolaroidCard
            src={photos.gallery[4]}
            width={335}
            aspect="1:1"
            leftCaption="GOLDEN HOUR"
            rightCaption={subjectGroup.slice(0, 3).toUpperCase()}
            accent={palette.accent}
            style={{
              position: 'absolute',
              top: 155,
              left: 855,
              transform: `rotate(3.5deg) scale(${interpolate(sunIn, [0, 1], [0.85, 1]).toFixed(4)})`,
            }}
          />

          <PolaroidCard
            src={photos.gallery[0]}
            width={365}
            aspect="1:1"
            leftCaption={`MIDNIGHT · ${subjectName.toUpperCase()}`}
            rightCaption="02 / 05 ♥"
            accent={palette.accent}
            style={{
              position: 'absolute',
              top: 155,
              left: 1285,
              transform: `rotate(-3.2deg) translate3d(0, ${interpolate(moonIn, [0, 1], [34, 0]).toFixed(1)}px, 0)`,
              opacity: interpolate(moonIn, [0, 1], [0.35, 1]),
            }}
          />

          <PolaroidCard
            src={photos.flashWide}
            width={320}
            aspect="4:3"
            leftCaption="STARLIGHT"
            rightCaption="☾"
            accent={palette.accent}
            style={{
              position: 'absolute',
              top: 715,
              left: 1325,
              transform: `rotate(4deg) translate3d(0, ${interpolate(moonWordIn, [0, 1], [40, 0]).toFixed(1)}px, 0)`,
              opacity: moonWordIn,
            }}
          />
        </div>

        {/* DEPTH LAYER +1: Faster foreground typography & animated red thread */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1920,
            height: 1120,
            marginLeft: -960,
            marginTop: -560,
            transform: `translate3d(${frontParallaxX.toFixed(1)}px, ${(panY * 1.18).toFixed(1)}px, 0) rotateZ(${(rotZ * 1.15).toFixed(2)}deg) scale(${(camScale * 1.03).toFixed(4)})`,
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        >
          <div style={{ position: 'absolute', top: 225, left: 255 }}>
            <div>
              <MaskedReveal progress={youreTheIn}>
                <span className="font-serif" style={{ fontSize: 82, fontStyle: 'italic', color: palette.inkSoft, lineHeight: 1.02, display: 'inline-block' }}>
                  you’re the
                </span>
              </MaskedReveal>
            </div>
            <div style={{ marginTop: 2 }}>
              <MaskedReveal progress={sunIn}>
                <span className="font-sans" style={{ fontSize: 144, fontWeight: 800, letterSpacing: '-0.045em', color: palette.ink, lineHeight: 0.94, display: 'inline-block' }}>
                  sun<span style={{ color: palette.accent }}>.</span>
                </span>
              </MaskedReveal>
            </div>
          </div>

          <svg width="420" height="180" viewBox="0 0 420 180" fill="none" style={{ position: 'absolute', top: 530, left: 685 }}>
            <path
              d="M 10 95 C 120 140, 250 30, 410 75"
              stroke={palette.accent}
              strokeWidth="3.8"
              strokeDasharray="520"
              strokeDashoffset={520 * (1 - sCurve(t, 1.4, 2.35))}
              strokeLinecap="round"
            />
          </svg>

          <div
            style={{
              position: 'absolute',
              top: 560,
              left: 985,
              opacity: moonIn,
              transform: `translate3d(0, ${interpolate(moonIn, [0, 1], [28, 0]).toFixed(1)}px, 0)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 12,
                backgroundColor: '#FAF8F3',
                padding: '14px 34px',
                borderRadius: 6,
                boxShadow: '0 14px 30px rgba(0,0,0,0.18)',
                transform: 'rotate(-1.5deg)',
              }}
            >
              <span className="font-script" style={{ fontSize: 82, fontWeight: 700, color: palette.ink, lineHeight: 1 }}>
                to the
              </span>
              <MaskedReveal progress={moonWordIn}>
                <span className="font-sans" style={{ fontSize: 88, fontWeight: 800, letterSpacing: '-0.04em', color: palette.accent, lineHeight: 1, display: 'inline-block' }}>
                  moon.
                </span>
              </MaskedReveal>
            </div>
          </div>
        </div>

        <LightLeakFlash intensity={dropLeakOut} />
      </PaperBackdrop>
    </AbsoluteFill>
  );
};
