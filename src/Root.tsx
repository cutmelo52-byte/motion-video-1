import React from 'react';
import { Composition } from 'remotion';
import { MixedMediaShowcase } from './MixedMediaShowcase';
import { JUUN_YOU_LANY_PRESET } from './presets/juunYouLany';
import { ASPECT_DIMENSIONS } from './types';

export const RemotionRoot: React.FC = () => {
  const dims = ASPECT_DIMENSIONS[JUUN_YOU_LANY_PRESET.aspect];
  const totalFrames = Math.round(JUUN_YOU_LANY_PRESET.durationSec * JUUN_YOU_LANY_PRESET.fps);

  return (
    <Composition
      id={JUUN_YOU_LANY_PRESET.id}
      component={MixedMediaShowcase}
      durationInFrames={totalFrames}
      fps={JUUN_YOU_LANY_PRESET.fps}
      width={dims.width}
      height={dims.height}
      defaultProps={{ preset: JUUN_YOU_LANY_PRESET }}
    />
  );
};
