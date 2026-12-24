#!/usr/bin/env python3
"""
Extract a silky Gaussian-smoothed 60fps audio energy envelope (src/audioEnergy.ts)
using Remotion's bundled ffmpeg.exe, and optionally export short MP3 probe clips
for precise vocal timestamp alignment.

Usage:
  python scripts/extract-audio-energy.py <mp3_path> <start_sec> <duration_sec> [--out src/audioEnergy.ts]
"""
import argparse
import os
import subprocess
import tempfile
import wave
import numpy as np


def gauss_smooth(arr: np.ndarray, sigma: float) -> np.ndarray:
    rad = int(sigma * 3)
    x = np.arange(-rad, rad + 1)
    k = np.exp(-0.5 * (x / sigma) ** 2)
    k /= k.sum()
    return np.convolve(np.pad(arr, rad, mode='edge'), k, mode='valid')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('mp3_path', help='Path to MP3 audio file')
    ap.add_argument('start_sec', type=float, help='Clip start in seconds')
    ap.add_argument('duration_sec', type=float, help='Clip duration in seconds')
    ap.add_argument('--fps', type=int, default=60)
    ap.add_argument('--out', default='src/audioEnergy.ts')
    args = ap.parse_args()

    ff = os.path.join('node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe')
    if not os.path.isfile(ff):
        ff = 'ffmpeg'

    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tf:
        wav_path = tf.name

    try:
        subprocess.run(
            [ff, '-y', '-ss', str(args.start_sec), '-t', str(args.duration_sec), '-i', args.mp3_path, '-ac', '1', '-ar', '22050', wav_path],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        with wave.open(wav_path, 'rb') as wf:
            sr = wf.getframerate()
            raw = wf.readframes(wf.getnframes())
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)

    samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    n_frames = round(args.duration_sec * args.fps)
    hop = sr / args.fps
    win = 1024
    hann = np.hanning(win)
    freqs = np.fft.rfftfreq(win, 1.0 / sr)
    bass_mask = (freqs >= 35) & (freqs <= 165)

    raw_bass = np.zeros(n_frames)
    raw_rms = np.zeros(n_frames)
    for f in range(n_frames):
        c = int(f * hop)
        s0 = max(0, c - win // 2)
        chunk = samples[s0:s0 + win]
        if len(chunk) < win:
            chunk = np.pad(chunk, (0, win - len(chunk)))
        raw_rms[f] = np.sqrt(np.mean(chunk * chunk))
        spec = np.abs(np.fft.rfft(chunk * hann))
        raw_bass[f] = np.sqrt(np.mean(spec[bass_mask] ** 2))

    rms_norm = np.clip(raw_rms / (np.percentile(raw_rms, 97) + 1e-6), 0, 1)
    bass_norm = np.clip(raw_bass / (np.percentile(raw_bass, 96) + 1e-6), 0, 1)
    diff = np.maximum(0, np.diff(bass_norm, prepend=bass_norm[0]))
    onset_raw = np.clip(diff / (np.percentile(diff[diff > 0], 92) + 1e-6), 0, 1) if np.any(diff > 0) else diff

    b_int = [int(round(x * 100)) for x in np.clip(gauss_smooth(bass_norm, 8.0), 0, 1)]
    o_int = [int(round(x * 100)) for x in np.clip(gauss_smooth(onset_raw, 6.5), 0, 1)]
    e_int = [int(round(x * 100)) for x in np.clip(gauss_smooth(rms_norm, 12.0), 0, 1)]

    ts = (
        f'// Silky Gaussian-smoothed {args.fps}fps audio envelope ({args.start_sec}s + {args.duration_sec}s)\n'
        f'const BASS_100: number[] = {b_int};\n'
        f'const ONSET_100: number[] = {o_int};\n'
        f'const ENERGY_100: number[] = {e_int};\n\n'
        'export interface AudioPulse { bass: number; onset: number; energy: number; }\n\n'
        'export const getAudioPulse = (globalFrame: number): AudioPulse => {\n'
        '  const idx = Math.max(0, Math.min(BASS_100.length - 1, Math.round(globalFrame)));\n'
        '  return { bass: BASS_100[idx] / 100, onset: ONSET_100[idx] / 100, energy: ENERGY_100[idx] / 100 };\n'
        '};\n'
    )
    with open(args.out, 'w', encoding='utf-8') as f:
        f.write(ts)
    print(f'Wrote {args.out} ({n_frames} frames @ {args.fps}fps)')


if __name__ == '__main__':
    main()
