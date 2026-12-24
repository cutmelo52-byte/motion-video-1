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
import { PointerCursor } from '../components/SharedChrome';
import { EASE_OUT, sCurve } from '../components/motion';

// 35.30s - 39.85s (4.55s local): "You, I'm nothing without you"
// SIGNATURE SCENE FROM REF VIDEO #2 (00:07-00:13):
// Spotify Desktop Fullscreen Lyrics UI + Animated Blue OS Text-Selection Highlight Drag with Pointer Cursor!
export const S08SpotifyHighlight: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette } = preset;

  // Vocal sync inside 35.30s - 39.85s:
  // 0.10s (35.40s): "You,"
  // 2.15s (37.45s): "I'm nothing"
  // 3.45s (38.75s): Blue text-selection highlight drags smoothly across "without you."!
  const l1 = spring({ frame: Math.max(0, frame - Math.round(0.08 * fps)), fps, config: { damping: 28, stiffness: 150 } });
  const l2 = spring({ frame: Math.max(0, frame - Math.round(2.1 * fps)), fps, config: { damping: 28, stiffness: 160 } });
  const l3 = spring({ frame: Math.max(0, frame - Math.round(3.1 * fps)), fps, config: { damping: 28, stiffness: 160 } });

  // CALM REAL-SPOTIFY DESKTOP FEEL: Gentle vertical lyric scroll only (no 3D screen swinging!)
  const selectProg = sCurve(t, 3.35, 4.2);
  const lineFollowY = interpolate(sCurve(t, 1.85, 3.45), [0, 1], [34, -40]);
  const dragFollowX = 0;
  const screenRotY = 0;
  const screenRotX = 0;
  const screenRotZ = 0;
  const camScale = 1.0;

  // Cursor drags cleanly from left to right edge of "without you."
  const highlightFullW = 540;
  const cursorX = 112 + highlightFullW * selectProg;
  const cursorY = 672;

  return (
    <AbsoluteFill style={{ backgroundColor: '#121212', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* AUTHENTIC SPOTIFY DESKTOP TOP BAR */}
      <div
        style={{
          height: 82,
          backgroundColor: '#0E0E10',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: '50%', backgroundColor: '#1F1F22', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontSize: 20 }}>
            ⌂
          </div>
          <div
            className="font-sans"
            style={{
              width: 480,
              height: 46,
              borderRadius: 999,
              backgroundColor: '#1F1F22',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              color: '#B3B3B3',
              fontSize: 17,
            }}
          >
            <span>🔍</span>
            <span>What do you want to play?</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', border: `2px solid ${palette.accent}` }}>
            <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>

      {/* SPOTIFY FULLSCREEN LYRICS BODY (Soft Pastel Crimson-Rose Backdrop inspired by Ref Video #2 pink Spotify!) */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(145deg, #F6C2CC 0%, #EFA6B6 55%, #DF8EA1 100%)',
          position: 'relative',
          overflow: 'hidden',
          padding: '70px 104px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            transform: `perspective(1200px) rotateX(${screenRotX.toFixed(2)}deg) rotateY(${screenRotY.toFixed(2)}deg) rotateZ(${screenRotZ.toFixed(2)}deg) translate3d(${dragFollowX.toFixed(1)}px, ${lineFollowY.toFixed(1)}px, 0) scale(${camScale.toFixed(4)})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            willChange: 'transform',
          }}
        >
          {/* Previous dim context lyric */}
          <div className="font-sans" style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.03em', color: 'rgba(22, 16, 18, 0.28)', lineHeight: 1.1 }}>
            You’re the arrow through my heart
          </div>

          {/* Line 1: "You," */}
          <div
            className="font-sans"
            style={{
              fontSize: 108,
              fontWeight: 800,
              letterSpacing: '-0.045em',
              color: '#161113',
              lineHeight: 1.0,
              opacity: l1,
              transform: `translate3d(0, ${interpolate(l1, [0, 1], [26, 0]).toFixed(1)}px, 0)`,
            }}
          >
            You,
          </div>

          {/* Line 2: "I'm nothing" */}
          <div
            className="font-sans"
            style={{
              fontSize: 94,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: '#161113',
              lineHeight: 1.05,
              opacity: interpolate(l2, [0, 1], [0.22, 1]),
              transform: `translate3d(0, ${interpolate(l2, [0, 1], [16, 0]).toFixed(1)}px, 0)`,
            }}
          >
            I’m nothing
          </div>

          {/* Line 3: "without you." with animated BLUE OS TEXT-SELECTION HIGHLIGHT DRAG! */}
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              width: 'fit-content',
              opacity: interpolate(l3, [0, 1], [0.24, 1]),
            }}
          >
            {/* Blue OS Selection Highlight Box expanding smoothly from left -> right */}
            <div
              style={{
                position: 'absolute',
                left: -10,
                top: -4,
                bottom: -4,
                width: highlightFullW,
                backgroundColor: '#1E6CEB',
                borderRadius: 6,
                transformOrigin: 'left center',
                transform: `scaleX(${selectProg.toFixed(4)})`,
                opacity: selectProg > 0.01 ? 0.94 : 0,
              }}
            />
            <span
              className="font-sans"
              style={{
                position: 'relative',
                zIndex: 2,
                fontSize: 94,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: selectProg > 0.35 ? '#FFFFFF' : '#161113',
                lineHeight: 1.05,
              }}
            >
              without you.
            </span>
          </div>

          {/* Upcoming dim context lyric */}
          <div className="font-sans" style={{ fontSize: 54, fontWeight: 700, letterSpacing: '-0.03em', color: 'rgba(22, 16, 18, 0.24)', lineHeight: 1.1 }}>
            (Oh, oh) I’m nothing without you
          </div>
        </div>

        {/* Crisp Pointer Cursor dragging the blue selection across "without you." */}
        {t >= 3.25 && <PointerCursor x={cursorX} y={cursorY} scale={1.0} />}
      </div>

      {/* AUTHENTIC SPOTIFY DESKTOP BOTTOM PLAYBACK BAR */}
      <div
        style={{
          height: 118,
          backgroundColor: '#0E0E10',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 36px 26px 36px',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: 280 }}>
          <div style={{ width: 54, height: 54, borderRadius: 8, overflow: 'hidden' }}>
            <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div className="font-sans" style={{ fontSize: 17, fontWeight: 700, color: '#FFFFFF' }}>{preset.title}</div>
            <div className="font-sans" style={{ fontSize: 14, color: '#A7A7A7' }}>{preset.artist} · {preset.subjectName}</div>
          </div>
        </div>

        {/* Center Play Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 340 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, color: '#FFFFFF', fontSize: 22 }}>
            <span style={{ opacity: 0.7 }}>⏮</span>
            <div style={{ width: 42, height: 42, borderRadius: '50%', backgroundColor: '#FFFFFF', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800 }}>
              ❚❚
            </div>
            <span style={{ opacity: 0.7 }}>⏭</span>
          </div>
          <div style={{ width: '100%', height: 4, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' }}>
            <div style={{ width: `${(58 + (t / 4.55) * 14).toFixed(1)}%`, height: '100%', backgroundColor: '#FFFFFF', borderRadius: 999 }} />
          </div>
        </div>

        <div className="font-mono" style={{ width: 220, textAlign: 'right', fontSize: 14, color: '#A7A7A7' }}>
          02:30 / 04:34
        </div>
      </div>
    </AbsoluteFill>
  );
};
