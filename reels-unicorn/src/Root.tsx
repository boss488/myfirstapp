import React from 'react';
import { Composition } from 'remotion';
import { Reel } from './Reel';
import { FPS, HEIGHT, WIDTH } from './script';
import { TOTAL_FRAMES } from './timeline';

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
