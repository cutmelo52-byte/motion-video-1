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
import { MaskedReveal, RecHud } from '../components/SharedChrome';
import { EASE_IO, sCurve } from '../components/motion';

// 47.70s - 50.85s (3.15s local): "I'm nothing without you"
// SIGNATURE SCENE FROM REF VIDEO #1 (Hindia 00:12-00:13):
// Dark-Green Gridded Cutting Mat + Vintage Newspaper Edge + Dual 4-Frame Photobooth Strips!
const PhotoboothStrip: React.FC<{
  images: string[];
  header: string;
  footer: string;
  accent: string;
  style?: React.CSSProperties;
}> = ({ images, header, footer, accent, style }) => (
  <div
    style={{
      width: 248,
      backgroundColor: '#FAF8F3',
      padding: '16px 14px 20px 14px',
      borderRadius: 6,
      boxShadow: '0 24px 48px rgba(0,0,0,0.38)',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      position: 'relative',
      ...style,
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
      <span className="font-script" style={{ fontSize: 24, fontWeight: 700, color: accent, lineHeight: 1 }}>
        {header}
      </span>
      <span className="font-mono" style={{ fontSize: 11, color: '#6E6E73' }}>4-CUT ★</span>
    </div>
    {images.map((src, i) => (
      <div key={i} style={{ width: 220, height: 158, borderRadius: 3, overflow: 'hidden', backgroundColor: '#161412' }}>
        <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    ))}
    <div
      className="font-mono"
      style={{
        marginTop: 4,
        textAlign: 'center',
        fontSize: 12,
        letterSpacing: '0.16em',
        color: '#2C2C2E',
        fontWeight: 600,
      }}
    >
      {footer}
    </div>
    {/* Retro checkered strip bottom accent like Hindia 00:13! */}
    <div
      style={{
        height: 12,
        marginTop: 2,
        backgroundImage: `repeating-conic-gradient(${accent} 0% 25%, #FFFFFF 0% 50%)`,
        backgroundSize: '12px 12px',
        opacity: 0.85,
      }}
    />
  </div>
);

export const S11PhotoboothMat: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  const strip1In = spring({
    frame: Math.max(0, frame - Math.round(0.1 * fps)),
    fps,
    config: { damping: 28, stiffness: 130 },
  });
  const strip2In = spring({
    frame: Math.max(0, frame - Math.round(0.85 * fps)),
    fps,
    config: { damping: 28, stiffness: 130 },
  });
  const textIn = spring({
    frame: Math.max(0, frame - Math.round(1.35 * fps)),
    fps,
    config: { damping: 28, stiffness: 155 },
  });

  // CLEAN FLAT-LAY TABLETOP CAMERA: Steady top-down cutting mat with gentle zoom-out (matches Hindia ref!)
  const camX = 0;
  const camY = 0;
  const camRotX = 0;
  const camRotY = 0;
  const camRotZ = 0;
  const camZoom = interpolate(t, [0, 3.15], [1.05, 0.98], { easing: EASE_IO });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1B5E47',
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '90px 90px, 90px 90px, 18px 18px, 18px 18px',
        overflow: 'hidden',
      }}
    >
      <RecHud
        dark
        label="PHOTOBOOTH · CUTTING MAT"
        accent={palette.accentBright}
        globalFrameOffset={Math.round(47.7 * fps)}
        style={{ position: 'absolute', top: 44, left: 48, zIndex: 25 }}
      />

      <AbsoluteFill
        style={{
          transform: `perspective(1200px) rotateX(${camRotX.toFixed(2)}deg) rotateY(${camRotY.toFixed(2)}deg) rotateZ(${camRotZ.toFixed(2)}deg) translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camZoom.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        {/* Cutting mat printed corner metric marks */}
        <div className="font-mono" style={{ position: 'absolute', top: 96, right: 56, fontSize: 14, color: 'rgba(255,255,255,0.42)', letterSpacing: '0.2em' }}>
          A4 · 60° · CUTTING MAT
        </div>

        {/* Left Vintage Newspaper Clipping Prop */}
        <div
          style={{
            position: 'absolute',
            left: -55,
            top: 250,
            width: 265,
            height: 520,
            backgroundColor: '#E8E2D5',
            padding: '28px 24px',
            boxShadow: '0 20px 44px rgba(0,0,0,0.34)',
            transform: 'rotate(-7deg)',
          }}
        >
          <div className="font-serif" style={{ fontSize: 38, fontWeight: 700, color: '#1B1A18', borderBottom: '2px solid #1B1A18', paddingBottom: 8 }}>
            The Archive
          </div>
          <div className="font-mono" style={{ fontSize: 12, color: '#4A453F', marginTop: 10 }}>
            VOL. 02 · {subjectGroup.toUpperCase()}
          </div>
          <div className="font-serif" style={{ fontSize: 22, fontStyle: 'italic', color: '#2B2825', marginTop: 18, lineHeight: 1.4 }}>
            “Every moment stays bright when you are the only one in frame.”
          </div>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10, opacity: 0.25 }}>
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} style={{ height: 6, backgroundColor: '#1B1A18', width: i % 2 === 0 ? '100%' : '82%' }} />
            ))}
          </div>
        </div>

        {/* Right Desk Calendar Note Prop */}
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: 180,
            width: 240,
            backgroundColor: '#FAF8F3',
            borderRadius: 8,
            padding: '20px 22px',
            boxShadow: '0 18px 40px rgba(0,0,0,0.3)',
            transform: 'rotate(6deg)',
          }}
        >
          <div className="font-mono" style={{ fontSize: 13, color: palette.accent, fontWeight: 700, letterSpacing: '0.14em' }}>
            DEC · SPECIAL
          </div>
          <div className="font-sans" style={{ fontSize: 78, fontWeight: 800, color: palette.ink, lineHeight: 0.95, marginTop: 6 }}>
            03
          </div>
          <div className="font-script" style={{ fontSize: 28, color: palette.inkSoft, marginTop: 10, lineHeight: 1.15 }}>
            nothing without you ♥
          </div>
        </div>

        {/* PHOTOBOOTH STRIP 1 (Left-Center) */}
        <PhotoboothStrip
          images={[photos.galleryWide[0], photos.heroWide, photos.galleryWide[2], photos.galleryWide[4]]}
          header="in the moment"
          footer={`${subjectName.toUpperCase()} · 01`}
          accent={palette.accent}
          style={{
            position: 'absolute',
            left: 265,
            top: 135,
            transform: `translate3d(0, ${interpolate(strip1In, [0, 1], [420, 0]).toFixed(1)}px, 0) rotate(-4.5deg)`,
            opacity: strip1In,
          }}
        />

        {/* PHOTOBOOTH STRIP 2 (Right-Center — Hero Favorite Photo #2 featured twice!) */}
        <PhotoboothStrip
          images={[photos.heroWide, photos.flashWide, photos.galleryWide[0], photos.heroWide]}
          header="you! · LANY"
          footer={`${subjectGroup.toUpperCase()} ♥`}
          accent={palette.secondary}
          style={{
            position: 'absolute',
            left: 552,
            top: 155,
            transform: `translate3d(0, ${interpolate(strip2In, [0, 1], [460, 0]).toFixed(1)}px, 0) rotate(5.2deg)`,
            opacity: strip2In,
          }}
        />

        {/* Floating Clean Kinetic Lyric Overlay ("without you.") */}
        <div
          style={{
            position: 'absolute',
            bottom: 92,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(14, 18, 16, 0.86)',
              borderRadius: 18,
              padding: '14px 40px',
              boxShadow: '0 16px 38px rgba(0,0,0,0.42)',
              opacity: textIn,
            }}
          >
            <MaskedReveal progress={textIn}>
              <span className="font-sans" style={{ fontSize: 54, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
                without <span className="font-serif" style={{ fontStyle: 'italic', color: palette.accentBright }}>you.</span>
              </span>
            </MaskedReveal>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
