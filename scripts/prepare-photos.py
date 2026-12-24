#!/usr/bin/env python3
"""
Prepare face-centered 1:1 (1080x1080) and 4:3 (960x720) photo crops plus
GPU-fast static B&W / monochrome / dark variants for Mixed-Media Lyric Studio.

Usage:
  python scripts/prepare-photos.py <slug> <hero_idx> <img1> [img2 ...] [--top 0.18]
"""
import argparse
import os
import numpy as np
from PIL import Image, ImageEnhance


def make_warm_mono(img_rgb: Image.Image) -> Image.Image:
    gray = ImageEnhance.Contrast(img_rgb.convert('L')).enhance(1.08)
    arr = np.array(gray, dtype=np.float32)
    sepia = np.stack([
        np.clip(arr * 1.03 + 3, 0, 255),
        np.clip(arr * 1.00 + 1, 0, 255),
        np.clip(arr * 0.93, 0, 255),
    ], axis=-1).astype(np.uint8)
    return Image.fromarray(sepia, mode='RGB')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slug', help='Preset filename prefix, e.g. juun')
    ap.add_argument('hero_idx', type=int, help='1-based index of the favorite hero photo')
    ap.add_argument('images', nargs='+', help='Paths to source images')
    ap.add_argument('--out', default='public/photos', help='Output directory')
    ap.add_argument('--top', type=float, default=0.16, help='Default vertical crop top ratio (0.0-0.43) to preserve faces')
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    for idx, src in enumerate(args.images, 1):
        im = Image.open(src).convert('RGB')
        w, h = im.size
        im.save(os.path.join(args.out, f'{args.slug}-{idx}-orig.jpg'), quality=95)

        # 1:1 square crop centered toward face region
        side = min(w, h)
        left1 = max(0, (w - side) // 2)
        top1 = max(0, min(h - side, int(h * args.top)))
        sq = im.crop((left1, top1, left1 + side, top1 + side)).resize((1080, 1080), Image.Resampling.LANCZOS)
        sq.save(os.path.join(args.out, f'{args.slug}-{idx}.jpg'), quality=95)

        # 4:3 horizontal crop for Polaroids & Puzzle Grid
        if w / h <= 4 / 3:
            wh = int(round(w * 3 / 4))
            top2 = max(0, min(h - wh, int(h * (args.top + 0.03))))
            wd = im.crop((0, top2, w, top2 + wh)).resize((960, 720), Image.Resampling.LANCZOS)
        else:
            ww = int(round(h * 4 / 3))
            left2 = max(0, (w - ww) // 2)
            wd = im.crop((left2, 0, left2 + ww, h)).resize((960, 720), Image.Resampling.LANCZOS)
        wd.save(os.path.join(args.out, f'{args.slug}-{idx}-wide.jpg'), quality=95)

        if idx == args.hero_idx:
            bw = ImageEnhance.Contrast(sq.convert('L')).enhance(1.08).convert('RGB')
            bw.save(os.path.join(args.out, f'{args.slug}-{idx}-bw.jpg'), quality=94)

            dark = ImageEnhance.Brightness(ImageEnhance.Contrast(sq.convert('L')).enhance(1.22)).enhance(0.45).convert('RGB')
            dark.save(os.path.join(args.out, f'{args.slug}-{idx}-dark.jpg'), quality=92)

            mono_wd = make_warm_mono(wd)
            mono_wd.save(os.path.join(args.out, f'{args.slug}-{idx}-wide-mono.jpg'), quality=94)

        print(f'Prepared {args.slug}-{idx} (1:1 + 4:3)' + (' + hero B&W/mono/dark' if idx == args.hero_idx else ''))


if __name__ == '__main__':
    main()
