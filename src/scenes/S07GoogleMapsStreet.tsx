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
import { sCurve } from '../components/motion';

// 30.35s - 35.30s (4.95s local): "You're the arrow through my heart"
// SIGNATURE SCENE FROM REF VIDEO #1 (Hindia 00:19-00:25):
// Part A (0.00s - 2.65s): Google Maps Street-Name Lyric Reveal ("you're the arrow" -> "through my heart" written right along city streets!)
// Part B (2.65s - 4.95s): Authentic Google Maps Place Card sliding up ("Juun · Hearts2Hearts ★ 5.0 · Directions / Start / Ask" + photo carousel!)
export const S07GoogleMapsStreet: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette, subjectName, subjectGroup } = preset;

  // Smooth C2 pan along the map avenue from "you're the arrow" -> "through my heart"
  const mapPan = sCurve(t, 0.1, 2.55);
  const mapX = interpolate(mapPan, [0, 1], [120, -440]);
  const mapY = interpolate(mapPan, [0, 1], [60, -180]);
  const mapScale = interpolate(sCurve(t, 0, 2.5), [0, 1], [1.14, 1.04]);

  // Blue navigation route line drawing along the street toward the crimson heart pin!
  const routeDraw = sCurve(t, 0.15, 2.35);

  // Part B: Google Maps Place Sheet rises smoothly right on "through my heart" (2.55s = 32.90s global!)
  const sheetIn = spring({
    frame: Math.max(0, frame - Math.round(2.55 * fps)),
    fps,
    config: { damping: 28, stiffness: 125 },
  });
  const sheetY = interpolate(sheetIn, [0, 1], [860, 180]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#E9EEF2', overflow: 'hidden' }}>
      {/* VECTOR GOOGLE MAPS CITY CANVAS */}
      <div
        style={{
          position: 'absolute',
          left: -200,
          top: -150,
          width: 1800,
          height: 1500,
          transform: `translate3d(${mapX.toFixed(1)}px, ${mapY.toFixed(1)}px, 0) scale(${mapScale.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        <svg width="1800" height="1500" viewBox="0 0 1800 1500" fill="none">
          {/* Base land + soft green parks + soft blue river */}
          <rect width="1800" height="1500" fill="#ECEFF1" />
          <path d="M 110 180 L 420 140 L 460 440 L 140 470 Z" fill="#D5EDD9" rx="18" />
          <path d="M 1180 720 L 1600 660 L 1650 1040 L 1220 1090 Z" fill="#D5EDD9" />
          <path d="M 0 1120 Q 560 990, 980 1180 T 1800 1090 L 1800 1320 L 0 1320 Z" fill="#C4E1FA" />

          {/* Light cream city buildings blocks */}
          {[
            [240, 520, 180, 110],
            [470, 510, 160, 120],
            [690, 480, 190, 115],
            [940, 440, 170, 120],
            [520, 740, 210, 130],
            [810, 710, 180, 125],
            [1060, 680, 190, 110],
            [300, 760, 160, 125],
          ].map(([x, y, w, h], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="8"
              fill="#F7F5EE"
              stroke="#DCE1E6"
              strokeWidth="2"
            />
          ))}

          {/* Secondary cross streets */}
          <path d="M 380 0 L 480 1500" stroke="#FFFFFF" strokeWidth="34" />
          <path d="M 880 0 L 980 1500" stroke="#FFFFFF" strokeWidth="38" />
          <path d="M 1340 0 L 1420 1500" stroke="#FFFFFF" strokeWidth="30" />

          {/* MAIN DIAGONAL HERO AVENUE (carrying the street-name lyrics!) */}
          <path d="M 0 720 L 1800 520" stroke="#D5DCE2" strokeWidth="76" />
          <path d="M 0 720 L 1800 520" stroke="#FFFFFF" strokeWidth="68" />

          {/* Animated Google Maps Navigation Route Line along the avenue! */}
          <path
            d="M 180 700 L 1180 589"
            stroke="#1A73E8"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="1050"
            strokeDashoffset={1050 * (1 - routeDraw)}
            opacity="0.88"
          />

          {/* STREET-NAME LYRIC 1: "you're the arrow" printed directly along the avenue! */}
          <text
            className="font-sans"
            x="335"
            y="698"
            transform="rotate(-6.3 335 698)"
            fill="#1F2937"
            stroke="#FFFFFF"
            strokeWidth="10"
            paintOrder="stroke"
            fontSize="54"
            fontWeight="800"
            letterSpacing="-1.5"
          >
            you’re the arrow
          </text>

          {/* STREET-NAME LYRIC 2: "through my heart" further along the avenue! */}
          <text
            className="font-sans"
            x="845"
            y="640"
            transform="rotate(-6.3 845 640)"
            fill={palette.accent}
            stroke="#FFFFFF"
            strokeWidth="10"
            paintOrder="stroke"
            fontSize="58"
            fontWeight="800"
            letterSpacing="-1.5"
          >
            through my heart ♥
          </text>

          {/* Blue user dot & Crimson destination pin */}
          <circle cx="240" cy="693" r="18" fill="rgba(26,115,232,0.22)" />
          <circle cx="240" cy="693" r="9" fill="#1A73E8" stroke="#FFFFFF" strokeWidth="3" />
          <g transform="translate(1165, 535)">
            <path
              d="M 22 0 C 10 0, 0 10, 0 22 C 0 38, 22 58, 22 58 C 22 58, 44 38, 44 22 C 44 10, 34 0, 22 0 Z"
              fill={palette.accent}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <circle cx="22" cy="21" r="8" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* GOOGLE MAPS TOP SEARCH BAR & FILTER PILLS */}
      <div style={{ position: 'absolute', top: 38, left: 42, right: 42, zIndex: 15 }}>
        <div
          style={{
            height: 68,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 8px 24px rgba(0,0,0,0.14)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 26px',
            justifyContent: 'space-between',
          }}
        >
          <span className="font-sans" style={{ fontSize: 23, color: '#202124', fontWeight: 500 }}>
            {t < 2.4 ? 'Search here' : `${subjectName} · ${subjectGroup}`}
          </span>
          <span style={{ fontSize: 24, color: '#5F6368' }}>✕</span>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
          {['🏠 Home', '☕ Coffee', '♥ Memories', '★ Favorite'].map((chip, i) => (
            <div
              key={i}
              className="font-sans"
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                backgroundColor: i === 2 ? palette.accent : '#FFFFFF',
                color: i === 2 ? '#FFFFFF' : '#3C4043',
                fontSize: 16,
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>

      {/* PART B: GOOGLE MAPS LOCATION CARD SLIDING UP (Ref Video #1 00:24-00:25!) */}
      {t >= 2.45 && (
        <div
          style={{
            position: 'absolute',
            left: 26,
            right: 26,
            top: 0,
            height: 860,
            backgroundColor: '#FFFFFF',
            borderRadius: '34px 34px 0 0',
            boxShadow: '0 -16px 48px rgba(0,0,0,0.2)',
            padding: '22px 34px',
            transform: `translate3d(0, ${sheetY.toFixed(1)}px, 0)`,
            zIndex: 25,
            willChange: 'transform',
          }}
        >
          {/* Sheet drag handle */}
          <div style={{ width: 56, height: 6, borderRadius: 999, backgroundColor: '#DADCE0', margin: '0 auto 20px auto' }} />

          {/* Place Title + Bookmark/Share */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="font-sans" style={{ fontSize: 42, fontWeight: 800, color: '#202124', letterSpacing: '-0.03em' }}>
                {subjectName} · {subjectGroup}
              </div>
              <div className="font-sans" style={{ fontSize: 20, color: '#5F6368', marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong style={{ color: '#202124' }}>5.0</strong>
                <span style={{ color: '#FBBC04', letterSpacing: 2 }}>★★★★★</span>
                <span>(2,026) · 1 min away</span>
              </div>
              <div className="font-sans" style={{ fontSize: 18, marginTop: 6 }}>
                <span style={{ color: '#188038', fontWeight: 700 }}>Always Open</span>
                <span style={{ color: '#5F6368' }}> · through my heart ♥</span>
              </div>
            </div>
            <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: '#F1F3F4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: palette.accent }}>
              ♥
            </div>
          </div>

          {/* Authentic Teal Google Maps Action Buttons */}
          <div style={{ display: 'flex', gap: 14, marginTop: 22 }}>
            <div className="font-sans" style={{ padding: '14px 28px', borderRadius: 999, backgroundColor: '#007B83', color: '#FFFFFF', fontSize: 19, fontWeight: 600 }}>
              ➤ Directions
            </div>
            <div className="font-sans" style={{ padding: '14px 26px', borderRadius: 999, backgroundColor: '#E4F3F4', color: '#006870', fontSize: 19, fontWeight: 600 }}>
              ▶ Start
            </div>
            <div className="font-sans" style={{ padding: '14px 26px', borderRadius: 999, backgroundColor: '#E4F3F4', color: '#006870', fontSize: 19, fontWeight: 600 }}>
              ✦ Save
            </div>
          </div>

          {/* Photo Carousel inside Place Card (FAVORITE PHOTO #2 BIG LEFT!) */}
          <div style={{ display: 'flex', gap: 14, marginTop: 26, height: 380 }}>
            <div style={{ flex: 1.35, borderRadius: 20, overflow: 'hidden' }}>
              <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ flex: 1, borderRadius: 18, overflow: 'hidden' }}>
                <Img src={photos.gallery[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1, borderRadius: 18, overflow: 'hidden' }}>
                <Img src={photos.gallery[4]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          {/* Bottom Tabs */}
          <div style={{ display: 'flex', gap: 36, marginTop: 24, borderBottom: '1px solid #E8EAED', paddingBottom: 12 }}>
            {['Overview', 'Memories', 'Photos', 'About'].map((tab, i) => (
              <span
                key={i}
                className="font-sans"
                style={{
                  fontSize: 18,
                  fontWeight: i === 0 ? 700 : 500,
                  color: i === 0 ? '#007B83' : '#5F6368',
                  borderBottom: i === 0 ? '3px solid #007B83' : 'none',
                  paddingBottom: 10,
                }}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Google Maps Nav Bar (visible during street map) */}
      {t < 2.8 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 92,
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E0E0E0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            opacity: 1 - sheetIn,
          }}
        >
          {[
            { icon: '📍', label: 'Explore', active: true },
            { icon: '🔖', label: 'You', active: false },
            { icon: '⊕', label: 'Contribute', active: false },
          ].map((nav, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 22 }}>{nav.icon}</span>
              <span className="font-sans" style={{ fontSize: 14, fontWeight: nav.active ? 700 : 500, color: nav.active ? '#007B83' : '#5F6368' }}>
                {nav.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
