import React from 'react';
import { Composition } from 'remotion';
import { Reel } from './Reel';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './script';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="UnicornReel"
    component={Reel}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
