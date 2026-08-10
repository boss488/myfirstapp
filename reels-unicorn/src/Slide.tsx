import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Slide as SlideData } from './script';
import { FPS } from './script';
import { GENERATED_IMAGES } from './generated-images';

/** Холодний грейд для «болю», теплий — для рішення. */
const GRADE: Record<SlideData['mood'], string> = {
  cold: 'saturate(0.72) contrast(1.06) brightness(0.92) hue-rotate(-6deg)',
  warm: 'saturate(1.06) contrast(1.02) brightness(1.04) hue-rotate(4deg)',
};

const PAN_PX = 70;

const panOffset = (dir: SlideData['pan'], p: number) => {
  const d = (p - 0.5) * 2 * PAN_PX;
  switch (dir) {
    case 'up':
      return { x: 0, y: -d };
    case 'down':
      return { x: 0, y: d };
    case 'left':
      return { x: -d, y: 0 };
    case 'right':
      return { x: d, y: 0 };
  }
};

const Placeholder: React.FC<{ slide: SlideData }> = ({ slide }) => (
  <AbsoluteFill
    style={{
      background:
        slide.mood === 'cold'
          ? 'linear-gradient(160deg, #10161f 0%, #1b2734 55%, #0b0f15 100%)'
          : 'linear-gradient(160deg, #2a1c10 0%, #4a3418 50%, #17100a 100%)',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 120,
    }}
  >
    <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.34)' }}>
      <div style={{ fontSize: 220, fontWeight: 800, lineHeight: 1 }}>{slide.id}</div>
      <div style={{ fontSize: 34, marginTop: 40, letterSpacing: 2, textTransform: 'uppercase' }}>
        фото ще не згенеровано
      </div>
      <div style={{ fontSize: 28, marginTop: 28, lineHeight: 1.4, opacity: 0.75 }}>
        {slide.prompt.split('.').slice(0, 2).join('.') + '.'}
      </div>
    </div>
  </AbsoluteFill>
);

export const Slide: React.FC<{ slide: SlideData }> = ({ slide }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = durationInFrames > 1 ? frame / (durationInFrames - 1) : 0;

  // Ken Burns: повільний наїзд + панорама.
  const scale = interpolate(progress, [0, 1], [1.06, 1.16]);
  const { x, y } = panOffset(slide.pan, progress);

  // Коротка поява/зникання, щоб склейки не били по очах.
  const fade = interpolate(
    frame,
    [0, Math.round(FPS * 0.25), durationInFrames - Math.round(FPS * 0.25), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const file = GENERATED_IMAGES[slide.id];

  return (
    <AbsoluteFill style={{ opacity: fade, backgroundColor: '#000' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${x}px, ${y}px)`,
          filter: GRADE[slide.mood],
        }}
      >
        {file ? (
          <Img src={staticFile(`slides/${file}`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <Placeholder slide={slide} />
        )}
      </AbsoluteFill>

      {/* Затемнення низу — щоб субтитри читались на будь-якому фото. */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.72) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
