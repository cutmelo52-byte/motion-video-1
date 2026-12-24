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
import { RecHud } from '../components/SharedChrome';
import { sCurve, settle } from '../components/motion';

// 39.85s - 44.20s (4.35s local): "(Oh, oh) I'm nothing without you"
// SIGNATURE SCENE FROM REF VIDEO #2 (00:09-00:10) + REF VIDEO #1 (00:18):
// Floating 3D iMessage Bubbles scattering in space -> smoothly diving into 3D iPhone Chat Card!
export const S09FloatingIMessage: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName } = preset;

  // Exact vocal timing relative to 39.85s:
  // 1.30s (41.15s): "(oh, oh)"
  // 2.70s (42.55s): "i'm" -> 3.15s (43.00s): "nothing" -> 4.15s (44.00s): "without you"
  const bubbles = [
    { text: 'you.', x: 165, y: 245, rot: -5, color: '#007AFF', fg: '#FFFFFF', at: 0.05, size: 44 },
    { text: 'oh, oh', x: 635, y: 205, rot: 4, color: '#E9E9EB', fg: '#111111', at: 1.25, size: 42 },
    { text: "i'm", x: 145, y: 470, rot: -3, color: '#007AFF', fg: '#FFFFFF', at: 2.55, size: 46 },
    { text: 'nothing', x: 545, y: 430, rot: 3, color: palette.accent, fg: '#FFFFFF', at: 3.0, size: 50 },
    { text: 'without you ♥', x: 320, y: 690, rot: -2, color: '#007AFF', fg: '#FFFFFF', at: 3.55, size: 48 },
  ];

  // TRUE ACTIVE FOCUS-TRACKING CAMERA:
  // Physically glides from bubble 1 (top-left) -> bubble 2 (top-right) -> bubble 3 (mid-left) -> bubble 4 (mid-right) -> pulls wide & pushes onto bubble 5 (bottom-center)!
  const track1 = sCurve(t, 1.05, 1.65); // -> oh, oh (right)
  const track2 = sCurve(t, 2.35, 2.85); // -> i'm (left-mid)
  const track3 = sCurve(t, 2.85, 3.35); // -> nothing (right-mid)
  const track4 = sCurve(t, 3.45, 4.1); // -> without you (center-bottom)

  const camX = 85 - 180 * track1 + 185 * track2 - 155 * track3 + 65 * track4;
  const camY = 85 + 15 * track1 - 85 * track2 + 10 * track3 - 105 * track4;
  const camRotY = -5 + 11 * track1 - 11.5 * track2 + 10 * track3 - 4.5 * track4;
  const camRotZ = -1.6 + 3.2 * track1 - 2.8 * track2 + 2.4 * track3 - 1.2 * track4;
  const cloudZoom = 1.12 - 0.03 * track1 + 0.03 * track3 - 0.08 * track4 + 0.04 * settle(t, 3.7, 4.35);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FBFBFD',
        backgroundImage: 'radial-gradient(circle at 50% 48%, #FFFFFF 0%, #EFEFF4 100%)',
        overflow: 'hidden',
      }}
    >
      <RecHud
        label="IMESSAGE · CLOUD"
        accent={palette.accent}
        globalFrameOffset={Math.round(39.85 * fps)}
        style={{ position: 'absolute', top: 44, left: 48, zIndex: 20 }}
      />

      {/* Top iOS Contact Header Pill */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: '50%',
          marginLeft: -170,
          width: 340,
          height: 68,
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.06)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 14,
          zIndex: 15,
        }}
      >
        <div style={{ width: 46, height: 46, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${palette.accent}` }}>
          <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <div className="font-sans" style={{ fontSize: 19, fontWeight: 700, color: '#111113' }}>
            {subjectName.toLowerCase()} <span style={{ color: palette.accent }}>♥</span>
          </div>
          <div className="font-sans" style={{ fontSize: 13, color: '#22C55E', fontWeight: 600 }}>
            ● online · iMessage
          </div>
        </div>
      </div>

      {/* Floating 3D iMessage Bubbles Field */}
      <AbsoluteFill
        style={{
          transform: `perspective(1200px) rotateY(${camRotY.toFixed(2)}deg) rotateZ(${camRotZ.toFixed(2)}deg) translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${cloudZoom.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        {/* Subtle floating circular photo sticker bubbles */}
        {[
          { src: photos.hero, x: 430, y: 270, s: 120, at: 0.5 },
          { src: photos.gallery[0], x: 780, y: 580, s: 112, at: 2.0 },
          { src: photos.gallery[4], x: 110, y: 690, s: 106, at: 2.8 },
        ].map((av, i) => {
          const p = spring({
            frame: Math.max(0, frame - Math.round(av.at * fps)),
            fps,
            config: { damping: 28, stiffness: 155 },
          });
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: av.x,
                top: av.y,
                width: av.s,
                height: av.s,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid #FFFFFF',
                boxShadow: '0 16px 34px rgba(0,0,0,0.14)',
                opacity: p,
                transform: `scale(${interpolate(p, [0, 1], [0.7, 1]).toFixed(4)}) translateZ(0)`,
              }}
            >
              <Img src={av.src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          );
        })}

        {/* Floating iOS Message Bubbles */}
        {bubbles.map((b, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - Math.round(b.at * fps)),
            fps,
            config: { damping: 28, stiffness: 175 },
          });
          const isSent = b.color !== '#E9E9EB';
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: b.x,
                top: b.y,
                backgroundColor: b.color,
                color: b.fg,
                padding: '18px 34px',
                borderRadius: isSent ? '32px 32px 8px 32px' : '32px 32px 32px 8px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.14)',
                opacity: pop,
                transform: `rotate(${b.rot}deg) translate3d(0, ${interpolate(pop, [0, 1], [28, 0]).toFixed(1)}px, 0) scale(${interpolate(pop, [0, 1], [0.8, 1]).toFixed(4)})`,
                willChange: 'transform, opacity',
              }}
            >
              <span className="font-sans" style={{ fontSize: b.size, fontWeight: 700, letterSpacing: '-0.03em' }}>
                {b.text}
              </span>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
