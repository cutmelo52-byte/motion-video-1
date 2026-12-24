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
import { PointerCursor, RecHud } from '../components/SharedChrome';
import { EASE_IO, EASE_OUT, sCurve, settle } from '../components/motion';

// 15.10s - 25.35s (10.25s local):
// PUZZLE LOCKER 12/12 -> Silky 3D Shatter -> Dark-Mode Google Search + Pixel-Exact Dead-Center Cursor Click!
export const S05PuzzleGoogle: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  const COLS = 4;
  const ROWS = 3;
  const GRID_W = 900;
  const GRID_H = 675;
  const GAP = 10;
  const TILE_W = (GRID_W - GAP * (COLS - 1)) / COLS;
  const TILE_H = (GRID_H - GAP * (ROWS - 1)) / ROWS;

  const shatterVectors = [
    { tx: -460, ty: -340, tz: 420, rx: 32, ry: -38, rz: -24 },
    { tx: -160, ty: -420, tz: 500, rx: -28, ry: -16, rz: 15 },
    { tx: 180, ty: -400, tz: 460, rx: 36, ry: 22, rz: -18 },
    { tx: 480, ty: -320, tz: 400, rx: -24, ry: 40, rz: 26 },
    { tx: -520, ty: -20, tz: 540, rx: 16, ry: -46, rz: -28 },
    { tx: -210, ty: 80, tz: 620, rx: -36, ry: -14, rz: 20 },
    { tx: 220, ty: -70, tz: 640, rx: 28, ry: 18, rz: -16 },
    { tx: 540, ty: 30, tz: 560, rx: -20, ry: 44, rz: 24 },
    { tx: -440, ty: 360, tz: 440, rx: -32, ry: -34, rz: 22 },
    { tx: -140, ty: 440, tz: 490, rx: 28, ry: -12, rz: -18 },
    { tx: 160, ty: 420, tz: 480, rx: -30, ry: 14, rz: 16 },
    { tx: 460, ty: 340, tz: 420, rx: 26, ry: 38, rz: -24 },
  ];

  const shatterEase = sCurve(t, 5.55, 6.65);
  const gridIn = spring({ frame, fps, config: { damping: 28, stiffness: 130 } });

  const tileLabels: Record<number, { text: string; revealAt: number; red?: boolean }> = {
    4: { text: "I'm", revealAt: 2.25 },
    5: { text: 'nothing', revealAt: 2.7 },
    6: { text: 'without', revealAt: 3.7 },
    7: { text: 'you.', revealAt: 4.6, red: true },
  };

  const googleVisible = t >= 5.45;
  const googleQuery = "i'm nothing without you";
  const typedLen = Math.floor(
    interpolate(t, [6.25, 8.8], [0, googleQuery.length], {
      easing: EASE_OUT,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const shownQuery = googleQuery.slice(0, typedLen);

  const echo1 = sCurve(t, 5.95, 6.3) * (1 - sCurve(t, 7.45, 7.8));
  const echo2 = sCurve(t, 7.75, 8.1) * (1 - sCurve(t, 9.4, 9.75));

  // Verified pixel-exact dead-center on "Google Search" button (408, 680)!
  const cursorEase = sCurve(t, 8.7, 9.55);
  const cursorX = interpolate(cursorEase, [0, 1], [860, 408]);
  const cursorY = interpolate(cursorEase, [0, 1], [860, 680]);
  const isClicking = t >= 9.65 && t <= 9.95;
  const clickRipple = settle(t, 9.68, 10.18);

  // CALM, AUTHENTIC UI CAMERA: Let the 3D tile shatter and cursor click carry all the motion cleanly!
  const puzzlePanX = 0;
  const puzzleRotY = interpolate(t, [0, 5.55], [-2.5, 2.5], { easing: EASE_IO, extrapolateRight: 'clamp' });
  const puzzleRotX = 0;
  const puzzleZoom = 1.0;

  const googlePanX = 0;
  const googlePanY = 0;
  const googleCamScale = 0.96 + 0.04 * settle(t, 5.5, 6.8) + 0.06 * sCurve(t, 9.5, 10.25);
  const googleCamRotY = interpolate(t, [5.5, 9.8], [1.5, -1.5], { easing: EASE_IO, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const googleCamRotX = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.googleBg, overflow: 'hidden' }}>
      {googleVisible && (
        <AbsoluteFill
          style={{
            backgroundColor: palette.googleBg,
            backgroundImage:
              'radial-gradient(circle at 50% 44%, rgba(138,180,248,0.06) 0%, rgba(10,10,12,0.5) 74%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `perspective(1200px) rotateX(${googleCamRotX.toFixed(2)}deg) rotateY(${googleCamRotY.toFixed(2)}deg) translate3d(${googlePanX.toFixed(1)}px, ${googlePanY.toFixed(1)}px, 0) scale(${googleCamScale.toFixed(4)})`,
            willChange: 'transform',
          }}
        >
          <RecHud
            dark
            label="SEARCH · YOU!"
            accent={palette.accent}
            globalFrameOffset={Math.round(15.1 * fps)}
            style={{ position: 'absolute', top: 44, left: 48 }}
          />

          <div className="font-sans" style={{ fontSize: 108, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 42 }}>
            <span style={{ color: '#4285F4' }}>G</span>
            <span style={{ color: '#EA4335' }}>o</span>
            <span style={{ color: '#FBBC05' }}>o</span>
            <span style={{ color: '#4285F4' }}>g</span>
            <span style={{ color: '#34A853' }}>l</span>
            <span style={{ color: '#EA4335' }}>e</span>
          </div>

          <div
            style={{
              width: 820,
              height: 78,
              borderRadius: 999,
              backgroundColor: '#2B2C30',
              border: '1px solid rgba(255,255,255,0.18)',
              boxShadow: '0 14px 36px rgba(0,0,0,0.4)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 28px',
              gap: 18,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#9AA0A6" strokeWidth="2.4" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="#9AA0A6" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <div className="font-sans" style={{ flex: 1, fontSize: 30, color: '#F1F3F4', fontWeight: 500, display: 'flex', alignItems: 'center' }}>
              <span>{shownQuery}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 34,
                  backgroundColor: palette.googleBlue,
                  marginLeft: 4,
                  opacity: Math.sin(t * Math.PI * 5.5) > 0 ? 1 : 0,
                }}
              />
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="9" y="3" width="6" height="11" rx="3" fill="#8AB4F8" />
              <path d="M5 11a7 7 0 0 0 14 0" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="18" x2="12" y2="21" stroke="#34A853" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <div style={{ display: 'flex', gap: 18, marginTop: 34, position: 'relative' }}>
            <div
              className="font-sans"
              style={{
                padding: '15px 30px',
                borderRadius: 8,
                backgroundColor: isClicking ? '#42444B' : '#303134',
                border: isClicking ? '1px solid rgba(138,180,248,0.65)' : '1px solid rgba(255,255,255,0.08)',
                color: '#E8EAED',
                fontSize: 21,
                fontWeight: 500,
                transform: isClicking ? 'scale(0.95)' : 'scale(1)',
              }}
            >
              Google Search
            </div>
            <div
              className="font-sans"
              style={{
                padding: '15px 30px',
                borderRadius: 8,
                backgroundColor: '#303134',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#E8EAED',
                fontSize: 21,
                fontWeight: 500,
              }}
            >
              I’m Feeling Lucky
            </div>
          </div>

          <div
            className="font-serif"
            style={{ position: 'absolute', bottom: 132, fontSize: 44, fontStyle: 'italic', color: 'rgba(232,234,237,0.6)' }}
          >
            <span style={{ opacity: echo1, marginRight: 24 }}>(without you,)</span>
            <span style={{ opacity: echo2, color: palette.accentBright }}>(without you...)</span>
          </div>

          {clickRipple > 0 && clickRipple < 1 && (
            <div
              style={{
                position: 'absolute',
                left: 414 - 40,
                top: 682 - 40,
                width: 80,
                height: 80,
                borderRadius: '50%',
                border: `3px solid ${palette.googleBlue}`,
                transform: `scale(${0.4 + clickRipple * 1.6})`,
                opacity: 1 - clickRipple,
                pointerEvents: 'none',
              }}
            />
          )}

          {t >= 8.55 && <PointerCursor x={cursorX} y={cursorY} clicking={isClicking} />}
        </AbsoluteFill>
      )}

      {t < 6.72 && (
        <AbsoluteFill
          style={{
            backgroundColor: shatterEase > 0 ? `rgba(243, 239, 230, ${1 - shatterEase})` : palette.cream,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: 1200,
          }}
        >
          <div
            style={{
              width: GRID_W,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              opacity: (1 - shatterEase) * gridIn,
            }}
          >
            <RecHud label="PUZZLE LOCKER · 12 / 12" accent={palette.accent} globalFrameOffset={Math.round(15.1 * fps)} />
            <span className="font-mono" style={{ fontSize: 14, color: palette.inkSoft, letterSpacing: '0.12em' }}>
              {subjectName.toUpperCase()} · {subjectGroup.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              width: GRID_W,
              height: GRID_H,
              position: 'relative',
              transform: `perspective(1200px) rotateX(${puzzleRotX.toFixed(2)}deg) rotateY(${puzzleRotY.toFixed(2)}deg) translate3d(${puzzlePanX.toFixed(1)}px, 0, 0) scale(${(interpolate(gridIn, [0, 1], [0.9, 1]) * puzzleZoom).toFixed(4)})`,
              willChange: 'transform',
            }}
          >
            {Array.from({ length: 12 }).map((_, idx) => {
              const col = idx % COLS;
              const row = Math.floor(idx / COLS);
              const left = col * (TILE_W + GAP);
              const top = row * (TILE_H + GAP);
              const vec = shatterVectors[idx];
              const label = tileLabels[idx];
              const labelVisible = label && t >= label.revealAt;
              const labelSpring = labelVisible
                ? spring({
                    frame: Math.max(0, Math.round((t - label.revealAt) * fps)),
                    fps,
                    config: { damping: 28, stiffness: 200 },
                  })
                : 0;
              const tileBlend = sCurve(t, 1.92 + (col + row) * 0.035, 2.26 + (col + row) * 0.035);

              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left,
                    top,
                    width: TILE_W,
                    height: TILE_H,
                    borderRadius: 12,
                    overflow: 'hidden',
                    backgroundColor: '#141315',
                    border: '2px solid rgba(18,18,22,0.88)',
                    transform:
                      shatterEase > 0.001
                        ? `translate3d(${(vec.tx * shatterEase).toFixed(1)}px, ${(vec.ty * shatterEase).toFixed(1)}px, ${(vec.tz * shatterEase).toFixed(1)}px) rotateX(${(vec.rx * shatterEase).toFixed(2)}deg) rotateY(${(vec.ry * shatterEase).toFixed(2)}deg) rotateZ(${(vec.rz * shatterEase).toFixed(2)}deg)`
                        : undefined,
                    opacity: 1 - Math.pow(shatterEase, 1.7),
                    willChange: shatterEase > 0 ? 'transform, opacity' : undefined,
                  }}
                >
                  {tileBlend < 0.99 && (
                    <Img
                      src={photos.galleryWide[2]}
                      style={{ position: 'absolute', width: GRID_W, height: GRID_H, maxWidth: 'none', left: -left, top: -top, objectFit: 'cover' }}
                    />
                  )}
                  {tileBlend > 0.01 && (
                    <Img
                      src={photos.heroWide}
                      style={{ position: 'absolute', width: GRID_W, height: GRID_H, maxWidth: 'none', left: -left, top: -top, objectFit: 'cover', opacity: tileBlend }}
                    />
                  )}
                  {label?.red && labelVisible && (
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(214, 31, 60, 0.72)', opacity: labelSpring }} />
                  )}
                  {label && !label.red && labelVisible && (
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(12, 12, 16, 0.44)', opacity: labelSpring }} />
                  )}
                  <span className="font-mono" style={{ position: 'absolute', top: 9, left: 11, fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {label && labelVisible && (
                    <div
                      className="font-sans"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: label.red ? 50 : 38,
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        color: '#FFFFFF',
                        transform: `scale(${interpolate(labelSpring, [0, 1], [0.8, 1]).toFixed(4)})`,
                        opacity: labelSpring,
                      }}
                    >
                      {label.text}
                    </div>
                  )}
                </div>
              );
            })}

            {t < 2.25 && (
              <div
                className="font-script"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 184,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 10px 30px rgba(0,0,0,0.6)',
                  opacity: sCurve(t, 0.12, 0.45) * (1 - sCurve(t, 1.85, 2.2)),
                  transform: `rotate(-5deg) scale(${interpolate(t, [0.1, 2.2], [0.9, 1.06], { easing: EASE_OUT }).toFixed(4)})`,
                  pointerEvents: 'none',
                }}
              >
                You,
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
