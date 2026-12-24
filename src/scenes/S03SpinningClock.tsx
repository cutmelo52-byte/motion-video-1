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
import { EASE_OUT, sCurve } from '../components/motion';

// 7.75s - 10.15s (2.40s local): "to the moon"
// Spinning iOS Clock App Widget with Curved Circular Rim Lyrics + Ribbon Trails + Digital Time Pills (Ref Video #2 00:03-00:05!)
export const S03SpinningClock: React.FC<{ preset: MixedMediaPreset }> = ({ preset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { photos, palette } = preset;

  const widgetIn = spring({
    frame,
    fps,
    config: { damping: 28, stiffness: 145 },
  });

  // Smooth rapid clock hands spin (hour, minute, crimson second hand!)
  const spinEase = sCurve(t, 0.05, 2.35);
  const minuteAngle = -35 + spinEase * 540;
  const hourAngle = 140 + spinEase * 95;
  const secondAngle = 210 + spinEase * 720;

  // Curved circular lyric rotation around inner clock dial
  const rimRot = -115 + spinEase * 145;
  const ribbonDraw = sCurve(t, 0.1, 1.65);

  const timePills = [
    { label: '12:03', x: 112, y: 265, at: 0.15 },
    { label: '20:28', x: 830, y: 235, at: 0.38 },
    { label: '00:00', x: 102, y: 740, at: 0.62 },
    { label: '02:02', x: 835, y: 775, at: 0.85 },
  ];

  const camScale = interpolate(t, [0, 2.4], [0.94, 1.04], { easing: EASE_OUT });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8F8FA',
        backgroundImage:
          'radial-gradient(circle at 50% 50%, #FFFFFF 0%, #EFEFF4 100%)',
        overflow: 'hidden',
      }}
    >
      <RecHud
        label="CLOCK WIDGET · TO THE MOON"
        accent={palette.accent}
        globalFrameOffset={Math.round(7.75 * fps)}
        style={{ position: 'absolute', top: 44, left: 48, zIndex: 20 }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${camScale.toFixed(4)}) translateZ(0)`,
          willChange: 'transform',
        }}
      >
        {/* Animated Orange & Crimson Graphic Ribbon Sweeps behind the iOS Clock Widget */}
        <svg
          width="1080"
          height="1080"
          viewBox="0 0 1080 1080"
          fill="none"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <path
            d="M -60 440 C 160 320, 310 560, 480 430 C 680 280, 860 540, 1140 380"
            stroke="#FF9500"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="1500"
            strokeDashoffset={1500 * (1 - ribbonDraw)}
          />
          <path
            d="M -40 670 C 210 760, 400 540, 620 690 C 800 810, 960 630, 1130 680"
            stroke={palette.accent}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.78"
            strokeDasharray="1500"
            strokeDashoffset={1500 * (1 - sCurve(t, 0.25, 1.85))}
          />
        </svg>

        {/* Floating Black Digital Time Pills (Ref Video #2 signature!) */}
        {timePills.map((pill, i) => {
          const pIn = spring({
            frame: Math.max(0, frame - Math.round(pill.at * fps)),
            fps,
            config: { damping: 28, stiffness: 165 },
          });
          return (
            <div
              key={i}
              className="font-mono"
              style={{
                position: 'absolute',
                left: pill.x,
                top: pill.y,
                backgroundColor: '#111114',
                color: '#FFFFFF',
                padding: '10px 20px',
                borderRadius: 10,
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: '0.06em',
                boxShadow: '0 12px 28px rgba(0,0,0,0.16)',
                opacity: pIn,
                transform: `translate3d(0, ${interpolate(pIn, [0, 1], [18, 0]).toFixed(1)}px, 0) scale(${interpolate(pIn, [0, 1], [0.85, 1]).toFixed(4)})`,
              }}
            >
              {pill.label}
            </div>
          );
        })}

        {/* Authentic Rounded Obsidian iOS Clock Widget */}
        <div
          style={{
            width: 560,
            height: 560,
            borderRadius: 126,
            backgroundColor: '#111114',
            padding: 36,
            boxShadow: '0 34px 72px rgba(0,0,0,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${interpolate(widgetIn, [0, 1], [0.82, 1]).toFixed(4)}) translateZ(0)`,
            opacity: widgetIn,
            position: 'relative',
          }}
        >
          {/* Crisp White Circular Clock Face */}
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Subtle circular photo watermark of Juun inside dial center */}
            <div
              style={{
                position: 'absolute',
                width: 190,
                height: 190,
                borderRadius: '50%',
                overflow: 'hidden',
                opacity: 0.16,
              }}
            >
              <Img src={photos.hero} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Curved Circular Rim Lyrics via SVG <textPath> */}
            <svg
              width="488"
              height="488"
              viewBox="0 0 488 488"
              style={{
                position: 'absolute',
                inset: 0,
                transform: `rotate(${rimRot.toFixed(2)}deg)`,
                willChange: 'transform',
              }}
            >
              <defs>
                <path
                  id="clockRimPath"
                  d="M 244,244 m -176,0 a 176,176 0 1,1 352,0 a 176,176 0 1,1 -352,0"
                />
              </defs>
              <text
                className="font-sans"
                fill="#141416"
                fontSize="50"
                fontWeight="800"
                letterSpacing="3"
              >
                <textPath href="#clockRimPath" startOffset="4%">
                  to the moon  ·  to the moon  ·
                </textPath>
              </text>
            </svg>

            {/* Spinning Clock Hands */}
            <svg width="488" height="488" viewBox="0 0 488 488" style={{ position: 'absolute', inset: 0 }}>
              {/* Hour Hand */}
              <g transform={`rotate(${hourAngle.toFixed(2)} 244 244)`}>
                <line x1="244" y1="244" x2="244" y2="128" stroke="#141416" strokeWidth="14" strokeLinecap="round" />
              </g>
              {/* Minute Hand */}
              <g transform={`rotate(${minuteAngle.toFixed(2)} 244 244)`}>
                <line x1="244" y1="244" x2="244" y2="74" stroke="#141416" strokeWidth="10" strokeLinecap="round" />
              </g>
              {/* Crimson/Orange Second Hand */}
              <g transform={`rotate(${secondAngle.toFixed(2)} 244 244)`}>
                <line x1="244" y1="274" x2="244" y2="62" stroke={palette.accent} strokeWidth="5" strokeLinecap="round" />
              </g>
              <circle cx="244" cy="244" r="14" fill="#141416" />
              <circle cx="244" cy="244" r="6" fill={palette.accent} />
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
