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
import { EASE_OUT, sCurve } from '../components/motion';

// 44.20s - 47.70s (3.50s local): "(Oh, oh) I'm nothing"
// SIGNATURE SCENE FROM REF VIDEO #1 (Hindia 00:17-00:18):
// 3D Tilted Dark-Mode Pinterest Masonry Feed scrolling lush Juun photo gallery!
export const S10PinterestMasonry: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  // ACTIVE 3D SWEEPING CRANE CAMERA across the Pinterest masonry wall!
  const scrollProg = sCurve(t, 0, 3.5);
  const col1Y = interpolate(scrollProg, [0, 1], [60, -340]);
  const col2Y = interpolate(scrollProg, [0, 1], [-220, 120]);
  const col3Y = interpolate(scrollProg, [0, 1], [90, -310]);

  const tiltZ = interpolate(scrollProg, [0, 1], [-10.0, -2.2]);
  const tiltY = interpolate(scrollProg, [0, 1], [-11.5, 9.5]);
  const tiltX = interpolate(scrollProg, [0, 1], [16.5, 6.0]);
  const masonryZoom = interpolate(scrollProg, [0, 1], [1.0, 1.16]);
  const masonryPanX = interpolate(scrollProg, [0, 1], [48, -42]);
  const badgeIn = spring({
    frame: Math.max(0, frame - Math.round(1.9 * fps)),
    fps,
    config: { damping: 28, stiffness: 165 },
  });

  const PinCard: React.FC<{ src: string; h: number; caption: string; highlight?: boolean }> = ({
    src,
    h,
    caption,
    highlight = false,
  }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          width: '100%',
          height: h,
          borderRadius: 22,
          overflow: 'hidden',
          border: highlight ? `3px solid ${palette.accent}` : '1px solid rgba(255,255,255,0.1)',
          backgroundColor: '#1C1C1F',
        }}
      >
        <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px' }}>
        <span className="font-sans" style={{ fontSize: 15, color: '#D1D1D6', fontWeight: 500 }}>{caption}</span>
        <span style={{ color: '#8E8E93', fontSize: 16 }}>⋯</span>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E0E10', overflow: 'hidden' }}>
      {/* Authentic Pinterest Top Bar */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 44,
          right: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 30,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: '#E60023',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 22,
            }}
            className="font-serif"
          >
            P
          </div>
          <span className="font-sans" style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            Pinterest
          </span>
        </div>
        <div
          className="font-sans"
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.12)',
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Board · {subjectName} {subjectGroup}
        </div>
      </div>

      {/* 3D Tilted 3-Column Masonry Grid */}
      <div
        style={{
          position: 'absolute',
          left: -70,
          right: -70,
          top: -90,
          bottom: -90,
          display: 'flex',
          gap: 22,
          padding: '120px 36px',
          transform: `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) translate3d(${masonryPanX.toFixed(1)}px, 0, 0) scale(${masonryZoom.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        {/* Column 1 */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 22, transform: `translate3d(0, ${col1Y.toFixed(1)}px, 0)`, willChange: 'transform' }}>
          <PinCard src={photos.gallery[0]} h={360} caption="red scarf moments" />
          <PinCard src={photos.gallery[4]} h={390} caption="sunlit mirror" />
          <PinCard src={photos.gallery[2]} h={340} caption="always you" />
        </div>

        {/* Column 2 (CENTER HERO COLUMN — FAVORITE PHOTO #2 FEATURED LARGEST!) */}
        <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 22, transform: `translate3d(0, ${col2Y.toFixed(1)}px, 0)`, willChange: 'transform' }}>
          <PinCard src={photos.flash} h={340} caption="light in the dark ★" />
          <PinCard src={photos.hero} h={430} caption={`favorite · ${subjectName.toLowerCase()} ♥`} highlight />
          <PinCard src={photos.gallery[0]} h={320} caption="hearts2hearts" />
        </div>

        {/* Column 3 */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 22, transform: `translate3d(0, ${col3Y.toFixed(1)}px, 0)`, willChange: 'transform' }}>
          <PinCard src={photos.gallery[2]} h={350} caption="recommendation for you" />
          <PinCard src={photos.hero} h={370} caption="you! — LANY" />
          <PinCard src={photos.gallery[4]} h={360} caption="memories.archive" />
        </div>
      </div>

      {/* Center Lyric Pill Popping on "(Oh, oh)" */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${interpolate(badgeIn, [0, 1], [0.76, 1]).toFixed(4)})`,
          opacity: badgeIn,
          backgroundColor: 'rgba(14, 14, 18, 0.92)',
          border: `2px solid ${palette.accent}`,
          borderRadius: 24,
          padding: '22px 54px',
          boxShadow: '0 24px 54px rgba(0,0,0,0.6)',
          zIndex: 35,
          textAlign: 'center',
        }}
      >
        <div className="font-serif" style={{ fontSize: 44, fontStyle: 'italic', color: palette.accentBright, lineHeight: 1 }}>
          oh, oh
        </div>
        <div className="font-sans" style={{ fontSize: 56, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.04em', marginTop: 4 }}>
          I’m nothing
        </div>
      </div>

      {/* Authentic Pinterest Dark Floating Bottom Nav Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: '50%',
          marginLeft: -210,
          width: 420,
          height: 64,
          borderRadius: 999,
          backgroundColor: 'rgba(20, 20, 24, 0.92)',
          border: '1px solid rgba(255,255,255,0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          color: '#FFFFFF',
          fontSize: 22,
          zIndex: 35,
        }}
      >
        <span>⌂</span>
        <span style={{ opacity: 0.6 }}>🔍</span>
        <span style={{ opacity: 0.6 }}>＋</span>
        <span style={{ opacity: 0.6 }}>💬</span>
        <div style={{ width: 28, height: 28, borderRadius: '50%', overflow: 'hidden' }}>
          <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
