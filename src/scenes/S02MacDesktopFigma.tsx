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
import { LightLeakFlash, PointerCursor, RecHud } from '../components/SharedChrome';
import { EASE_OUT, sCurve, settle } from '../components/motion';

// 5.55s - 7.75s (2.20s local): "You're the sun"
// macOS Desktop & Figma Selection Bounding-Box Canvas (signature scene from Ref Video #1 Hindia 00:03-00:04!)
const MacFolder: React.FC<{ label: string; width?: number; style?: React.CSSProperties }> = ({
  label,
  width = 180,
  style,
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, ...style }}>
    <svg width={width} height={Math.round(width * 0.78)} viewBox="0 0 180 140" fill="none">
      {/* Back tab */}
      <path
        d="M12 24 C12 15, 19 10, 28 10 L68 10 C75 10, 80 14, 84 20 L92 28 L158 28 C166 28, 172 34, 172 42 L172 118 C172 126, 166 132, 158 132 L22 132 C14 132, 8 126, 8 118 Z"
        fill="#3997F5"
      />
      {/* Front folder body with macOS blue gradient feel */}
      <rect x="8" y="34" width="164" height="98" rx="14" fill="#59B2FF" />
      <rect x="8" y="34" width="164" height="10" rx="4" fill="#7AC5FF" opacity="0.7" />
    </svg>
    <span className="font-sans" style={{ fontSize: 22, fontWeight: 500, color: '#2C2C2E' }}>
      {label}
    </span>
  </div>
);

export const S02MacDesktopFigma: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette } = preset;

  const entryLeak = (1 - settle(t, 0, 0.4)) * 0.6;
  const stageIn = spring({
    frame,
    fps,
    config: { damping: 28, stiffness: 140 },
  });
  // Cursor drags bottom-right Figma resize handle on "the sun" (0.72s -> 1.55s)
  const resizeProg = sCurve(t, 0.65, 1.55);
  const boxScale = interpolate(resizeProg, [0, 1], [0.84, 1.06]);
  const camZoom = interpolate(t, [0, 2.2], [1.06, 0.96], { easing: EASE_OUT });

  // Cursor anchored cleanly to bottom-right corner of the Figma bounding box!
  const boxW = 470 * boxScale;
  const boxH = 264 * boxScale;
  const cursorX = 540 + boxW / 2 - 4;
  const cursorY = 530 + boxH / 2 - 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F2F5',
        backgroundImage:
          'linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px)',
        backgroundSize: '120px 120px',
        overflow: 'hidden',
      }}
    >
      <RecHud
        label="MACOS DESKTOP · SUN"
        accent={palette.accent}
        globalFrameOffset={Math.round(5.55 * fps)}
        style={{ position: 'absolute', top: 44, left: 48, zIndex: 20 }}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${camZoom.toFixed(4)}) translateZ(0)`,
          willChange: 'transform',
        }}
      >
        {/* Top-left photo file (.jpeg) — juun1 */}
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: 84,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: stageIn,
            transform: `translate3d(0, ${interpolate(stageIn, [0, 1], [24, 0]).toFixed(1)}px, 0)`,
          }}
        >
          <div
            style={{
              width: 245,
              height: 245,
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: '0 14px 32px rgba(0,0,0,0.14)',
              border: '3px solid #FFFFFF',
            }}
          >
            <Img src={photos.gallery[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span className="font-mono" style={{ fontSize: 16, color: '#3A3A3C' }}>
            sunlit_juun.jpeg
          </span>
        </div>

        {/* Top-right macOS Blue Folder: memories */}
        <MacFolder
          label="memories"
          width={185}
          style={{
            position: 'absolute',
            top: 120,
            right: 112,
            opacity: stageIn,
          }}
        />

        {/* Bottom-left macOS Blue Folder: moments */}
        <MacFolder
          label="moments"
          width={195}
          style={{
            position: 'absolute',
            bottom: 112,
            left: 96,
            opacity: stageIn,
          }}
        />

        {/* Bottom-right photo file (.jpeg) — FAVORITE HERO juun2! */}
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            right: 78,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: stageIn,
          }}
        >
          <div
            style={{
              width: 268,
              height: 202,
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: '0 16px 36px rgba(0,0,0,0.16)',
              border: '3px solid #FFFFFF',
            }}
          >
            <Img src={photos.heroWide} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span className="font-mono" style={{ fontSize: 16, color: '#3A3A3C' }}>
            favorite_02.jpeg
          </span>
        </div>

        {/* Center Figma Bounding-Box Text Transform ("You're the / sun.") */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 530,
            width: 470,
            height: 264,
            marginLeft: -235,
            marginTop: -132,
            border: '2.5px solid #0D99FF',
            backgroundColor: 'rgba(13, 153, 255, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${boxScale.toFixed(4)}) translateZ(0)`,
            willChange: 'transform',
          }}
        >
          {/* Figma Dimension Pill below bounding box */}
          <div
            className="font-mono"
            style={{
              position: 'absolute',
              bottom: -36,
              backgroundColor: '#0D99FF',
              color: '#FFFFFF',
              padding: '3px 10px',
              borderRadius: 5,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {Math.round(boxW)} × {Math.round(boxH)}
          </div>

          {/* 8 authentic white Figma resize handles */}
          {[
            { left: -6, top: -6 },
            { left: '50%', top: -6, marginLeft: -6 },
            { right: -6, top: -6 },
            { left: -6, top: '50%', marginTop: -6 },
            { right: -6, top: '50%', marginTop: -6 },
            { left: -6, bottom: -6 },
            { left: '50%', bottom: -6, marginLeft: -6 },
            { right: -6, bottom: -6 },
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 12,
                height: 12,
                backgroundColor: '#FFFFFF',
                border: '2.5px solid #0D99FF',
                borderRadius: 2,
                ...pos,
              }}
            />
          ))}

          <div
            className="font-serif"
            style={{
              fontSize: 72,
              fontStyle: 'italic',
              color: palette.inkSoft,
              lineHeight: 0.96,
            }}
          >
            You’re the
          </div>
          <div
            className="font-sans"
            style={{
              fontSize: 128,
              fontWeight: 800,
              letterSpacing: '-0.05em',
              color: palette.ink,
              lineHeight: 0.92,
              marginTop: 4,
            }}
          >
            sun<span style={{ color: palette.accent }}>.</span>
          </div>
        </div>

        {/* Crisp Pointer Cursor resizing the Figma bounding box */}
        <PointerCursor x={cursorX} y={cursorY} scale={0.95} />
      </AbsoluteFill>

      <LightLeakFlash intensity={entryLeak} />
    </AbsoluteFill>
  );
};
