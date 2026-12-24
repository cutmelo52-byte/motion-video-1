import { Easing, interpolate } from 'remotion';

// After-Effects-style smooth ease-in-out cubic bezier (C1/C2 smooth, zero sharp velocity corners)
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 1, 0.45);
export const EASE_CINEMA = Easing.bezier(0.37, 0, 0.2, 1);

/** Smooth 0 -> 1 S-curve with zero acceleration jumps at boundaries. */
export const sCurve = (t: number, start: number, end: number): number => {
  if (end <= start) return t >= end ? 1 : 0;
  return interpolate(t, [start, end], [0, 1], {
    easing: EASE_IO,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Smooth 0 -> 1 deceleration settle (fast launch, butter-soft landing). */
export const settle = (t: number, start: number, end: number): number => {
  if (end <= start) return t >= end ? 1 : 0;
  return interpolate(t, [start, end], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Smooth 0 -> 1 -> 0 bell pulse (great for camera tilt during whip pans!). */
export const bellPulse = (t: number, start: number, end: number): number => {
  if (t <= start || t >= end || end <= start) return 0;
  const u = (t - start) / (end - start);
  // sin(pi * u)^2 has zero derivative at both 0 and 1!
  const s = Math.sin(Math.PI * u);
  return s * s;
};

/** Gentle organic camera breathing drift so motion never feels robotic or frozen. */
export const cameraDrift = (t: number, ampX = 8, ampY = 5, speed = 0.7) => ({
  x: Math.sin(t * speed) * ampX,
  y: Math.cos(t * speed * 0.85) * ampY,
  rot: Math.sin(t * speed * 0.6) * 0.6,
});

/** Smooth scene enter/exit opacity helper for overlapping Sequences. */
export const sceneCrossfade = (
  t: number,
  durationSec: number,
  fadeInSec = 0.2,
  fadeOutSec = 0.2,
): number => {
  const fin =
    fadeInSec > 0
      ? interpolate(t, [0, fadeInSec], [0, 1], {
          easing: EASE_OUT,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  const fout =
    fadeOutSec > 0
      ? interpolate(t, [durationSec - fadeOutSec, durationSec], [1, 0], {
          easing: EASE_IN,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  return fin * fout;
};
