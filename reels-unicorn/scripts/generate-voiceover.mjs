/**
 * Озвучка 10 слайдів через ElevenLabs і запис мапи з реальними тривалостями
 * у src/generated-audio.ts.
 *
 * Запуск:
 *   export ELEVENLABS_API_KEY=sk_...
 *   npm run generate:voiceover
 *
 * Опції через env:
 *   ELEVENLABS_VOICE_ID — голос (типово ZwwNZP0QbNaQsoNgkPWr)
 *   ELEVENLABS_MODEL    — модель TTS (типово eleven_multilingual_v2)
 *   SPEED               — темп мовлення 0.7–1.2 (типово 1.0)
 *   ONLY                — озвучити лише окремі слайди, напр. ONLY=1,10
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMedia } from '@remotion/media-parser';
import { nodeReader } from '@remotion/media-parser/node';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(root, 'public', 'audio');
const MANIFEST = path.join(root, 'src', 'generated-audio.ts');

const API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE = process.env.ELEVENLABS_VOICE_ID ?? 'ZwwNZP0QbNaQsoNgkPWr';
const MODEL = process.env.ELEVENLABS_MODEL ?? 'eleven_multilingual_v2';
const SPEED = Number(process.env.SPEED ?? '1.0');

if (!API_KEY) {
  console.error('ELEVENLABS_API_KEY не заданий. Приклад: export ELEVENLABS_API_KEY=sk_...');
  process.exit(1);
}

const { SLIDES } = await loadSlides();
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',').map((s) => Number(s.trim()))) : null;

await mkdir(OUT_DIR, { recursive: true });
const map = await readExistingManifest();

for (const slide of SLIDES) {
  if (only && !only.has(slide.id)) continue;

  const name = `slide-${String(slide.id).padStart(2, '0')}.mp3`;
  const file = path.join(OUT_DIR, name);
  process.stdout.write(`Слайд ${slide.id}: озвучую... `);

  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}`, {
      method: 'POST',
      headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: slide.voiceover,
        model_id: MODEL,
        voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, speed: SPEED },
      }),
    });

    if (!res.ok) {
      console.log(`помилка ${res.status}: ${(await res.text()).slice(0, 300)}`);
      continue;
    }

    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    const { slowDurationInSeconds } = await parseMedia({
      src: file,
      reader: nodeReader,
      fields: { slowDurationInSeconds: true },
    });

    map[slide.id] = { file: name, duration: Number(slowDurationInSeconds.toFixed(3)) };
    console.log(`ok → public/audio/${name} (${map[slide.id].duration} с)`);
  } catch (err) {
    console.log(`збій: ${err.message}`);
  }
}

await writeFile(
  MANIFEST,
  `/**\n * Мапа: id слайда → озвучка в public/audio та її реальна тривалість у секундах.\n *\n * Згенеровано скриптом \`npm run generate:voiceover\` — правити вручну немає сенсу.\n */\nexport type AudioTrack = { file: string; duration: number };\n\nexport const GENERATED_AUDIO: Record<number, AudioTrack> = ${JSON.stringify(map, null, 2)};\n`,
);

const total = Object.values(map).reduce((sum, a) => sum + a.duration, 0);
console.log(`\nГотово: ${Object.keys(map).length}/${SLIDES.length}. Сумарна мова — ${total.toFixed(1)} с.`);

async function readExistingManifest() {
  try {
    const src = await readFile(MANIFEST, 'utf8');
    const json = src.slice(src.indexOf('= {') + 2, src.lastIndexOf('}') + 1);
    return JSON.parse(json);
  } catch {
    return {};
  }
}

/** Витягує SLIDES зі script.ts, знявши типи через голий eval модуля. */
async function loadSlides() {
  const src = await readFile(path.join(root, 'src', 'script.ts'), 'utf8');
  const js = src
    .replace(/^export type [\s\S]*?^};$/gm, '')
    .replace(/^export type .*$/gm, '')
    .replace(/: Slide\[\]/g, '')
    .replace(/: Record<[^>]+>/g, '')
    .replace(/^import .*$/gm, '');
  const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
  return mod;
}
