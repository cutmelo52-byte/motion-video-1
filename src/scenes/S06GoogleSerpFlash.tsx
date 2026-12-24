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
import { HandDrawnCircle, MaskedReveal, RecHud, StardustField } from '../components/SharedChrome';
import { EASE_IO, sCurve, settle } from '../components/motion';

// 25.35s - 30.35s (5.00s local): "You're the light in the dark"
// Custom Dark-Mode Google SERP -> Match-Cut Zoom into Knowledge Panel -> Starlight Mirror Flash + Stardust!
export const S06GoogleSerpFlash: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup, archiveDomain } = preset;

  const pageIn = settle(t, 0, 0.35);
  const spotlightCard = sCurve(t, 0.65, 1.35);
  const circleProg = sCurve(t, 0.82, 1.55);

  const zoomToPanel = sCurve(t, 1.72, 2.52);
  const revealEase = sCurve(t, 2.02, 2.55);

  const inTheIn = spring({
    frame: Math.max(0, frame - Math.round(2.1 * fps)),
    fps,
    config: { damping: 28, stiffness: 135 },
  });
  const darkWordIn = spring({
    frame: Math.max(0, frame - Math.round(2.68 * fps)),
    fps,
    config: { damping: 28, stiffness: 145 },
  });

  // Purposeful Match-Cut Zoom into Knowledge Panel -> calm, hypnotic full-bleed Starlight Flash!
  const serpRotY = interpolate(t, [0, 1.9], [4.5, 0], { easing: EASE_IO, extrapolateRight: 'clamp' });
  const serpRotX = 0;
  const serpScale = 0.96 + 0.06 * settle(t, 0, 1.55) + 1.72 * zoomToPanel;
  const flashGlow = 0.92 + 0.04 * Math.sin(t * 1.1);
  const flashScale = 1.1 - 0.07 * settle(t, 2.0, 5.0);
  const flashPanY = 0;
  const flashRotZ = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.obsidian, overflow: 'hidden' }}>
      {t < 2.65 && (
        <AbsoluteFill
          style={{
            backgroundColor: palette.googleBg,
            padding: '44px 44px 36px 44px',
            transformOrigin: '75% 32%',
            transform: `perspective(1200px) rotateX(${serpRotX.toFixed(2)}deg) rotateY(${serpRotY.toFixed(2)}deg) scale(${serpScale.toFixed(4)})`,
            opacity: (1 - revealEase) * pageIn,
            willChange: 'transform, opacity',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, paddingBottom: 22, borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 26 }}>
            <div className="font-sans" style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>o</span>
              <span style={{ color: '#FBBC05' }}>o</span>
              <span style={{ color: '#4285F4' }}>g</span>
              <span style={{ color: '#34A853' }}>l</span>
              <span style={{ color: '#EA4335' }}>e</span>
            </div>
            <div className="font-sans" style={{ flex: 1, height: 48, borderRadius: 999, backgroundColor: '#303134', display: 'flex', alignItems: 'center', padding: '0 22px', fontSize: 19, color: '#E8EAED' }}>
              i’m nothing without you — {subjectName.toLowerCase()}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 28, height: '100%' }}>
            <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div>
                <div className="font-sans" style={{ fontSize: 13, color: '#9AA0A6' }}>{archiveDomain} › search › light</div>
                <div className="font-sans" style={{ fontSize: 24, fontWeight: 600, color: palette.googleBlue, marginTop: 4 }}>
                  You’re The Light In The Dark — {subjectName} ({subjectGroup})
                </div>
                <div className="font-sans" style={{ fontSize: 15, color: '#BDC1C6', lineHeight: 1.5, marginTop: 6 }}>
                  Top match. No matter how dark everything gets, the only light every search keeps returning to is{' '}
                  <strong style={{ color: '#FFFFFF' }}>you</strong>.
                </div>
              </div>

              <div>
                <div className="font-sans" style={{ fontSize: 18, fontWeight: 600, color: '#E8EAED', marginBottom: 12 }}>Images for you!</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[photos.hero, photos.gallery[0], photos.gallery[4]].map((src, i) => (
                    <div key={i} style={{ flex: 1, height: 155, borderRadius: 12, overflow: 'hidden', border: i === 0 ? `2px solid ${palette.accent}` : '1px solid rgba(255,255,255,0.1)' }}>
                      <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 14 }}>
                <div className="font-sans" style={{ fontSize: 18, fontWeight: 600, color: '#E8EAED', marginBottom: 10 }}>People also ask</div>
                {[
                  `Why is the answer always ${subjectName}?`,
                  `Who performs ${preset.title} (${preset.artist})?`,
                  `${subjectGroup} — ${subjectName} Archive`,
                ].map((q, i) => (
                  <div key={i} className="font-sans" style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', fontSize: 15, color: '#DADCE0', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{q}</span>
                    <span style={{ opacity: 0.45 }}>⌄</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                flex: 0.88,
                borderRadius: 18,
                padding: 20,
                backgroundColor: spotlightCard > 0.3 ? `rgba(250, 248, 243, ${0.12 + spotlightCard * 0.88})` : palette.googleCard,
                color: spotlightCard > 0.55 ? palette.ink : '#E8EAED',
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'flex',
                flexDirection: 'column',
                height: 'fit-content',
              }}
            >
              <div style={{ width: '100%', height: 295, borderRadius: 12, overflow: 'hidden', marginBottom: 18, backgroundColor: '#111' }}>
                <Img src={photos.flashWide} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div className="font-mono" style={{ fontSize: 12, letterSpacing: '0.16em', color: spotlightCard > 0.55 ? palette.accent : palette.secondaryLight, fontWeight: 600 }}>
                TOP ANSWER
              </div>

              <div className="font-sans" style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.12, marginTop: 8, position: 'relative' }}>
                <div>you’re the</div>
                <div style={{ position: 'relative', display: 'inline-block', marginTop: 4 }}>
                  <span style={{ color: spotlightCard > 0.55 ? palette.accent : '#FFFFFF' }}>light</span>
                  <HandDrawnCircle progress={circleProg} color={palette.accent} width={132} height={64} strokeWidth={4.5} style={{ left: -16, top: -9 }} />
                </div>
              </div>

              <div
                className="font-mono"
                style={{
                  marginTop: 22,
                  paddingTop: 14,
                  borderTop: spotlightCard > 0.55 ? '1px solid rgba(22,20,18,0.12)' : '1px solid rgba(255,255,255,0.12)',
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: spotlightCard > 0.55 ? palette.inkSoft : '#BDC1C6',
                }}
              >
                <div>Result: <strong style={{ color: spotlightCard > 0.55 ? palette.ink : '#FFF' }}>{subjectName.toUpperCase()} · {subjectGroup}</strong></div>
                <div>Match: <strong style={{ color: palette.accent }}>100%</strong></div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {t >= 1.98 && (
        <AbsoluteFill style={{ opacity: revealEase, backgroundColor: palette.obsidian, overflow: 'hidden', willChange: 'opacity' }}>
          <Img
            src={photos.flash}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translate3d(0, ${flashPanY.toFixed(1)}px, 0) rotateZ(${flashRotZ.toFixed(2)}deg) scale(${flashScale.toFixed(4)})`, willChange: 'transform' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 52% 60%, transparent 32%, rgba(6,6,10,0.68) 100%)' }} />

          <div
            style={{
              position: 'absolute',
              left: '52%',
              top: '79%',
              width: 360,
              height: 360,
              marginLeft: -180,
              marginTop: -180,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,252,240,0.58) 0%, rgba(255,228,196,0.22) 32%, transparent 72%)',
              transform: `scale(${flashGlow.toFixed(4)}) translateZ(0)`,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '52%',
              top: '79%',
              width: 640,
              height: 4,
              marginLeft: -320,
              marginTop: -2,
              background: 'linear-gradient(to right, transparent 0%, rgba(255,244,225,0.65) 50%, transparent 100%)',
              opacity: 0.72 * flashGlow,
              pointerEvents: 'none',
            }}
          />
          <svg
            width="340"
            height="340"
            viewBox="0 0 360 360"
            style={{
              position: 'absolute',
              left: '52%',
              top: '79%',
              marginLeft: -170,
              marginTop: -170,
              opacity: 0.72 * flashGlow,
              transform: `rotate(${(t * 6).toFixed(2)}deg)`,
              pointerEvents: 'none',
            }}
          >
            <path d="M180 20 L185 172 L340 180 L185 188 L180 340 L175 188 L20 180 L175 172 Z" fill="rgba(255,250,242,0.84)" />
          </svg>

          <StardustField t={t} opacity={revealEase * 0.9} />

          <RecHud
            dark
            label="STARLIGHT · IN THE DARK"
            accent={palette.accent}
            globalFrameOffset={Math.round(25.35 * fps)}
            style={{ position: 'absolute', top: 44, left: 48 }}
          />

          <div style={{ position: 'absolute', bottom: 82, left: 0, right: 0, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 16 }}>
            <MaskedReveal progress={inTheIn}>
              <span className="font-serif" style={{ fontSize: 64, fontStyle: 'italic', color: 'rgba(255,250,242,0.88)', textShadow: '0 6px 24px rgba(0,0,0,0.85)', display: 'inline-block' }}>
                in the
              </span>
            </MaskedReveal>
            <MaskedReveal progress={darkWordIn}>
              <span className="font-sans" style={{ fontSize: 88, fontWeight: 800, letterSpacing: '-0.04em', color: '#FFFFFF', textShadow: '0 6px 26px rgba(0,0,0,0.9)', display: 'inline-block' }}>
                dark<span style={{ color: palette.accentBright }}>.</span>
              </span>
            </MaskedReveal>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
