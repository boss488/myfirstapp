import { FPS, SLIDES, type Slide } from './script';
import { GENERATED_AUDIO, type AudioTrack } from './generated-audio';

/** Пауза після фрази, щоб склейка не наступала на останнє слово. */
const TAIL = 0.45;
/** Затримка старту голосу всередині слайда — кадр встигає з'явитися. */
export const AUDIO_OFFSET = 0.12;

export type TimedSlide = {
  slide: Slide;
  audio: AudioTrack | null;
  /** Початок від початку ролика, у секундах */
  start: number;
  /** Фактична тривалість слайда, у секундах */
  duration: number;
  /**
   * Коефіцієнт розтягу субтитрів: озвучка майже завжди довша або коротша
   * за розрахунковий тайминг зі script.ts, тож фрази масштабуються під неї.
   */
  captionScale: number;
};

export const TIMELINE: TimedSlide[] = (() => {
  let cursor = 0;
  return SLIDES.map((slide) => {
    const audio = GENERATED_AUDIO[slide.id] ?? null;
    const duration = audio ? audio.duration + AUDIO_OFFSET + TAIL : slide.duration;
    const timed: TimedSlide = {
      slide,
      audio,
      start: cursor,
      duration,
      captionScale: audio ? audio.duration / slide.duration : 1,
    };
    cursor += duration;
    return timed;
  });
})();

export const TOTAL_SECONDS = TIMELINE.reduce((sum, t) => sum + t.duration, 0);
export const TOTAL_FRAMES = Math.round(TOTAL_SECONDS * FPS);

/** Момент перелому «біль → рішення»: початок першого теплого слайда. */
export const FLASH_AT_SECONDS =
  TIMELINE.find((t) => t.slide.mood === 'warm')?.start ?? TOTAL_SECONDS / 2;
