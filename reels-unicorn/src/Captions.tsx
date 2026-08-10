import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Caption } from './script';

const FONT =
  '"Inter", "Helvetica Neue", "Segoe UI", "Noto Sans", "DejaVu Sans", system-ui, sans-serif';

export const Captions: React.FC<{ captions: Caption[]; scale?: number }> = ({
  captions,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 520,
        paddingLeft: 90,
        paddingRight: 90,
      }}
    >
      {captions.map((c, i) => {
        const from = Math.round(c.from * scale * fps);
        const to = Math.round((c.from + c.duration) * scale * fps);
        if (frame < from || frame >= to) {
          return null;
        }

        // Пружинна поява — читається як «набивання» тексту в Reels.
        const enter = spring({ frame: frame - from, fps, config: { damping: 200 }, durationInFrames: 8 });
        const exit = interpolate(frame, [to - 4, to], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={i}
            style={{
              fontFamily: FONT,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#fff',
              textAlign: 'center',
              letterSpacing: -1,
              textShadow: '0 6px 28px rgba(0,0,0,0.75), 0 2px 6px rgba(0,0,0,0.9)',
              opacity: enter * exit,
              transform: `translateY(${(1 - enter) * 26}px) scale(${0.96 + enter * 0.04})`,
            }}
          >
            {c.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
