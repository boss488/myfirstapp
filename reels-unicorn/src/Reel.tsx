import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FPS } from './script';
import { AUDIO_OFFSET, FLASH_AT_SECONDS, TIMELINE } from './timeline';
import { Slide } from './Slide';
import { Captions } from './Captions';

const FONT =
  '"Inter", "Helvetica Neue", "Segoe UI", "Noto Sans", "DejaVu Sans", system-ui, sans-serif';

/** Плашка з ключовим фактом у нижній третині. */
const Badge: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [Math.round(fps * 0.4), Math.round(fps * 0.8), durationInFrames - 6, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 330 }}>
      <div
        style={{
          opacity,
          fontFamily: FONT,
          fontSize: 40,
          fontWeight: 700,
          color: '#0d0d0d',
          background: '#ffd53d',
          padding: '20px 38px',
          borderRadius: 999,
          textAlign: 'center',
          maxWidth: 880,
          lineHeight: 1.25,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/** Спалах у білий на переломі «біль → рішення». */
const MoodFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const at = Math.round(FLASH_AT_SECONDS * FPS);
  const opacity = interpolate(frame, [at - 3, at, at + 4], [0, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ backgroundColor: '#fff', opacity, pointerEvents: 'none' }} />;
};

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    {TIMELINE.map(({ slide, audio, start, duration, captionScale }) => (
      <Sequence
        key={slide.id}
        from={Math.round(start * FPS)}
        durationInFrames={Math.round(duration * FPS)}
        name={`Слайд ${slide.id}`}
      >
        <Slide slide={slide} />
        {audio ? (
          <Sequence from={Math.round(AUDIO_OFFSET * FPS)} name="Озвучка">
            <Audio src={staticFile(`audio/${audio.file}`)} />
            <Captions captions={slide.captions} scale={captionScale} />
          </Sequence>
        ) : (
          <Captions captions={slide.captions} />
        )}
        {slide.badge ? <Badge text={slide.badge} /> : null}
      </Sequence>
    ))}
    <MoodFlash />
  </AbsoluteFill>
);
