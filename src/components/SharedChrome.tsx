import React from 'react';
import { Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { getAudioPulse } from '../audioEnergy';

export const formatTimecode = (globalFrame: number, fps: number): string => {
  const totalSec = globalFrame / fps;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const centis = Math.floor((totalSec % 1) * 100);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(mins)}:${pad(secs)}:${pad(centis)}`;
};

export const RecHud: React.FC<{
  label: string;
  accent?: string;
  dark?: boolean;
  globalFrameOffset?: number;
  style?: React.CSSProperties;
}> = ({ label, accent = '#D61F3C', dark = false, globalFrameOffset = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blink = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin((frame / fps) * Math.PI * 1.8));
  const tc = formatTimecode(frame + globalFrameOffset, fps);

  return (
    <div
      className="font-mono"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 14,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(243,239,230,0.68)' : 'rgba(22,20,18,0.52)',
        ...style,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: accent,
          opacity: blink,
          display: 'inline-block',
        }}
      />
      <span style={{ color: accent, fontWeight: 600 }}>REC</span>
      <span>{tc}</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>{label}</span>
    </div>
  );
};

export const PaperBackdrop: React.FC<{
  lined?: boolean;
  tint?: string;
  children?: React.ReactNode;
}> = ({ lined = false, tint = '#F3EFE6', children }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: tint,
      backgroundImage: lined
        ? 'repeating-linear-gradient(to bottom, transparent 0px, transparent 54px, rgba(22,20,18,0.065) 54px, rgba(22,20,18,0.065) 55.5px)'
        : 'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.52) 0%, rgba(215,204,186,0.22) 68%, rgba(164,150,128,0.34) 100%)',
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

export const MaskedReveal: React.FC<{
  progress: number;
  distance?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ progress, distance = 115, style, children }) => {
  const p = Math.max(0, Math.min(1, progress));
  const yPct = interpolate(p, [0, 1], [distance, 0]);
  return (
    <div style={{ overflow: 'hidden', display: 'inline-block', verticalAlign: 'bottom', ...style }}>
      <div
        style={{
          transform: `translate3d(0, ${yPct.toFixed(2)}%, 0)`,
          opacity: interpolate(p, [0, 0.25, 1], [0, 1, 1]),
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const PolaroidCard: React.FC<{
  src: string;
  monoSrc?: string;
  monoOpacity?: number;
  width: number;
  aspect?: '1:1' | '4:3';
  leftCaption?: string;
  rightCaption?: string;
  accent?: string;
  imgScale?: number;
  style?: React.CSSProperties;
}> = ({
  src,
  monoSrc,
  monoOpacity = 0,
  width,
  aspect = '1:1',
  leftCaption = 'JUUN · H2H',
  rightCaption = '02 / 02 ♥',
  accent = '#D61F3C',
  imgScale = 1,
  style,
}) => {
  const pad = Math.round(width * 0.042);
  const bottomPad = Math.round(width * 0.12);
  const imgW = width - pad * 2;
  const imgH = aspect === '1:1' ? imgW : Math.round(imgW * 0.75);

  return (
    <div
      style={{
        width,
        backgroundColor: '#FAF8F3',
        padding: `${pad}px ${pad}px ${bottomPad}px ${pad}px`,
        borderRadius: 6,
        boxShadow: '0 22px 46px rgba(14, 12, 10, 0.24)',
        border: '1px solid rgba(22,20,18,0.07)',
        position: 'relative',
        willChange: 'transform',
        ...style,
      }}
    >
      <div
        style={{
          width: imgW,
          height: imgH,
          overflow: 'hidden',
          borderRadius: 2,
          backgroundColor: '#191716',
          position: 'relative',
        }}
      >
        <Img
          src={src}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 45%',
            transform: `scale(${imgScale.toFixed(4)}) translateZ(0)`,
          }}
        />
        {monoSrc && monoOpacity > 0.005 && (
          <Img
            src={monoSrc}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 45%',
              transform: `scale(${imgScale.toFixed(4)}) translateZ(0)`,
              opacity: monoOpacity,
            }}
          />
        )}
      </div>
      <div
        className="font-mono"
        style={{
          position: 'absolute',
          left: pad,
          right: pad,
          bottom: Math.round(bottomPad * 0.34),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: Math.max(11, Math.round(width * 0.026)),
          letterSpacing: '0.14em',
          color: 'rgba(22,20,18,0.52)',
        }}
      >
        <span>{leftCaption}</span>
        <span style={{ color: accent, fontWeight: 600 }}>{rightCaption}</span>
      </div>
    </div>
  );
};

export const HandDrawnCircle: React.FC<{
  progress: number;
  color?: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}> = ({ progress, color = '#D61F3C', width = 210, height = 94, strokeWidth = 5, style }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const pathLength = 540;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 210 94"
      fill="none"
      style={{ position: 'absolute', pointerEvents: 'none', overflow: 'visible', ...style }}
    >
      <path
        d="M 188 26 C 165 5, 62 2, 24 22 C -4 37, 4 74, 48 84 C 102 95, 186 84, 200 54 C 209 34, 188 16, 152 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - clamped)}
      />
    </svg>
  );
};

// Crisp Pointer Cursor SVG (tip precisely at x=4, y=2 in 28x28 viewBox)
export const PointerCursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  scale?: number;
}> = ({ x, y, clicking = false, scale = 1 }) => (
  <svg
    width={38 * scale}
    height={38 * scale}
    viewBox="0 0 28 28"
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${clicking ? 0.88 : 1})`,
      pointerEvents: 'none',
      zIndex: 60,
      willChange: 'transform',
    }}
  >
    <path
      d="M4 2 L4 22 L9.5 16.8 L14 25 L17 23.4 L12.6 15.3 L20 15.3 Z"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const STARDUST_SEEDS = Array.from({ length: 12 }, (_, i) => ({
  x: ((i * 233 + 91) % 940) + 70,
  y: ((i * 347 + 55) % 940) + 70,
  size: i % 3 === 0 ? 18 : 11,
  speedY: 16 + (i % 5) * 6,
  driftX: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 5),
  phase: i * 1.1,
  warm: i % 3 === 0,
}));

export const StardustField: React.FC<{ t: number; opacity?: number }> = ({ t, opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity, overflow: 'hidden' }}>
      {STARDUST_SEEDS.map((p, idx) => {
        const y = ((p.y - t * p.speedY) % 1080 + 1080) % 1080;
        const x = p.x + Math.sin(t * 0.9 + p.phase) * p.driftX;
        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.0 + p.phase));
        const col = p.warm ? 'rgba(255,230,196,0.95)' : 'rgba(255,255,255,0.95)';
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${col} 0%, transparent 72%)`,
              opacity: twinkle * 0.85,
              transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
              willChange: 'transform',
            }}
          />
        );
      })}
    </div>
  );
};

// Signature Mini Live Audio Waveform Bar (inspired by Reference Video #2 — smooth, subtle, pure SVG!)
export const MiniWaveformBar: React.FC<{
  darkBg?: boolean;
  opacity?: number;
}> = ({ darkBg = true, opacity = 0.72 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pulse = getAudioPulse(frame);
  const amp = 3 + pulse.energy * 12;

  const pts: string[] = [];
  const count = 42;
  const width = 220;
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const x = u * width;
    // Smooth Hann envelope so ends taper cleanly to zero
    const env = Math.sin(Math.PI * u);
    const wave =
      Math.sin(u * Math.PI * 10 - t * 9.5) * 0.6 +
      Math.sin(u * Math.PI * 17 + t * 6.2) * 0.4;
    const y = 16 + wave * amp * env * env;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 20,
        left: '50%',
        marginLeft: -124,
        width: 248,
        height: 36,
        borderRadius: 999,
        backgroundColor: darkBg ? 'rgba(12, 12, 16, 0.56)' : 'rgba(255, 255, 255, 0.72)',
        border: darkBg ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(22,20,18,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        zIndex: 86,
      }}
    >
      <svg width={width} height={32} viewBox={`0 0 ${width} 32`} fill="none">
        <polyline
          points={pts.join(' ')}
          stroke={darkBg ? 'rgba(255,255,255,0.88)' : 'rgba(22,20,18,0.82)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const LightLeakFlash: React.FC<{ intensity: number }> = ({ intensity }) => {
  if (intensity <= 0.005) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: intensity * 0.65,
        background:
          'radial-gradient(ellipse at 18% 22%, rgba(240, 48, 78, 0.72) 0%, rgba(255, 168, 96, 0.35) 36%, transparent 70%), radial-gradient(ellipse at 86% 78%, rgba(255, 92, 118, 0.42) 0%, transparent 62%)',
        zIndex: 88,
      }}
    />
  );
};

export const FilmOverlay: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background:
        'radial-gradient(circle at 50% 50%, transparent 60%, rgba(8, 7, 6, 0.24) 100%)',
      zIndex: 90,
    }}
  />
);
