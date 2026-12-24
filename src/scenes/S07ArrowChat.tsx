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
import { EASE_OUT, sCurve } from '../components/motion';

// 30.35s - 35.30s (4.95s local): "You're the arrow through my heart" (RESTORED BELOVED EKG ARROW + iOS BANNER + 3D IPHONE CHAT + ACTIVE FOLLOWING CAMERA!)
export const S07ArrowChat: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  const youreTheIn = spring({
    frame: Math.max(0, frame - Math.round(0.08 * fps)),
    fps,
    config: { damping: 28, stiffness: 150 },
  });
  const arrowWordIn = spring({
    frame: Math.max(0, frame - Math.round(0.82 * fps)),
    fps,
    config: { damping: 28, stiffness: 165 },
  });

  const ekgProg = sCurve(t, 0.08, 1.45);
  const arrowEase = sCurve(t, 0.95, 1.75);

  const notifIn = spring({
    frame: Math.max(0, frame - Math.round(1.75 * fps)),
    fps,
    config: { damping: 28, stiffness: 160 },
  });
  const notifOut = sCurve(t, 2.45, 2.8);
  const notifY = interpolate(notifIn, [0, 1], [-120, 42]) - notifOut * 140;

  const phoneRise = spring({
    frame: Math.max(0, frame - Math.round(2.45 * fps)),
    fps,
    config: { damping: 28, stiffness: 120, mass: 1 },
  });
  const msg2In = spring({
    frame: Math.max(0, frame - Math.round(2.75 * fps)),
    fps,
    config: { damping: 28, stiffness: 165 },
  });
  const photoMsgIn = spring({
    frame: Math.max(0, frame - Math.round(3.55 * fps)),
    fps,
    config: { damping: 28, stiffness: 150 },
  });

  // CALM, CRISP EDITORIAL CANVAS + GENTLE 3D IPHONE SETTLE (no wild swinging!)
  const bgPanX = 0;
  const bgPanY = 0;
  const bgRotY = 0;
  const backdropDim = phoneRise * 0.35;
  const backdropScale = 1 - phoneRise * 0.04;

  const phoneOrbitY = interpolate(t, [2.45, 4.95], [-7.5, -3.0], {
    easing: EASE_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phoneOrbitX = 5.0;
  const phoneOrbitZ = -2.0;
  const phoneZoom = 1.0;

  const miniHearts = [
    { x: 180, y: 240, rot: -18, scale: 1.0 },
    { x: 860, y: 210, rot: 22, scale: 0.9 },
    { x: 145, y: 760, rot: -26, scale: 1.1 },
    { x: 890, y: 740, rot: 16, scale: 0.95 },
    { x: 760, y: 310, rot: -12, scale: 0.75 },
    { x: 260, y: 690, rot: 20, scale: 0.8 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <PaperBackdrop tint={palette.cream}>
        <AbsoluteFill
          style={{
            transform: `perspective(1250px) rotateY(${bgRotY.toFixed(2)}deg) translate3d(${bgPanX.toFixed(1)}px, ${bgPanY.toFixed(1)}px, 0) scale(${backdropScale.toFixed(4)})`,
            opacity: 1 - backdropDim,
            willChange: 'transform, opacity',
          }}
        >
          <RecHud
            label={`QUOTE · ${subjectGroup.toUpperCase()}`}
            accent={palette.accent}
            globalFrameOffset={Math.round(30.35 * fps)}
            style={{ position: 'absolute', top: 44, left: 48 }}
          />

          <svg width="1080" height="220" viewBox="0 0 1080 220" fill="none" style={{ position: 'absolute', top: 430, left: 0, opacity: 0.28, pointerEvents: 'none' }}>
            <path
              d="M 0 110 L 240 110 L 275 110 L 298 62 L 322 164 L 348 28 L 376 184 L 404 94 L 430 110 L 660 110 L 692 66 L 716 158 L 742 36 L 768 176 L 796 96 L 822 110 L 1080 110"
              stroke={palette.accent}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1650"
              strokeDashoffset={1650 * (1 - ekgProg)}
            />
          </svg>

          {miniHearts.map((h, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: h.x,
                top: h.y,
                fontSize: 42 * h.scale,
                color: palette.accent,
                opacity: arrowEase * 0.22,
                transform: `rotate(${(h.rot + arrowEase * 12).toFixed(1)}deg) scale(${(0.55 + arrowEase * 0.5).toFixed(3)})`,
                pointerEvents: 'none',
              }}
            >
              ♥
            </div>
          ))}

          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <MaskedReveal progress={youreTheIn}>
              <div className="font-serif" style={{ fontSize: 68, fontStyle: 'italic', color: palette.inkSoft }}>
                you’re the
              </div>
            </MaskedReveal>

            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginTop: 8,
                opacity: arrowWordIn,
                transform: `scale(${interpolate(arrowWordIn, [0, 1], [0.88, 1]).toFixed(4)}) translateZ(0)`,
              }}
            >
              <div className="font-sans" style={{ fontSize: 162, fontWeight: 800, letterSpacing: '-0.05em', color: palette.ink, lineHeight: 0.94 }}>
                ARROW<span style={{ color: palette.accent }}>.</span>
              </div>

              <svg
                width="780"
                height="240"
                viewBox="0 0 780 240"
                fill="none"
                style={{ position: 'absolute', left: '50%', top: '50%', marginLeft: -390, marginTop: -120, pointerEvents: 'none', overflow: 'visible' }}
              >
                <line
                  x1="24"
                  y1="196"
                  x2="742"
                  y2="46"
                  stroke={palette.accent}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray="760"
                  strokeDashoffset={760 * (1 - arrowEase)}
                />
                <path
                  d="M 692 26 L 750 44 L 704 84"
                  stroke={palette.accent}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={sCurve(arrowEase, 0.72, 0.98)}
                />
                <path
                  d="M 24 196 L 64 214 M 50 190 L 90 208 M 24 196 L 52 164 M 50 190 L 78 158"
                  stroke={palette.accent}
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity={sCurve(arrowEase, 0.05, 0.25)}
                />
              </svg>
            </div>

            <div
              className="font-mono"
              style={{
                marginTop: 48,
                padding: '12px 28px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                fontSize: 18,
                fontWeight: 600,
                color: palette.ink,
                letterSpacing: '0.1em',
                opacity: arrowWordIn,
              }}
            >
              <span style={{ color: palette.accent }}>♥</span> {subjectGroup.toUpperCase()} · 100%
            </div>
          </div>
        </AbsoluteFill>

        {/* iOS Push Notification Banner */}
        {t >= 1.72 && t < 2.85 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              marginLeft: -275,
              width: 550,
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              borderRadius: 28,
              padding: '16px 22px',
              boxShadow: '0 16px 36px rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              transform: `translate3d(0, ${notifY.toFixed(1)}px, 0)`,
              opacity: 1 - notifOut,
              zIndex: 35,
              willChange: 'transform, opacity',
            }}
          >
            <div style={{ width: 54, height: 54, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${palette.accent}`, flexShrink: 0 }}>
              <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-sans" style={{ fontSize: 18, fontWeight: 700, color: '#111' }}>
                  {subjectName.toLowerCase()} <span style={{ color: palette.accent }}>♥</span>
                </span>
                <span className="font-sans" style={{ fontSize: 13, color: '#8E8E93' }}>now</span>
              </div>
              <div className="font-sans" style={{ fontSize: 17, color: '#3A3A3C', marginTop: 2 }}>
                through my heart ♥
              </div>
            </div>
          </div>
        )}

        {t >= 2.4 && (
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(18, 16, 14, 0.32)', opacity: phoneRise, pointerEvents: 'none' }} />
        )}

        {/* Active Orbiting 3D iPhone Chat UI */}
        {t >= 2.4 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: 1200, pointerEvents: 'none' }}>
            <div
              style={{
                width: 510,
                height: 850,
                borderRadius: 62,
                backgroundColor: '#121215',
                padding: 16,
                boxShadow: '0 28px 60px rgba(0,0,0,0.4)',
                border: '2px solid rgba(255,255,255,0.14)',
                transform: `translate3d(0, ${interpolate(phoneRise, [0, 1], [660, 26]).toFixed(1)}px, 0) rotateY(${phoneOrbitY.toFixed(2)}deg) rotateX(${phoneOrbitX.toFixed(2)}deg) rotateZ(${phoneOrbitZ.toFixed(2)}deg) scale(${phoneZoom.toFixed(4)})`,
                willChange: 'transform',
              }}
            >
              <div style={{ width: '100%', height: '100%', borderRadius: 48, backgroundColor: '#FFFFFF', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <div style={{ width: 138, height: 32, borderRadius: 999, backgroundColor: '#0E0E10', margin: '14px auto 10px auto' }} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 22px 16px 22px', borderBottom: '1px solid #EFEFEF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ fontSize: 28, color: '#007AFF', fontWeight: 400 }}>‹</span>
                    <div style={{ width: 54, height: 54, borderRadius: '50%', overflow: 'hidden', border: `2.5px solid ${palette.accent}` }}>
                      <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <div className="font-sans" style={{ fontSize: 21, fontWeight: 700, color: '#111111' }}>
                        {subjectName.toLowerCase()} <span style={{ color: palette.accent }}>♥</span>
                      </div>
                      <div className="font-sans" style={{ fontSize: 14, color: '#22C55E', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22C55E', display: 'inline-block' }} />
                        online
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 16, color: '#007AFF', opacity: 0.85 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="6" width="14" height="12" rx="3" stroke="#007AFF" strokeWidth="2" />
                      <path d="M16 10 L22 7 L22 17 L16 14 Z" stroke="#007AFF" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="#007AFF" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div style={{ flex: 1, padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 16, backgroundColor: '#FAFAFB' }}>
                  <div className="font-sans" style={{ textAlign: 'center', fontSize: 14, color: '#8E8E93', fontWeight: 500, marginBottom: 8 }}>Today</div>

                  <div style={{ alignSelf: 'flex-start', maxWidth: '84%', backgroundColor: '#E9E9EB', color: '#111111', borderRadius: '22px 22px 22px 6px', padding: '15px 22px' }}>
                    <div className="font-sans" style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.2 }}>you’re the arrow</div>
                    <div className="font-mono" style={{ fontSize: 12, color: '#7A7A80', marginTop: 5, textAlign: 'right' }}>20:28</div>
                  </div>

                  <div
                    style={{
                      alignSelf: 'flex-start',
                      maxWidth: '88%',
                      backgroundColor: palette.accent,
                      color: '#FFFFFF',
                      borderRadius: '22px 22px 22px 6px',
                      padding: '16px 22px',
                      opacity: msg2In,
                      transform: `translate3d(0, ${interpolate(msg2In, [0, 1], [22, 0]).toFixed(1)}px, 0) scale(${interpolate(msg2In, [0, 1], [0.9, 1]).toFixed(4)})`,
                    }}
                  >
                    <div className="font-sans" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>through my heart ♥</div>
                    <div className="font-mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)', marginTop: 5, textAlign: 'right' }}>20:28</div>
                  </div>

                  <div
                    style={{
                      alignSelf: 'flex-end',
                      width: 192,
                      height: 192,
                      borderRadius: 22,
                      overflow: 'hidden',
                      border: '3px solid #FFFFFF',
                      boxShadow: '0 10px 24px rgba(0,0,0,0.14)',
                      marginTop: 8,
                      opacity: photoMsgIn,
                      transform: `scale(${interpolate(photoMsgIn, [0, 1], [0.84, 1]).toFixed(4)}) translateZ(0)`,
                    }}
                  >
                    <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </PaperBackdrop>
    </AbsoluteFill>
  );
};
